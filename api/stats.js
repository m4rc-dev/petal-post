const { timingSafeEqual,createHash }=require('node:crypto')
const digest=s=>createHash('sha256').update(s).digest()
module.exports=async function(req,res){
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('X-Robots-Tag','noindex')
  const {STATS_PASSWORD:pw,UPSTASH_REDIS_REST_URL:url,UPSTASH_REDIS_REST_TOKEN:token}=process.env
  const stop=n=>res.status(n).end()
  if(!url||!token||!pw||pw.length<20)return stop(503)
  const read=req.method==='GET'
  if(read){
    if(!timingSafeEqual(digest(req.headers.authorization||''),digest('Bearer '+pw)))return stop(401)
  }else if(req.method!=='POST'||req.headers['x-petal-view']!=='1'||req.headers['sec-fetch-site']==='cross-site')return stop(403)
  const date=new Date(Date.now()+8*3600000).toISOString().slice(0,10)
  const key='petal:v1:'+date
  const days=read?Array.from({length:7},(_,i)=>new Date(Date.parse(date+'T00:00:00Z')-(6-i)*86400000).toISOString().slice(0,10)):[]
  const retention=691200
  const cmds=read?[['GET','petal:v1:total'],...days.flatMap(day=>[['GET','petal:v1:'+day],['GET','petal:v1:'+day+':visitors']])]:
    [['INCR','petal:v1:total'],['INCR',key],['EXPIRE',key,retention]]
  if(!read&&req.headers['x-petal-new']==='1')cmds.push(['INCR',key+':visitors'],['EXPIRE',key+':visitors',retention])
  try{
    const r=await fetch(url.replace(/\/$/,'')+'/pipeline',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(cmds),signal:AbortSignal.timeout(4000)})
    const rows=await r.json()
    if(!r.ok||rows.length!==cmds.length||rows.some(x=>x.error))return stop(502)
    if(!read)return stop(204)
    const total=Number(rows[0].result)
    const history=days.map((day,i)=>({
      date:day,
      views:rows[1+i*2].result===null?null:Number(rows[1+i*2].result),
      visitors:rows[2+i*2].result===null?null:Number(rows[2+i*2].result)
    }))
    const current=history[history.length-1]
    return res.status(200).json({date,total,today:current.views||0,visitors:current.visitors||0,history})
  }catch{return stop(502)}
}
