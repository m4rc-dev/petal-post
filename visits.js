;(async()=>{
  const day=new Date(Date.now()+28800000).toISOString().slice(0,10)
  let fresh=false
  try{fresh=localStorage.getItem('petal-day')!==day}catch{}
  const r=await fetch('/api/stats',{method:'POST',headers:{'X-Petal-View':'1','X-Petal-New':fresh?'1':'0'},credentials:'omit',referrerPolicy:'no-referrer',keepalive:true})
  if(r.ok&&fresh)localStorage.setItem('petal-day',day)
})().catch(()=>{})
