const T=THREE,canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,4,-4,.1,100)
camera.position.set(0,2,15);camera.lookAt(0,0,0)
scene.add(new T.HemisphereLight(0xfffaff,0xffe0cd,1.28))
const sun=new T.DirectionalLight(0xfff7ee,2.65);sun.position.set(-4,6,6);scene.add(sun)
const rimLight=new T.DirectionalLight(0xffede7,1.74);rimLight.position.set(3,4,-5);scene.add(rimLight);const fill=new T.DirectionalLight(0xfff6ff,.84);fill.position.set(2,3,6);scene.add(fill)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:22})
sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.009;sun.shadow.bias=-.00038
const root=new T.Group();scene.add(root)
const ball=new T.SphereGeometry(1,18,12),mats={},mixNames=['Sweetheart','Sunshine','Twilight','Ruby Kiss','White Lace','Peach Tea','Lilac Mist','Pink Cloud','Wild Meadow'],palettes=[['#ff719e','#ffadbf','#ac80ed','#fff9ef'],['#ff9544','#ffd04c','#ff7759','#fff8df'],['#9360da','#c7a2ff','#709ded','#fffaff']],ribbons=['#ed709d','#a580df','#88bfa3','#84b6ee','#f2bd63','#bd3856']
let mix=0,color=0,bow,angle=0
function group(parent,x,y,z){let g=new T.Group;parent.add(g);g.position.set(x,y,z);return g}
function mesh(p,c,x,y,z,a,b,d,geo=ball){let m=new T.Mesh(geo,mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.55,side:T.DoubleSide}));m.position.set(x,y,z);m.scale.set(a,b,d);p.add(m);return m}
function tube(p,c,r,...pts){return mesh(p,c,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),24,r,10))}
function flower(p,type,c){
if(type===0){
mesh(p,c,0,.23,0,.42,.54,.42)
for(let j=0;j<7;j++){
let g=group(p,0,0,0);g.rotation.y=j*2.4
let a=mesh(g,c,0,.29,j<4?.335:.24,.35,.55,.13);a.rotation.x=j<4?.14:-.19
}
}else{
let n=type===1?12:5
for(let j=0;j<n;j++){let g=group(p,0,0,0);g.rotation.y=j*6.283/n;mesh(g,c,0,0,.34,type===1?.128:.245,.105,.34).rotation.x=-.19}
mesh(p,'#ffb526',0,.13,0,.237,.17,.237)
}}
function legacy(){
root.traverse(o=>{if(o.geometry&&o.geometry!==ball)o.geometry.dispose()});root.clear()
let pal=palettes[mix]
function stem(x,y,z,j){
let c=['#48845b','#639d61','#79ae6c'][j%3]
tube(root,c,.047,[-x*.24,-3.08+(j%4)*.095,-z*.26],[x*.063,-1.48,z*.065],[x,y,z])
}
for(let j=0;j<17;j++){
let a=j*2.4,x=Math.sin(a)*2.1,z=Math.cos(a)*1.5,y=1.04+.66*Math.cos(j*4)
stem(x,y,z,j)
let g=group(root,x*.75,y-.4,z*.75);g.rotation.order='YXZ';g.rotation.y=a;g.rotation.x=.65
mesh(g,j%2?'#64a078':'#438366',0,.46,0,.32,1,.088)
}
let list=[[-1.45,2,-.58,0,1],[.16,2.45,-.58,0,0],[1.62,1.93,-.5,0,1],[-.69,2.32,.22,1,3],[.94,2.21,.34,2,2],[-2.12,1.21,.14,1,3],[2.1,1.15,.2,1,3],[-1.34,1.28,1,2,2],[.02,1.39,1.17,0,1],[1.28,1.16,1,0,0],[-.58,.72,1.58,1,3],[.62,.48,1.46,2,2],[-1.84,.55,.81,0,0],[1.76,.38,.88,2,2],[0,1.56,-1.42,1,3],[-1.1,1,-1.28,2,2],[1.22,1,-1.32,0,0]]
list.forEach(([x,y,z,t,k],j)=>{stem(x,y,z,j);let g=group(root,x,y,z);g.rotation.z=-x*.26;g.rotation.x=t? (z< -1?-1.2:1.08+j%3*.14):z*.39;flower(g,t,pal[k])})
for(let j=0;j<8;j++){
let x=[-2.52,-1.98,-.87,.82,1.98,2.55,-1.48,1.36][j],y=[1.72,2.55,3.05,3.16,2.67,1.67,.47,.84][j],z=j<6?-.45:1.6
stem(x,y,z,j)
for(let k=0;k<9;k++)mesh(root,j%2?'#fffdf1':pal[2],x*(1-k*.022)+.11*Math.sin(k*4),y-k*.074,z+.11*Math.cos(k*4),.104,.137,.1)
}
tie()}

function render(){root.rotation.y=angle;renderer.render(scene,camera)}
function resize(){let w=canvas.clientWidth,h=canvas.clientHeight,r=w/h,l=Math.max(3.85,3.29/r);camera.top=l;camera.bottom=-l;camera.left=-l*r;camera.right=l*r;camera.updateProjectionMatrix();let ratio=Math.min(Math.max(devicePixelRatio||1,1.6),2);if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio))renderer.setSize(w*ratio,h*ratio,false);render()}
for(let j=0;j<6;j++)petals.innerHTML+='<ellipse cy="-9" rx="6" ry="9" transform="rotate('+j*60+')"/>'
note.oninput=()=>count.textContent=note.value.length+' / 240'
copy.onclick=async()=>{try{await navigator.clipboard.writeText(urlBox.value);copy.textContent='Copied!'}catch{urlBox.select();copy.textContent='Select and copy the link'}}
let save=document.createElement('button');save.textContent='Download card';save.style.margin='16px auto 0';shareBox.append(save)
save.onclick=async()=>{
await document.fonts.load("46px Caveat");settle()
let a=document.createElement('a'),pic=document.createElement('canvas');pic.width=1080;pic.height=1700
let ctx=pic.getContext('2d');ctx.fillStyle='#f3ecff';ctx.fillRect(0,0,1080,1700)
let old=angle;angle=0;camera.left=-3.96;camera.right=3.96;camera.top=3.96;camera.bottom=-3.96;camera.updateProjectionMatrix();renderer.setSize(1080,1080,false);render();ctx.drawImage(canvas,0,40);let bouquet=ctx.getImageData(0,40,1080,1080);angle=old;resize()
ctx.textAlign='center';ctx.fillStyle='#54376b';ctx.font='46px Caveat, Georgia'
let lines=[],line=''
for(let ch of note.value||'Thinking of you ♡'){if(ch==='\n'||ctx.measureText(line+ch).width>930){lines.push(line);line=''}if(ch!=='\n')line+=ch}lines.push(line)
if(lines.length>12){pic.height+=50*(lines.length-12);ctx.fillStyle='#f3ecff';ctx.fillRect(0,0,1080,pic.height);ctx.putImageData(bouquet,0,40);ctx.textAlign='center';ctx.fillStyle='#54376b';ctx.font='46px Caveat, Georgia'}
lines.forEach((l,i)=>ctx.fillText(l,540,1140+(12-Math.min(12,lines.length))*21+50*i));a.download='Petal-Post.png';a.href=pic.toDataURL();a.click()}

const names=['Rose','Tulip','Daisy','Sunflower','Lily','Lavender','Peony','Hydrangea','Orchid','Carnation'], meanings=['Deep love','Perfect love','New beginnings','Devotion','Purity','Serenity','Romance','Gratitude','Elegance','Admiration']
const shades=['#cb143a','#ff97ad','#ffad73','#ffc124','#fff7e9','#ae82da'], toneNames=['Red','Pink','Peach','Yellow','Ivory','Purple'],defaults=[0,1,4,3,1,5,1,5,4,1]
const recipes=[[61,14,2,55,41,24,11,1,24,11,1,14,24,1,55],[33,24,12,53,42,33,13,24,33,12,24,2,23,42,52],[45,15,24,55,5,14,25,55,44,15,24,5,25,14,55],
 [0,90,10,0,90,0,10,0,90],
 [84,74,24,14,44,84,14,24,74,84],
 [62,12,2,92,42,12,2,92,62,24,12],
 [75,85,55,15,55,85,75,55],
 [61,91,71,11,1,91,61,11,71,1],
 [24,33,55,24,13,21,55,24,33,11,55,24]]
const slots=[[-.18,1.59,1.22],[-1.36,1.55,.84],[1.11,1.29,1.03],[-.28,2.54,-.63],[-.7,.53,1.54],[.6,.47,1.7],[-1.29,2.25,-.09],[.85,2.35,-.14],[-2.07,1.24,.04],[1.93,1.77,.07],[-1.77,.51,.88],[1.74,.43,.91],[-.65,1.7,-1.15],[.65,1.7,-1.15],[0,.53,-1.6]]
let stems=recipes[0].slice(0,12),kind=0,tone=0,breath=1,eucalyptus=1,foldStyle=0,wrap=1,shape=0,editing=0,heads=[],draft=null,oldGift=false,anim=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const {sin,cos,pow,abs,PI}=Math,TAU=2*PI
const rgb=c=>new T.Color(c), ivory=rgb('#fff6e9')
function tint(c,light,mix=0){return c.clone().lerp(ivory,mix).multiplyScalar(light)}
function seeded(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
// Join parametric patches into one indexed surface per material.
class Surface{
 constructor(){this.p=[];this.c=[];this.uv=[];this.faces=[]}
 patch(w,h,fn){
 let offset=this.p.length/3
 for(let y=0;y<=h;y++)for(let x=0;x<=w;x++){
 let u=x/w,v=y/h,[a,b,c,col]=fn(2*u-1,v)
 this.p.push(a,b,c);this.c.push(col.r,col.g,col.b);this.uv.push(u,v)
 if(x&&y){let n=offset+y*(w+1)+x;this.faces.push(n-w-2,n-w-1,n,n-w-2,n,n-1)}
 }
 }
 bead(x,y,z,rx,ry,rz,c,n=6){
 this.patch(n,4,(u,v)=>[x+rx*cos(u*PI)*sin(v*PI),y+ry*cos(v*PI),z+rz*sin(u*PI)*sin(v*PI),tint(c,1-.36*v)])
 }
 rod(a,b,r,c){
 let start=new T.Vector3(...a),end=new T.Vector3(...b),d=end.clone().sub(start).normalize(),axis=new T.Vector3(.2,0,1).cross(d).normalize(),other=axis.clone().cross(d)
 this.patch(5,1,(u,v)=>[...start.clone().lerp(end,v).addScaledVector(axis,r*cos(PI*u)).addScaledVector(other,r*sin(PI*u)).toArray(),c])
 }
 draw(parent,material,cache=false){
 const geo=new T.BufferGeometry()
 for(const [key,data,size] of [['position',this.p,3],['color',this.c,3],['uv',this.uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
 geo.setIndex(this.faces);geo.computeVertexNormals();geo.userData.persistent=cache
 const obj=new T.Mesh(geo,material);obj.castShadow=true;obj.receiveShadow=true;parent.add(obj);return obj
 }
}
// A fine radial grain follows each petal's local UVs from throat to rim.
function petalSkin(){
 const n=256,data=new Uint8Array(n*n*4),noise=seeded(498)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
 const u=x/n-.5,v=y/n,i=(x+y*n)*4
 const a=u*(1+.18*v)+.007*sin(13*u+4*v)+.002*sin(34*u-5*v)
 const ridge=pow(.5+.5*cos(105*a+sin(29*a)),8)
 const veins=pow(.5+.5*cos(286*a+1.8*sin(22*a+v*2)),5)
 const fleck=noise()*8
 const light=226+fleck+14*ridge+7*veins+4*sin(61*a)+3*sin(428*a)
 data[i]=Math.min(255,light+3);data[i+1]=light;data[i+2]=light;data[i+3]=255
 }
 const m=new T.DataTexture(data,n,n);m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.needsUpdate=true;return m
}
const skin=petalSkin()
const petalsMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.68,map:skin,bumpMap:skin,bumpScale:.008})
// Thin edges catch light transmitted through the far side of each petal.
petalsMat.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float edgeLight=pow(1.0-abs(dot(normal,normalize(vViewPosition))),3.0);
 outgoingLight+=diffuseColor.rgb*(.065+.19*edgeLight)+vec3(.024,.012,.006)*edgeLight;
 #include <opaque_fragment>`)
}
function gardenRose(s,base,rand,opening){
 const heart=base.clone().multiply(rgb('#ad5063'))
 s.bead(0,.235,0,.128,.155,.128,tint(heart,.67),12)
 // Wind the inner petals tightly. The guard petals unfurl and fold back.
 for(let j=0;j<34;j++){
 const f=j/33,a=j*2.399963+rand()*.24
 const r=(.033+.635*pow(f,1.26))*(.95+rand()*.1)*opening
 const rim=.46-.22*pow(f,1.82)+.092*(rand()-.5)
 const half=1.83-1.05*Math.sqrt(f)+rand()*.15,roll=(.031+.16*f*f)*(.5+rand()*.87)
 const tilt=(rand()-.5)*.17,phase=rand()*TAU
 const pigment=heart.clone().lerp(base,.54+.46*f).multiplyScalar(.89+rand()*.17)
 s.patch(26,16,(u,v)=>{
 const side=pow(abs(u),2.45),t=v*(1-.36*side)
 const bend=pow(v,5),curl=bend*(1-.7*side)
 const ripple=.016*sin(8*u+phase)+.009*sin(18*u+phase*3)+.004*sin(37*u+phase)
 const theta=a+u*half-.59*(1-v)+.18*u*u
 const rad=r*(.2+.81*sin(t*1.85)-.32*u*t-.18*side*t)+roll*curl*(.88+.25*sin(u*4+phase))+.56*ripple*v
 const height=-.235+t*(rim+.235)+.073*sin(t*PI)+(tilt*u+.054*u)*t+curl*(ripple-.115*f*f*(1+.58*cos(5*u+phase)))
 const light=(.19+.85*v**2+.22*v**8)*(1-.26*side+.048*sin(23*u+v)+.045*sin(7*u+phase))
 const shade=pigment.clone().lerp(ivory,(.026+.12*f*f)*v**4+.107*v**16).multiplyScalar(light)
 return radial(theta,rad,height,0,shade)
 })
 }
}
function springTulip(s,base,rand,opening){
 for(let j=0;j<6;j++){
 const a=j*TAU/6+rand()*.08,outer=j%2,H=.90+rand()*.12,tilt=(rand()-.5)*.14
 s.patch(24,22,(u,v)=>{
 const t=v*(1-.245*abs(u)**2.55),theta=a+u*(.95-.21*v**4)+.087*sin(4*t)
 const r=(.363+.061*outer)*pow(sin(t*2.56+.025),.56)+v*.038*u+(.066*outer+.09*opening)*t**6+.004*cos(25*u)*v
 const veins=.052*cos(24*u+t)+.028*sin(51*u)
 const edge=pow(v,6)*(.17+.45*abs(u)**2+.09*sin(u*9+j))
 let color=tint(base,(.38+.64*t+.13*(1-u*u)+veins)*(outer?.98:.9),edge+.16*pow(abs(u),5))
 color.lerp(rgb('#d4c766'),.55*(1-t)**5)
 return radial(theta,r,-.21+H*t+(.017*sin(9*u+j)+tilt*u)*v,0,color)
 })
 }
 for(let j=0;j<6;j++){
 const a=j*TAU/6,p=[sin(a)*.103,.29,cos(a)*.103]
 s.rod([0,-.17,0],p,.015,rgb('#ecc45c'));s.bead(...p,.019,.062,.019,rgb('#61412e'))
 }
}

const leavesMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.6})
const silk=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.38,sheen:.6,sheenColor:0xffeded})
function fiberMap(){
 const size=256,data=new Uint8Array(size*size*4),rand=seeded(14)
 for(let i=0;i<data.length;i+=4){
 let v=195+rand()*60;data[i]=data[i+1]=data[i+2]=v;data[i+3]=255
 }
 let tex=new T.DataTexture(data,size,size);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true;return tex
}
const fiber=fiberMap(),paperMat=new T.MeshStandardMaterial({vertexColors:true,map:fiber,bumpMap:fiber,bumpScale:.024,side:T.DoubleSide,roughness:.97})
function radial(a,r,h,w,c){return [sin(a)*r+cos(a)*w,h,cos(a)*r-sin(a)*w,c]}
function blade(surface,base,tip,width,angle,green){
 const dx=tip[0]-base[0],dy=tip[1]-base[1],dz=tip[2]-base[2]
 surface.patch(12,16,(u,t)=>{
 const widthAt=width*pow(sin(PI*t),.78),x=u*widthAt,fold=(.36*abs(u)+.22*sin(5*t))*widthAt
 let vein=abs(u)<.02?.31:.065*cos(41*t-abs(u)*7)
 return [base[0]+dx*t+x*cos(angle)+fold*sin(angle),base[1]+dy*t+.09*sin(t*PI),base[2]+dz*t-x*sin(angle)+fold*cos(angle),tint(green,.46+.63*t+vein+.08*u)]
 })
}
const leafShape=new Surface()
blade(leafShape,[0,0,0],[.17,2,.48],1,0,rgb('#537853'))
const leafTemplate=leafShape.draw(new T.Group(),leavesMat,true)
function flowerShape(k,c,variant){
 const g=new T.Group(),s=new Surface(),base=rgb(c),rand=seeded(340+k+variant*913),green=rgb('#4a713d')
 if(k===8){
 // Moth orchid: three sepals, two broad wings and a curled, spotted lip.
 for(let j=0;j<5;j++){
 const angle=[PI,.85,-.85,1.79,-1.79][j],wing=j>2
 s.patch(22,20,(u,t)=>{
 const v=pow(sin(PI*t),wing?.54:.76),w=u*v*(wing?.38:.26)*(.65+.58*t)
 const r=t*(wing?.76:.69)-.09*u*u*v
 const y=.06+.13*sin(t*PI)+.115*u*u*v+(wing?.08:0)+.022*sin(9*u+j)*t
 return radial(angle,r,y,w,tint(base,.72+.34*t+.038*cos(24*u),.29*t).lerp(rgb('#b92174'),.38*(1-t)**4))
 })
 }
 s.patch(24,18,(u,t)=>{
 const w=u*(.08+.135*sin(t*PI)+.1*t**6)
 const dye=rgb('#ae145d').lerp(rgb('#ffd052'),Math.exp(-12*u*u)*(.98-t))
 return [w,.25+.17*t+.12*u*u-.1*sin(PI*t),.37*t-.06*u*u,tint(dye,.85+.16*sin(18*u+15*t),.38*t**8)]
 })
 s.bead(0,.32,-.035,.074,.116,.082,rgb('#ffedb1'))
 for(let j=0;j<12;j++)s.bead((j%2?1:-1)*(.05+.013*(j%4)),.286,.026*j,.012,.013,.012,rgb('#741345'),5)
 }
 if(k===9){
 // Tight central whorl and progressively wider ruffled petals.
 for(let j=0;j<42;j++){
 const ring=j/42,a=2.39996*j,phase=rand()*TAU
 s.patch(24,10,(u,t)=>{
 const edge=t**4,ruffle=.043*sin(13*u+phase)+.023*sin(25*u+phase)+.011*cos(44*u)
 const r=(.065+.54*ring)*t+(.055*sin(8*u+phase)+ruffle)*edge
 const w=u*(.105+.146*ring)*pow(t,.77)
 const h=(.56-.36*ring**2)*t+.085*sin(t*PI)+edge*(ruffle-.085*u*u)
 return radial(a+.28*(1-t),r,h,w,tint(base,.39+.63*t+.07*sin(13*u+phase),.36*t**9))
 })
 }
 }
 if(k===7){
 // Spiral of four-sepal florets on a domed head.
 for(let j=0;j<49;j++){
 const a=j*2.4+variant,h=1-j/53,r=Math.sqrt(1-h*h)
 const n=new T.Vector3(r*sin(a),h,r*cos(a)),x=new T.Vector3(cos(a),0,-sin(a)),z=x.clone().cross(n)
 const p=n.clone().multiplyScalar(.565+.051*rand()),turn=rand()*PI
 const dye=tint(base,.69+.29*rand(),.04+.28*rand())
 s.rod([0,-.04,0],p.toArray(),.012,green)
 for(let m=0;m<4;m++){
 const b=turn+m*PI/2,len=.151+.055*rand()
 s.patch(6,7,(u,t)=>{
 const w=.086*u*pow(sin(PI*t),.62),d=len*t
 const v=p.clone().addScaledVector(x,d*cos(b)-w*sin(b)).addScaledVector(z,d*sin(b)+w*cos(b)).addScaledVector(n,.036*t+.027*u*u*t+.015*sin(5*t+b)*t)
 return [...v.toArray(),tint(dye,.52+.55*t+.06*cos(10*u),.21*t+.09*(1-abs(u)))]
 })
 }
 s.bead(...p.clone().addScaledVector(n,.022).toArray(),.027,.027,.027,rgb('#fff2bb'),6)
 }
 }
 if(k===0)gardenRose(s,base,rand,[1,.87,1.09][variant])
 if(k===1)springTulip(s,base,rand,[.85,.4,1.54][variant])
 if(k===2||k===3||k===4){
 const lily=k===4,sunflower=k===3,N=lily?6:sunflower?44:27
 for(let j=0;j<N;j++){
 let a=j*TAU/N+rand()*.085,len=(lily?.94:sunflower?.86:.70)*(.89+rand()*.18),width=lily?(j%2?.235:.18):sunflower?.090:.074
 let lift=rand()*.24+(j%2)*.09,twist=rand()-.5
 s.patch(lily?16:8,lily?18:10,(u,t)=>{
 let w=width*pow(sin(PI*t),lily?.72:sunflower?.65:.33)*(.48+.95*t)
 let r=(lily?.015:sunflower?.22:.10)*(1-t)+len*t
 let h=lily?.30*sin(PI*t)+.06*t+.09*u*u*sin(t*PI):lift*t+.075*sin(t*PI)-.13*t**4+.033*u*u*sin(t*PI)
 let color=tint(base,(.47+.56*Math.sqrt(t)+.08*sin(13*u)+.035*cos(36*u))*(j%2?1:.94),lily?.45*u*u+.14*t:.1*t)
 if(lily&&t<.38)color.lerp(rgb('#c5b64c'),(.38-t)*1.75)
 return radial(a,r,h-.028*cos(u*3)*sin(PI*t)+.093*u*t*twist+.013*sin(17*u+j)*t**5,u*w+.04*sin(a*5)*t*t,color)
 })
 if(lily){
 let end=radial(a,.21,.49+lift/2,0,base).slice(0,3)
 s.rod([0,.04,0],end,.012,rgb('#dfcd86'));s.bead(...end,.035,.07,.028,rgb('#9c4927'))
 for(let l=0;l<16;l++){
 let v=.27+rand()*.27,p=radial(a,v*.91+.01,.3*sin(PI*v)+.06*v+.01,(rand()-.5)*.17,base)
 s.bead(p[0],p[1],p[2],.009,.012,.009,rgb('#94323e'),4)
 }
 }
 }
 if(!lily){
 const n=sunflower?405:165,R=sunflower?.351:.20
 for(let i=0;i<n;i++){
 let a=i*2.39996,r=R*Math.sqrt(i/n),v=.092+.11*Math.sqrt(1-i/n),b=.017+rand()*.01
 let col=rgb(sunflower?(i<n*.7?'#4e2819':'#a56120'):(i<n*.6?'#e98909':'#ffc52a'))
 s.bead(r*sin(a),v,r*cos(a),b,b*1.35,b,tint(col,.62+rand()*.68),5)
 }
 }
 }
 if(k===5){
 for(let branch=-1;branch<=1;branch++){
 let x=branch*.24,h=branch?.59:.92
 s.rod([0,-.68,0],[x,h,branch*.09],.018,green)
 for(let j=0;j<46;j++){
 let t=j/46,a=j*2.4,r=(.095-.066*t),y=h-.85+t*.88
 let px=x*(y+.68)/(h+.68)+r*cos(a),pz=branch*.09+r*sin(a)
 s.bead(px,y,pz,.034,.061,.033,tint(base,.45+rand()*.42),6)
 for(let m=0;m<3;m++)s.bead(px+.031*cos(a+2*m),y+.065,pz+.031*sin(a+2*m),.023,.031,.021,tint(base,.79+rand()*.28,.17*t),5)
 }
 }
 }
 if(k!==5){
 const y=k<2?-.17:-.045
 for(let j=0;j<6;j++)s.patch(4,6,(u,t)=>radial(j*TAU/6,.36*t,y+.025*t-.055*sin(t*PI),.092*u*sin(PI*t),tint(green,.58+.25*t)))
 }
 s.draw(g,petalsMat,true)
 return g
}
const flowers=new Map(),materialCache=new Map()
const sources=['rose','tulip','daisy','sunflower','lily','lavender','peony','crimson','tissue','sleeve','satin']
async function loadFlower(name){
 const loader=new T.GLTFLoader()
 const path='flowers/'+name+'.glb'
 const asset=window.packedFlowers?.[name]
 const gltf=asset?await loader.parseAsync(Uint8Array.from(atob(asset),c=>c.charCodeAt(0)).buffer,''):await loader.loadAsync(path)
 const mesh=gltf.scene.getObjectByProperty('isMesh',true)
 mesh.geometry.userData.persistent=true
 mesh.castShadow=mesh.receiveShadow=true
 flowers.set(name,mesh)
}
function flowerPaint(source,name,tone){
 const key=name+tone
 if(materialCache.has(key))return materialCache.get(key)
 const mat=source.material.clone()
 mat.side=T.DoubleSide;mat.roughness=.91
 const natural={crimson:0,rose:0,tulip:4,daisy:3,sunflower:3,lily:1,lavender:5,peony:1}[name]===tone
 const target=rgb(shades[tone])
 mat.customProgramCacheKey=()=>name
 mat.onBeforeCompile=shader=>{
 shader.uniforms.petalTint={value:target}
 shader.uniforms.mixTone={value:natural?0:1}
 shader.vertexShader='varying vec3 vFlower;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFlower=position;')
 shader.fragmentShader='varying vec3 vFlower; uniform vec3 petalTint; uniform float mixTone;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec3 original=diffuseColor.rgb;
 float radius=length(vFlower.xz);
 float mask=1.0-smoothstep(0.015,0.09,original.g-max(original.r,original.b));
 float lum=dot(original,vec3(.36,.48,.16));
 ${name==='sunflower'?'mask*=smoothstep(.32,.43,radius);':''}
 ${name==='daisy'?'mask*=smoothstep(.14,.24,radius);':''}
 ${name==='lily'?'mask*=smoothstep(.11,.21,radius);':''}
 ${name==='rose'?'lum=pow(max(original.r,0.0),1.24);':''}
 float value=lum*${({rose:'1.25',tulip:'.91',daisy:'1.13',sunflower:'1.72',lily:'1.76',peony:'1.29',lavender:'3.1',crimson:'1.0'})[name]};
 vec3 dye=petalTint*value+smoothstep(.84,1.2,value)*vec3(.048,.036,.027);
 diffuseColor.rgb=mix(original,dye,mask*mixTone);
 `).replace('#include <opaque_fragment>',`
 outgoingLight+=diffuseColor.rgb*(.055+.14*pow(1.0-abs(dot(normal,normalize(vViewPosition))),3.0));
 #include <opaque_fragment>`)
 }
 materialCache.set(key,mat);return mat
}
function importedBloom(name,tone,slot){
 const outer=new T.Group(),center=group(outer,0,0,0),source=flowers.get(name)
 const material=flowerPaint(source,name,tone)
 if(name==='lavender'){
 for(let i=-2;i<=2;i++){
 const spike=new T.Mesh(source.geometry,material)
 spike.position.set(i*.118,.03-.127*abs(i),.072*sin(4*i));spike.rotation.z=-.18*i;spike.scale.set(1.13,.93,1.13)
 center.add(spike)
 tube(center,'#718153',.014,[0,-.64,0],[i*.056,-.28,spike.position.z*.55],spike.position.toArray())
 }
 }else{
 const head=new T.Mesh(source.geometry,material)
 head.castShadow=head.receiveShadow=true
 head.scale.set(1,.96+.08*cos(5*slot),1)
 if(name==='rose'||name==='crimson'){
 const g=source.geometry.clone(),p=g.attributes.position
 g.userData.persistent=false
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),z=p.getZ(i),y=p.getY(i),a=Math.atan2(x,z),r=Math.hypot(x,z)
 let wave=.038*sin(4*a+3*y+slot)+.019*sin(7*a-5*y)+.01*sin(13*a+slot)
 let size=1+wave+.055*sin(3*slot)
 p.setXYZ(i,x*size,y+wave*r*1.35,z*size)
 }
 head.geometry=g
 }
 center.add(head)
 }
 return outer
}
function model(code,slot=0){
 const k=Math.floor(code/10),tone=code%10
 const name=k===0&&tone===0&&slot%2===1&&flowers.has('crimson')?'crimson':sources[k]
 if(k<7&&flowers.has(name))return importedBloom(name,tone,slot)
 const variant=slot%3,key=code*3+variant
 if(!models.has(key))models.set(key,flowerShape(k===6?0:k,shades[tone],variant))
 return models.get(key).clone()
}
async function hydrate(){
 const results=await Promise.allSettled(sources.map(loadFlower))
 results.forEach((r,i)=>{if(r.status==='rejected')console.warn('Using local fallback for '+sources[i],r.reason)})
 function apply(){
 if(drag||editBox.open){setTimeout(apply,120);return}
 if(oldGift)return;lastWrap=''
 for(const key of Object.keys(thumbs))delete thumbs[key]
 if(presets.open)showMixes()
 for(let stem of active)stem.head.userData.variant=-1
 if(!editor.hidden)refresh(-3)
 else if(!gift.hidden)build(-3)
 }
 apply()
}

function tie(parent=root){
 const ribbon=new Surface(),colorBase=rgb(ribbons[color])
 const shadow=(t,u)=>tint(colorBase,.8+.14*cos(u*6+t*3)+.13*sin(8*t),.04+.16*pow(abs(u),9))
 ribbon.patch(80,7,(u,v)=>{
 const a=u*PI,r=.419+.02*sin(PI*v)+.012*sin(14*v)
 return [r*sin(a),-1.62+.277*v+.035*cos(a),r*.86*cos(a),shadow(a,v)]
 })
 for(let side of [-1,1]){
 const loop=new T.CatmullRomCurve3([[.01,.04,.4],[.45,.25,.55],[.9,.36,.52],[1.035,.26,.35],[.88,.029,.24],[.54,.018,.28],[0,0,.44]].map(([x,y,z])=>new T.Vector3(side*x,y-1.5+(side===1?.081*x:0),z)))
 ribbon.patch(12,44,(u,t)=>{
 let p=loop.getPoint(t),d=loop.getTangent(t),w=u*(.077+.08*sin(PI*t))
 let ridge=.024*cos(u*PI*1.3+t)*(.8+.4*cos(t*8))
 return [p.x-side*d.y*w,p.y+w*(.72+.19*cos(6*t))+ridge,p.z+sin(t*TAU)*w+ridge,shadow(t,u)]
 })
 const tail=new T.CatmullRomCurve3([[.03,0,.34],[.36,-.33,.56],[.54,-.72,.63],[.85,-1.05,.47],[.94,-1.4,.65]].map(([x,y,z])=>new T.Vector3(side*x,-1.5+y*(side===1?.82:1),z)))
 ribbon.patch(10,36,(u,t)=>{
 const v=t-.075*(1-abs(u))*t**8,p=tail.getPoint(v),d=tail.getTangent(v),w=.116*u
 return [p.x-d.y*w,p.y+d.x*w,p.z+w*sin(7*v+side)+.021*cos(u*5+t*5),shadow(t,u)]
 })
 }
 ribbon.patch(30,12,(u,v)=>{
 const r=.145+.017*sin(v*13)
 return [r*sin(u*PI)+.06*(v-.5),-.145+.29*v-1.5,.45+r*cos(u*PI),shadow(u,v)]
 })
 ribbon.draw(parent,silk)
}
function koreanWrap(base,f){
 const {width,lift}=wrapFit(f)
 const paper=new Surface(),dye=rgb(['','#ffabc5','#b79ae8','#d39561','#86c6b1'][wrap])
 // Staggered fan panels with pale turnbacks and a crossed front.
 function panel(center,span,height,tilt,layer,mix){
 const col=dye.clone().lerp(ivory,mix)
 paper.patch(80,26,(u,t)=>{
 const a=center+span*u+tilt*.32*(1-t)
 const peak=1-abs(u-.22*tilt)
 const lip=height+.49*peak+.25*tilt*u-.13*cos(a)
 const y=-1.51+t*(1.51+lip)
 const k=(y+1.51)/2
 const pleat=.046*cos(12*a+.6*t)+.022*sin(23*a)
 const edge=abs(u)**12
 const r=.31+layer*.015+(.98*f-.15+layer*.033)*(y+1.51)+(.34*f+.12*edge)*t**4+pleat+.105*peak*t*t
 // Keep the pleats gathered at the knot and lift the wider outer corners less.
 const w=1+(width-1)*t
 const rise=lift(a)*t*t*(.87-.22*Math.max(0,lip))
 return [sin(a)*r*w,y+rise,cos(a)*r*.76*w,tint(col,.76+.23*t+pleat*1.8-.13*edge,.58*t**38+.19*edge)]
 })
 }
 panel(0,PI,-.07,0,0,.77)
 for(const sign of [-1,1]){
 panel(sign*2.42,1.05,.37,sign,1,.55)
 panel(sign*1.66,.93,.29,-sign,2,.27)
 panel(sign*1.13,.81,.04,sign,3,.66)
 panel(sign*.86,1.13,-.23,sign,sign===1?5:4,.11)
 }
 paper.patch(128,18,(u,t)=>{
 const a=u*PI,r=.36+t*(.48+.095*cos(a*9))+.04*sin(a*16)
 return [sin(a)*r,-1.49-t*(.78+.13*cos(a*6)),cos(a)*r*.76,tint(dye,.72+.13*cos(a*9)+.16*t,.24)]
 })
 paper.draw(base,paperMat)
}
function wrapFit(f){
 // Sample the flower canopy in bouquet coordinates, independent of camera rotation.
 const fit=active.length>0
 const rear=fit?Math.min(.79,.32+active.reduce((sum,s)=>sum+s.target.y,0)/active.length*.21):0
 const width=fit?Math.max(.94,Math.min(1.095,.86+Math.max(...active.map(s=>abs(s.target.x)))*.09)):1
 function lift(a){
 if(!fit)return 0
 const back=(1-cos(a))*.5
 let rise=.22+rear*back
 for(const s of active){
 const {x,y,z}=s.target
 // Leave a notch under each nearby bloom. Central flowers sit inside the sleeve.
 const d=Math.hypot(x-1.96*f*width*sin(a),z-1.47*f*width*cos(a))
 const room=y-[.49,.38,.47,.6,.52,.54,.52,.58,.57,.48][Math.floor(s.code/10)]
 rise=Math.min(rise,room-(.2+.36*back)+.94*Math.max(0,d-.34))
 }
 return Math.max(0,rise)
 }
 return {width,lift}
}
function paperLayers(base,f){
 const {width,lift}=wrapFit(f)
 const sheets=new Surface(),dye=rgb(['','#f4b5c6','#c9b6ec','#c99762','#94c6ad'][wrap])
 // A continuous liner behind overlapping sheets, then flared outer panels.
 function sheet(center,span,layer,slant,tone){
 sheets.patch(84,22,(u,t)=>{
 let a=center+u*span+slant*(1-t),lip=pow(t,4)
 let fold=.042*sin(9*a+.6*t)+.016*cos(19*a)+.014*cos(31*a-.4*t)
 let gather=.029*cos(18*a)*pow(1-t,2)
 let rim=layer===0?.20-.17*cos(a):.29-.19*cos(a)+.42*u*(layer%2?1:-1)-.13*u*u+.04*sin(a*5)
 let radius=0
 let y=-1.55+(1.55+rim)*t+.038*sin(5*a)*lip
 const progress=(y+1.55)/1.92
 radius=.32+(1.965*f-.32)*progress+fold*progress+gather+layer*(.012+.056*progress)
 const edge=abs(u)**42,shade=.98+fold*1.7-.20*(1-t)**3+.045*cos(15*a)
 const w=1+(width-1)*t
 return [sin(a)*radius*w,y+lift(a)*t*t,cos(a)*radius*.74*w,tint(tone,shade,edge*.48+.24*t**40)]
 })
 }
 sheet(0,PI,0,0,dye.clone().lerp(ivory,.64))
 for(let i=0;i<5;i++){
 let angle=(i-2)*TAU/5+.45
 sheet(angle,1.03,i+1,(i%2?-.41:.41),dye.clone().lerp(ivory,[.23,.54,.31,.13,.33][i]))
 }
 // A final diagonal lap across the front, gathered at the knot.
 sheets.patch(86,28,(u,t)=>{
 const a=.04+u*1.14+.54*(1-t)
 const rise=1.34+.67*u+.04*sin(u*3.7)
 const radius=.407+(1.965*f+.135)*t*rise/1.92+.064*sin(9*a)*t+.037*sin(16*a)*(1-t)+.032*cos(5*a+2*t)+.015*sin(19*a)
 const w=1+(width-1)*t*rise/1.92
 return [sin(a)*radius*w,-1.54+t*rise+lift(a)*t*t*(rise/1.92)**2,cos(a)*radius*.77*w,tint(dye,.9+.1*sin(a*9)+.11*t,.065+.68*t**48)]
 })
 sheets.patch(144,18,(u,t)=>{
 const a=u*PI,r=.334+.36*t+(.05+.035*t)*sin(a*10+.4*t)+.028*cos(19*a)
 return [sin(a)*r,-1.47-t*(.86+.095*cos(5*a)+.061*sin(9*a)),cos(a)*r*.84,tint(dye,.69+.26*t+.08*cos(a*10),.15)]
 })
 sheets.draw(base,paperMat)
}
function sprigs(base,f){
 const s=new Surface(),rand=seeded(614),stem=rgb('#6f814d')
 // Each spray branches away from the main flowers into a loose halo.
 const sprigTips=[[-2.31,1.12,.7],[-1.94,2.37,.38],[-.71,2.78,.09],[.62,2.87,.06],[1.94,2.28,.12],[2.31,1.12,.51],[-1.48,.62,1.52],[1.46,.66,1.36],[.16,.56,1.68],[-1.8,1.43,-1.13],[1.83,1.64,-1.05],[.21,2.78,-1.23],[-.88,1.31,-1.97],[.85,1.46,-1.88],[.07,.68,-2.04],[-1.26,2.04,-1.27],[1.47,2.02,-1.27]]
 for(let j=0;breath&&j<sprigTips.length;j+=breath===1?2:1){
 let [x,y,z]=sprigTips[j],p=new T.Vector3(x*.29*f,.86,z*.29*f),tip=new T.Vector3(x*.91*f,Math.max(y,1.04),z*.91*f)
 s.rod(pivot.toArray(),p.toArray(),.011,stem)
 s.rod(p.toArray(),tip.toArray(),.011,stem)
 for(let i=0;i<7;i++){
 let joint=p.clone().lerp(tip,.47+i*.085),a=i*2.4+j
 const center=joint.clone().add(new T.Vector3(.24*cos(a),rand()*.24+.10,.22*sin(a)))
 s.rod(joint.toArray(),center.toArray(),.006,stem)
 for(let m=0;m<3;m++){
 const x=center.x+.065*cos(m*2.4+a),y=center.y+.09*rand(),z=center.z+.067*sin(m*2.4+a)
 s.rod(center.toArray(),[x,y,z],.0038,stem)
 const size=.035+rand()*.043
 for(let n=0;n<5;n++){
 let a=n*TAU/5
 s.patch(3,3,(u,v)=>[x+size*v*(sin(a)+u*cos(a)*.62),y+size*v*(cos(a)-u*sin(a)*.62),z+size*(v*.55+u*u*.24),tint(ivory,.84+.33*v)])
 }
 s.bead(x,y,z,.013,.013,.013,rgb('#d6ad5d'),4)
 }
 }
 }
 // Eucalyptus sprays with opposite pairs of round, blue-green leaves.
 for(const side of [-1,1])for(let j=0;j<(eucalyptus===2?4:eucalyptus*2);j++){
 const start=new T.Vector3(side*.68*f,.85,-.18),end=new T.Vector3(side*(2.6-j*.51)*f,1.47+j*.47,-.87+.04*j)
 s.rod(pivot.toArray(),start.toArray(),.02,stem)
 s.rod(start.toArray(),end.toArray(),.02,stem)
 for(let i=0;i<9;i++){
 const joint=start.clone().lerp(end,.32+i*.08),a=side*(i*2.39+.28)
 let r=.218-.012*i,col=rgb(i%2?'#527a65':'#799684')
 s.patch(12,10,(u,v)=>{
 let w=r*pow(sin(PI*v),.52)*u
 return [joint.x+cos(a)*w+sin(a)*r*v*1.8,joint.y+r*v*1.65+w*.42,joint.z-sin(a)*w+cos(a)*r*v*2+.04*abs(u)*v,tint(col,.58+.41*v+.08*u+.13*(1-abs(u))**10)]
 })
 }
 }
 s.draw(base,leavesMat)
}

function foliage(base,f){
 const leaves=new Surface(),rand=seeded(102),green=rgb('#496d49')
 for(let j=0;j<16;j++){
 let a=j*2.4,r=f*(1.87+rand()*.6),h=.94+rand()*1.47
 const from=[.69*f*sin(a),.84,.52*f*cos(a)]
 leaves.rod(pivot.toArray(),from,.018,green)
 let end=[r*sin(a),h,r*.57*cos(a)-.44]
 blade(leaves,from,end,(.14+.16*rand())*f,a+.46,rand()>.5?rgb('#557a52'):rgb('#355e47'))
 }
 for(let j=-3;j<=3;j++){
 const foot=[j*.16*f,.83,-.56*f],tip=[j*.65*f,2.55-.10*j*j,-1.73*f]
 leaves.rod(pivot.toArray(),foot,.016,green)
 leaves.rod(foot,tip,.016,green);blade(leaves,tip,[tip[0]+.08,tip[1]+.24,tip[2]-.12],.085,.15*j,rgb("#73977a"))
 for(let k=0;k<7;k++){
 let p=k/8,x=foot.map((v,i)=>v*(1-p)+tip[i]*p)
 blade(leaves,x,[x[0]+(k%2?1:-1)*.34,x[1]+.36,x[2]-.29],.15,.3*j,rgb('#6e906d'))
 }
 }
 leaves.draw(base,leavesMat)
}
const finishMaterials=new Map()
function accessory(parent,name,shade,factor=1){
 const src=flowers.get(name),key=name+shade
 if(!finishMaterials.has(key)){
 const m=src.material.clone()
 m.color.set(shade)
 if(name==='satin'){
 const satin=new T.MeshPhysicalMaterial({map:m.map,normalMap:m.normalMap,color:m.color,roughness:.34,metalness:.035,sheen:.72,sheenRoughness:.44,sheenColor:m.color.clone().lerp(ivory,.36),side:T.DoubleSide})
 finishMaterials.set(key,satin);m.dispose()
 }else{
 m.side=T.DoubleSide;m.roughness=.91;m.vertexColors=true
 finishMaterials.set(key,m)
 }
 }
 const obj=new T.Mesh(src.geometry,finishMaterials.get(key))
 if(name!=='satin'){
 const {width,lift}=wrapFit(factor)
 obj.geometry=src.geometry.clone();obj.geometry.userData.persistent=false
 const p=obj.geometry.attributes.position
 for(let i=0;i<p.count;i++){
 const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 const t=T.MathUtils.smoothstep(y,-1.5,.15)
 const s=1-(1-factor*width)*t
 const a=Math.atan2(x,z/.765)
 const h=T.MathUtils.clamp((y+1.5)/1.95,0,1)
 p.setXYZ(i,x*s,y+lift(a)*h*h*.87,z*s)
 }
 obj.geometry.computeVertexNormals();obj.geometry.computeBoundingSphere();obj.geometry.computeBoundingBox()
 }
 if(name==='satin'&&wrap&&foldStyle===2){
 obj.scale.set(1.49,1.15,1.19)
 obj.position.set(0,.225,-.052)
 }
 if(name==='satin'&&!wrap)obj.position.z=-.19;obj.castShadow=obj.receiveShadow=true;parent.add(obj)
}
function decorate(base,factor){
 if(breath||eucalyptus)sprigs(base,factor)
 if(stems.length>=4)foliage(base,factor)
 if(wrap){
 // Tuck the greenery inward until it clears the raised rear panels.
 for(const part of base.children){
 const geo=part.geometry,p=geo.attributes.position
 for(let i=0;i<p.count;i++){
 const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 const rear=T.MathUtils.smoothstep(-z,-.6,.65)
 const low=1-T.MathUtils.smoothstep(y,1.18,2.25)
 const lift=(.23+.48*rear)*low*T.MathUtils.smoothstep(y,-.5,1.1)
 const tuck=1-.19*low
 p.setXYZ(i,x*tuck,y+lift,z*tuck)
 }
 geo.computeVertexNormals()
 }
 }
 if(wrap){
 if(!foldStyle&&flowers.has('tissue')&&flowers.has('sleeve')){
 accessory(base,'tissue',['','#fff9f3','#f8f3ff','#fff1d8','#f6fff5'][wrap],factor)
 accessory(base,'sleeve',['','#f6b9cd','#cbb9eb','#cb9861','#9bcdb6'][wrap],factor)
 }else if(foldStyle===2)koreanWrap(base,factor);else paperLayers(base,factor)
 }
 if(flowers.has('satin')){
 const band=new Surface()
 band.patch(80,12,(u,t)=>{
 const a=u*PI,r=(wrap?.54:.27)+.015*sin(t*PI)+.009*sin(t*15)+.012*cos(a*11)
 return [r*sin(a),-1.62+.236*t+.025*cos(a),r*cos(a)*.8,tint(rgb(ribbons[color]),.88+.15*sin(t*9),.06)]
 })
 band.draw(base,silk)
 accessory(base,'satin',ribbons[color])
 }else tie(base)
}
const models=new Map(),stemGeo=new T.CylinderGeometry(.045,.065,1,9),up=new T.Vector3(0,1,0)
const pivot=new T.Vector3(0,-1.49,0),temp=new T.Vector3()
let lastWrap='',base=null,active=[],leaving=[],nextId=0,ids=stems.map(()=>++nextId)
const undoStack=[],redoStack=[]
let spots=stems.map(()=>null)
function state(){return [stems.slice(),color,wrap,shape,ids.slice(),spots.slice(),foldStyle,breath,eucalyptus]}
function checkpoint(){
 undoStack.push(state());if(undoStack.length>60)undoStack.shift();redoStack.length=0
}
function restore(from,to){
 if(!from.length)return
 to.push(state());[stems,color,wrap,shape,ids,spots,foldStyle,breath,eucalyptus]=from.pop();refresh()
}
undoBtn.onclick=()=>restore(undoStack,redoStack)
redoBtn.onclick=()=>restore(redoStack,undoStack)

function release(o){
 o.removeFromParent();o.traverse(m=>{
 if(m.isInstancedMesh)m.dispose()
 if(m.geometry&&!m.geometry.userData.persistent&&m.geometry!==ball&&m.geometry!==stemGeo)m.geometry.dispose()
 })
}
function resetScene(){
 cancelAnimationFrame(anim);[...root.children].forEach(release)
 base=null;active=[];leaving=[];lastWrap='';heads=[]
}
function makeStem(id,code,i){
 const holder=group(root,0,0,0),head=model(code,i)
 holder.add(head)
 let green=['#47703f','#668347','#467553'][code%3]
 let shaft=mesh(holder,green,0,0,0,1,1,1,stemGeo)
 let tail=mesh(holder,green,0,0,0,1,1,1,stemGeo)
 let leaf=leafTemplate.clone();holder.add(leaf)
 leaf.rotation.set(.25,0,(code%2?1:-1)*.71)
 const curve=mesh(holder,green,0,0,0,1,1,1,new T.CylinderGeometry(.05,.05,1,8,24, true))
 curve.frustumCulled=false
 return {id,code,holder,head,shaft,curve,tail,leaf}
}
const joint=new T.Vector3(),tip=new T.Vector3()
function paperScale(){return Math.min(1,.48+Math.max(1,stems.length)*.08)}
function segment(part,a,b,scale){
 temp.subVectors(b,a)
 const length=temp.length()
 part.visible=length>.001
 if(!part.visible)return
 part.position.lerpVectors(a,b,.5)
 part.scale.set(scale,length+.018*scale,scale)
 part.quaternion.setFromUnitVectors(up,temp.normalize())
}
const point=new T.Vector3(),direction=new T.Vector3(),sideAxis=new T.Vector3(),normalAxis=new T.Vector3()
function curvedStem(s,end,scale){
 const geo=s.curve.geometry,v=geo.attributes.position,n=geo.attributes.normal
 const key=[end.x,end.y,end.z,scale,joint.x,joint.z].join(',')
 if(s.curve.userData.key===key)return
 s.curve.userData.key=key
 const radius=Math.hypot(end.x,end.z)
 sideAxis.set(-end.z,0,end.x).normalize()
 if(radius<.001)sideAxis.set(1,0,0)
 // Rise inside the paper, then ease the stem outward over its lip.
 const entry=temp.lerpVectors(pivot,joint,.85)
 for(let i=0;i<=24;i++){
 const t=Math.max(0,(i-8)/16),u=1-t
 if(i<8){
 point.lerpVectors(pivot,entry,i/8)
 direction.subVectors(entry,pivot)
 }else{
 point.copy(entry).multiplyScalar(u*u*u).addScaledVector(joint,3*u*u*t).addScaledVector(tip,3*u*t*t).addScaledVector(end,t*t*t)
 direction.copy(entry).multiplyScalar(-u*u).addScaledVector(joint,u*u-2*u*t).addScaledVector(tip,2*u*t-t*t).addScaledVector(end,t*t)
 }
 if(i===15)s.leaf.position.copy(point)
 if(direction.lengthSq()<1e-9)direction.subVectors(end,entry)
 normalAxis.crossVectors(direction,sideAxis).normalize()
 for(let k=0;k<=8;k++){
 const a=k*Math.PI/4,idx=9*i+k
 const x=sideAxis.x*Math.cos(a)+normalAxis.x*Math.sin(a),y=normalAxis.y*Math.sin(a),z=sideAxis.z*Math.cos(a)+normalAxis.z*Math.sin(a)
 n.setXYZ(idx,x,y,z);v.setXYZ(idx,point.x+x*.05*scale,point.y+y*.05*scale,point.z+z*.05*scale)
 }
 }
 v.needsUpdate=n.needsUpdate=true
}
function placeStem(s){
 const pos=s.head.position,scale=Math.min(1,s.head.scale.x)
 const f=paperScale()
 if(wrap){
 // Use the same elliptical cross-section as the paper. Keep the lower
 // stem inside its narrowest folds until it clears the highest rim.
 const radius=Math.hypot(pos.x,pos.z/.74)
 const t=Math.min(1,2.07/Math.max(.01,pos.y-pivot.y),1.18*f/Math.max(.01,radius))
 joint.set(pos.x*t,.83,pos.z*t)
 tip.lerpVectors(joint,pos,.72);tip.y=Math.max(.91,tip.y)
 s.shaft.visible=false;s.curve.visible=true
 curvedStem(s,pos,scale)
 s.leaf.rotation.z=(s.head.userData.index%2?1:-1)*.65
 s.leaf.scale.set(.16,.39,.072).multiplyScalar(scale*f)
 s.leaf.visible=pos.y>1.38&&scale>.1
 }else{
 segment(s.shaft,pivot,pos,scale)
 s.curve.visible=false
 s.leaf.visible=true
 s.leaf.rotation.z=(s.head.userData.index%2?1:-1)*.65
 s.leaf.position.lerpVectors(pivot,pos,.64)
 s.leaf.scale.set(.19,.56,.072).multiplyScalar(scale)
 }
 const length=wrap?1.28:1.56
 s.tail.position.set(-pos.x*.115,pivot.y-length/2,-pos.z*.13)
 temp.set(pos.x*.23,length,pos.z*.26)
 s.tail.scale.set(scale,temp.length(),scale)
 s.tail.quaternion.setFromUnitVectors(up,temp.normalize())
}
// Stagger a high crown above an elliptical ring. Reserve the front for the last addition.
function bouquetLayout(n){
 if(n<5)return slots.slice(0,n)
 const inner=n<7?1:n<9?2:n<11?3:n<14?4:5
 const outer=n-inner, radius=Math.min(2.04,1.18+.109*(outer-4))
 const crown=inner===1?0:inner===2?.62:inner===3?.76:inner===4?.86:1
 const layout=[]
 for(let i=0;i<n;i++){
 if(i<inner){
 const a=TAU*i/inner+(inner===2?PI/2:0)
 layout.push([crown*sin(a),2.31-.32*cos(a)+.06*sin(i*4),crown*cos(a)])
 }else{
 const j=n-1-i
 const a=TAU*(j%2?1:-1)*Math.ceil(j/2)/outer
 layout.push([radius*sin(a),1.53-.59*cos(a)+.32*Math.max(0,-cos(a))+.11*sin(3*a)+.13*sin(a)**2,radius*.88*cos(a)])
 }
 }
 // Keep a hand-placed bloom in its chosen position and free its nearest automatic slot.
 for(let i=0;i<n;i++)if(spots[i]){
 const [x,y,z]=spots[i]
 let best=i,dist=Infinity
 layout.forEach(([u,v,w],j)=>{
 if(j<i&&spots[j]||j===n-1&&i!==j&&!spots[j])return
 const d=(x-u)**2+(y-v)**2+(z-w)**2
 if(d<dist){best=j;dist=d}
 })
 const swap=layout[i];layout[i]=layout[best];layout[best]=swap
 }
 return layout
}
function build(animate=-1){
 cancelAnimationFrame(anim)
 if(animate===-2&&editor.hidden)resetScene()
 let previous=new Map(active.map(s=>[s.id,s]))
 let factor=paperScale(),spread=[1,1.09,.82][shape]
 const layout=bouquetLayout(stems.length)
 active=stems.map((code,i)=>{
 let [x,y,z]=layout[i],k=Math.floor(code/10)
 x*=spread;y+=shape===1?Math.abs(x)*.15:shape===2?.35-.23*Math.abs(x):0
 if(stems.length===2)x+=.57
 if(k===5)y+=.04
 if(spots[i])[x,y,z]=spots[i]
 let s=previous.get(ids[i]);previous.delete(ids[i])
 let fresh=!s
 if(!s)s=makeStem(ids[i],code,i)
 if(s.code!==code||(!fresh&&s.head.userData.variant!==i%3)){
 let old=s.head;s.head=model(code,i);s.head.position.copy(old.position);s.head.quaternion.copy(old.quaternion)
 s.head.scale.setScalar(.83);release(old);s.holder.add(s.head);s.code=code
 }
 if(wrap){
 const clearance=[.57,.65,.55,.71,.65,.76,.6,.71,.73,.63][k]
 const rim=(foldStyle?.47:.38)-.20*z/Math.max(.1,Math.hypot(x,z))
 y=Math.max(y,rim+clearance)
 }
 s.target=new T.Vector3(x,y,z)
 const upright=k===1||k===5
 const newest=i===stems.length-1
 const radius=Math.hypot(x,z)
 const edge=T.MathUtils.smoothstep(radius,.64,1.58)
 // Raise inner flowers toward the light and fan the rim outward.
 const pitch=newest?(upright?.42:1.32):upright?.13+.27*edge:.85+.18*edge+.13*z+.055*sin(i*7.61)
 const azimuth=newest?0:Math.atan2(x,z)*(.16+.69*edge)
 const axis=new T.Vector3(sin(azimuth)*sin(pitch),cos(pitch),cos(azimuth)*sin(pitch))
 s.rotation=new T.Quaternion().setFromUnitVectors(up,axis)
 s.head.userData.variant=i%3;s.head.userData.index=i
 const naturalSize=i===stems.length-1?1:[.99,.98,.98,.88,.95,.94,1.02,1,.93,1,.85,.9,.94,.95,.83][i]
 s.head.children[0].scale.setScalar(naturalSize)
 s.head.children[0].rotation.z=sin(i*12.73)*.11
 s.rotation.multiply(new T.Quaternion().setFromAxisAngle(up,i*2.4*(k===5?.08:1)))
 if(fresh){
 s.head.position.lerpVectors(pivot,s.target,.55);s.head.quaternion.copy(s.rotation);s.head.scale.setScalar(.001)
 }
 s.delay=animate===-2?i*48:0
 return s
 })
 heads=active.map(s=>s.head)
 leaving.push(...previous.values())
 const fitKey=wrap?active.map(s=>[s.code,...s.target.toArray()].join(',')).join(';'):''
 const key=[fitKey,factor,wrap,color,foldStyle,breath,eucalyptus,stems.length>=4,!!stems.length].join('/')
 if(key!==lastWrap){
 if(base)release(base);base=group(root,0,0,0);lastWrap=key
 if(stems.length||wrap)decorate(base,factor)
 }
 for(let s of [...active,...leaving]){
 s.start=s.head.position.clone();s.startRot=s.head.quaternion.clone();s.size=s.head.scale.x
 }
 let start=performance.now()
 function step(now,finish=false){
 let more=false
 for(let s of active){
 let t=finish?1:Math.min(1,Math.max(0,(now-start-s.delay)/460))
 let ease=1-(1-t)**3
 s.head.position.lerpVectors(s.start,s.target,ease)
 s.head.quaternion.slerpQuaternions(s.startRot,s.rotation,ease)
 s.head.scale.setScalar(s.size+(1-s.size)*(ease+1.12*t*(t-1)**2))
 placeStem(s);more||=t<1
 }
 let out=finish?1:Math.min(1,(now-start)/220)
 if(out===1){leaving.forEach(s=>release(s.holder));leaving=[]}
 else for(let s of leaving){
 s.head.scale.setScalar(s.size*(1-out*out));s.head.position.lerpVectors(s.start,pivot,out*out*.42);placeStem(s);more=true
 }
 render();if(more)anim=requestAnimationFrame(step)
 }
 settle=()=>{cancelAnimationFrame(anim);step(start,true)}
 if(reduced||animate===-3)settle();else step(start)
}
let settle=()=>{}

const thumbs={}
const mini=new T.WebGLRenderTarget(128,128),miniCam=new T.OrthographicCamera(-.94,.94,.94,-.94,.1,100)
mini.texture.colorSpace=T.SRGBColorSpace;miniCam.position.copy(camera.position);miniCam.quaternion.copy(camera.quaternion)
function thumb(code){
 if(!thumbs[code]){
 let g=group(scene,0,0,0),k=Math.floor(code/10)
 root.visible=false;g.rotation.x=k===1||k===5?.41:1.2;g.rotation.z=-.23;g.position.y=k===1?-.22:0
 g.add(model(code));renderer.setRenderTarget(mini);renderer.render(scene,miniCam)
 let pixels=new Uint8Array(128*128*4);renderer.readRenderTargetPixels(mini,0,0,128,128,pixels);renderer.setRenderTarget(null)
 let icon=document.createElement('canvas');icon.width=icon.height=128
 let ctx=icon.getContext('2d'),data=ctx.createImageData(128,128)
 for(let y=0;y<128;y++)data.data.set(pixels.subarray(y*512,(y+1)*512),(127-y)*512)
 ctx.putImageData(data,0,0);thumbs[code]=icon.toDataURL();release(g);root.visible=true
 }
 return '<img alt="" src="'+thumbs[code]+'">'
}
function buttons(el,labels,selected,fn,html,colors){
 el.replaceChildren()
 labels.forEach((name,i)=>{
 let b=document.createElement('button');el.append(b);b.title=name;b.setAttribute('aria-label',name)
 b.setAttribute('aria-pressed',selected===i);b.onclick=()=>fn(i)
 if(colors)b.style.background=colors[i];else b.innerHTML=html?html(i)+name:name
 })
}
function tabPage(n){
 document.querySelectorAll('nav button').forEach((b,i)=>{b.setAttribute('aria-pressed',i===n);b.onclick=()=>tabPage(i)})
 document.querySelectorAll('.pane').forEach((p,i)=>p.hidden=n!==i)
}
function describe(code){return toneNames[code%10]+' '+names[Math.floor(code/10)]}
function stripUI(el,active,fn){
 el.replaceChildren()
 stems.forEach((code,i)=>{
 let b=document.createElement('button');b.innerHTML=thumb(code)+(el===places?i+1:'');b.title=describe(code)+' '+(i+1);b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',active===i);b.onclick=()=>fn(i);el.append(b)
 })
}
function controls(){
 add.setAttribute('aria-label','Add '+toneNames[tone].toLowerCase()+' '+names[kind].toLowerCase())
 add.innerHTML='＋ Add '+names[kind].toLowerCase()

 species.textContent=names[kind];meaning.textContent=meanings[kind]
 buttons(catalog,names,kind,i=>{kind=i;tone=defaults[i];controls()},i=>thumb(i*10+(i===kind?tone:defaults[i])))
 buttons(tints,toneNames,tone,i=>{tone=i;controls()},null,shades)
 for(const [id,value] of [['breath',breath],['eucalyptus',eucalyptus]]){
 const el=document.getElementById(id)
 buttons(el,['None','Light','Full'],value,i=>{
 if(i===value)return
 checkpoint()
 if(id==='breath')breath=i;else eucalyptus=i
 refresh()
 })
 }
 buttons(styles,['Round','Fan','Tall'],shape,i=>{if(shape===i)return;checkpoint();spots=stems.map(()=>null);shape=i;refresh()})
 buttons(document.getElementById('folds'),['Classic','Layered','Korean'],foldStyle,i=>{
 if(i===foldStyle&&wrap)return
 checkpoint();foldStyle=i;if(!wrap)wrap=1;refresh()
 })
 buttons(paper,['Bare','Blush','Lilac','Kraft','Mint'],wrap,i=>{if(wrap===i)return;checkpoint();wrap=i;refresh()},i=>'<span style="width:25px;height:29px;border-radius:3px;transform:rotate(12deg);border:1px solid #0001;background:'+['white','#ffcfdf','#e5d5ff','#f4e3bd','#b4dace'][i]+'"></span>')
 buttons(ribbon,['Pink','Lavender','Sage','Blue','Gold','Red'],color,i=>{if(color===i)return;checkpoint();color=i;refresh()},null,ribbons)
}
function refresh(index=-1){
 controls();stripUI(strip,-1,edit)
 total.textContent='Your bouquet · '+stems.length+' / 15'
 arrange.disabled=send.disabled=!stems.length;add.disabled=stems.length>=15
 warning.textContent=add.disabled?'Bouquet full. Remove a flower to add another.':!stems.length?'Drag a flower here or tap Add to begin.':''
 undoBtn.disabled=!undoStack.length;redoBtn.disabled=!redoStack.length
 build(index)
 if(index>=0&&!reduced)visitBloom(active[index].id)
}
function edit(i){
 editing=i;let code=stems[i],k=Math.floor(code/10)
 editTitle.textContent=names[k]+' · '+(i+1);editMeaning.textContent=meanings[k]
 buttons(recolor,toneNames,code%10,t=>{if(stems[i]===k*10+t)return;checkpoint();stems[i]=k*10+t;refresh();edit(i)},null,shades)
 stripUI(places,i,j=>{if(i===j)return;checkpoint();[ids[i],ids[j]]=[ids[j],ids[i]];[stems[i],stems[j]]=[stems[j],stems[i]];editBox.close();refresh(j)})
 if(!editBox.open)editBox.showModal()
}
removeBtn.onclick=()=>{checkpoint();spots.splice(editing,1);ids.splice(editing,1);stems.splice(editing,1);editBox.close();refresh()}
arrange.onclick=()=>edit(0)
add.onclick=()=>{if(stems.length>=15)return;checkpoint();spots.push(null);ids.push(++nextId);stems.push(kind*10+tone);refresh(stems.length-1);if(Math.abs(angle)>.01)front.onclick();strip.scrollLeft=strip.scrollWidth}
function showMixes(){
 buttons(mixes,mixNames,-1,replace,i=>{
 const recipe=recipes[i]
 return '<span class="posy">'+[1,2,0].map(j=>thumb(recipe[j])).join('')+'</span>'
 })
}
presetBtn.onclick=()=>{showMixes();presets.showModal()}
function replace(i){checkpoint();if(i<0){breath=eucalyptus=0;wrap ||= 1;cancelAnimationFrame(spin);angle=0;}stems=i<0?[]:recipes[i].slice(0,12);ids=stems.map(()=>++nextId);spots=stems.map(()=>null);presets.close();refresh(-2)}
empty.onclick=()=>replace(-1)
if(presets.open)showMixes()
let spin=0,drag=null
front.onclick=()=>{
 cancelAnimationFrame(spin)
 const from=angle%(Math.PI*2),delta=from>Math.PI?from-Math.PI*2:from< -Math.PI?from+Math.PI*2:from,start=performance.now()
 function turn(now){let t=reduced?1:Math.min(1,(now-start)/400);angle=delta*(1-t)**3;render();if(t<1)spin=requestAnimationFrame(turn)}
 turn(start)
}
document.addEventListener('keydown',e=>{
 if(drag||editor.hidden||document.querySelector('dialog[open]')||e.target.matches('input,textarea'))return
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();(e.shiftKey?redoBtn:undoBtn).click()}
})

const ray=new T.Raycaster(),stage=canvas.parentElement,ghost=document.createElement('div')
ghost.id='dragGhost';ghost.hidden=true;document.body.append(ghost)
const hint=document.querySelector('.hint'),originalHint=hint.innerHTML
function aim(e){
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 ray.setFromCamera({x:x*2-1,y:1-y*2},camera)
 return x>=0&&x<=1&&y>=0&&y<=1
}
function hitFlower(e){
 aim(e)
 let o=ray.intersectObjects(heads,true)[0]?.object
 while(o&&o.userData.index===undefined)o=o.parent
 return o?.userData.index
}
function onPlane(e,depth){
 aim(e)
 let p=ray.ray.at(depth,new T.Vector3())
 return root.worldToLocal(p)
}
function bound(p){
 p.y=T.MathUtils.clamp(p.y,.22,2.81)
 let radius=Math.hypot(p.x,p.z)
 if(radius>2.35){p.x*=2.35/radius;p.z*=2.35/radius}
 return p.toArray().map(n=>Math.round(n*100)/100)
}
function beginDrag(e,button){
 if(drag||e.button!==0||!e.isPrimary)return
 cancelAnimationFrame(spin)
 const target=button||canvas
 let index=button||editor.hidden?undefined:hitFlower(e)
 drag={target,id:e.pointerId,x:e.clientX,y:e.clientY,angle,index,button}
 target.setPointerCapture(e.pointerId)
 if(button){
 const k=Array.from(catalog.children).indexOf(button)
 drag.code=k*10+(k===kind?tone:defaults[k])
 }else if(index!==undefined){
 settle()
 const pos=active[index].head.position.clone()
 drag.depth=root.localToWorld(pos.clone()).sub(ray.ray.origin).dot(ray.ray.direction)
 drag.offset=pos.sub(onPlane(e,drag.depth));drag.original=active[index].target.clone()
 }
}
catalog.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b)beginDrag(e,b)})
catalog.ondragstart=()=>false
canvas.onpointerdown=e=>beginDrag(e,null)
function track(e){
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 drag.moved=true
 if(drag.button){
 if(ghost.hidden){
 ghost.innerHTML=thumb(drag.code);ghost.hidden=false;stage.classList.add('dropping')
 }
 ghost.style.transform='translate('+(e.clientX-35)+'px,'+(e.clientY-35)+'px)'
 let inside=aim(e)
 stage.classList.toggle('over',inside&&stems.length<15)
 hint.textContent=stems.length>=15?'Bouquet full':inside?'Release to add':'Drop on the bouquet'
 }else if(drag.index!==undefined){
 const s=active[drag.index]
 drag.point=bound(onPlane(e,drag.depth).add(drag.offset))
 s.head.position.fromArray(drag.point);placeStem(s);render()
 }else{angle=drag.angle+(e.clientX-drag.x)*.012;render()}
}
function finishDrag(e,cancel=false){
 if(!drag||e.pointerId!==drag.id)return
 if(!cancel&&drag.moved)track(e)
 let d=drag;drag=null
 ghost.hidden=true;stage.classList.remove('dropping','over');hint.innerHTML=originalHint
 if(d.button&&d.moved){
 d.button.addEventListener('click',stopClick,{capture:true,once:true})
 function stopClick(ev){ev.preventDefault();ev.stopImmediatePropagation()}
 setTimeout(()=>d.button.removeEventListener('click',stopClick,true),450)
 if(!cancel&&aim(e)&&stems.length<15){
 const depth=new T.Vector3(0,1.5,0).sub(ray.ray.origin).dot(ray.ray.direction)-1.05
 let pos=bound(onPlane(e,depth))
 checkpoint();kind=Math.floor(d.code/10);tone=d.code%10
 ids.push(++nextId);stems.push(d.code);spots.push(pos);refresh(stems.length-1);strip.scrollLeft=strip.scrollWidth
 }
 }else if(d.index!==undefined){
 if(cancel||!aim(e)){active[d.index].head.position.copy(d.original);placeStem(active[d.index]);render()}
 else if(d.moved){checkpoint();spots[d.index]=d.point;refresh()}
 else edit(d.index)
 }
 
}
document.addEventListener('pointermove',track)
document.addEventListener('pointerup',e=>finishDrag(e))
document.addEventListener('pointercancel',e=>finishDrag(e,true))
document.addEventListener('lostpointercapture',e=>finishDrag(e,true))
document.addEventListener('keydown',e=>{if(drag&&e.key==='Escape')finishDrag({pointerId:drag.id},true)})

const themeBtn=document.querySelector('#themeBtn'),musicBtn=document.querySelector('#musicBtn')
const icons={
 moon:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 music:'<path d="M9 17V6l11-3v12M9 10l11-3"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="17" cy="15.5" rx="3" ry="2.5"/>',
 pause:'<path stroke-width="4" d="M8 5v14m8-14v14"/>',
}
function iconButton(b,icon,title,caption,pressed){
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[icon]+'</svg>'+(caption?'<span>'+caption+'</span>':'')
 b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-pressed',String(pressed))
}
function preference(key,value){
 try{if(value!==undefined)localStorage.setItem('petal-'+key,value);return localStorage.getItem('petal-'+key)}catch{return null}
}
function setNight(on){
 document.body.classList.toggle('night',on)
 iconButton(themeBtn,on?'sun':'moon',on?'Switch to day':'Switch to night',on?'Day':'Night',on)
}
setNight((preference('theme')||'day')==='night')
themeBtn.onclick=()=>{let on=!document.body.classList.contains('night');setNight(on);preference('theme',on?'night':'day')}
let sound,master,musicTimer,beat,nextNote,playing=false
function musicUI(){iconButton(musicBtn,playing?'pause':'music',playing?'Pause music':'Play music',playing?'Pause':'Music',playing)}
musicUI()
// Original slow arpeggios with a second, higher melody.
const chords=[[50,57,61,66],[47,54,57,62],[43,50,54,59],[45,52,57,61],[42,49,52,57],[43,50,54,59],[45,52,55,62],[45,52,55,61]]
const melody=[[69,73,76],[74,73,69],[71,69,66],[64,66,69],[73,71,69],[67,66,62],[64,69,74],[73,69,64]]
function soundNote(pitch,t,volume,length){
 let voice=sound.createOscillator(),env=sound.createGain()
 voice.frequency.value=440*2**((pitch-69)/12)
 voice.type='sine';env.gain.setValueAtTime(.00001,t)
 env.gain.linearRampToValueAtTime(volume,t+.045);env.gain.exponentialRampToValueAtTime(.00001,t+length)
 voice.connect(env).connect(master);voice.start(t);voice.stop(t+length+.05)
}
function scheduleMusic(){
 if(nextNote<sound.currentTime-.6)nextNote=sound.currentTime+.05;while(playing&&nextNote<sound.currentTime+.55){
 let bar=Math.floor(beat/8)%8,i=beat%8
 if(nextNote>=sound.currentTime-.02){
 soundNote(chords[bar][[0,1,2,3,2,1,3,2][i]],nextNote,i===0?.11:.06,2.6)
 let m=[0,3,6].indexOf(i);if(m>=0)soundNote(melody[bar][m],nextNote,.057,2.8)
 }
 nextNote+=.43;beat=(beat+1)%64
 }
}
musicBtn.onclick=async()=>{
 if(playing){
 playing=false;clearInterval(musicTimer);master.gain.setTargetAtTime(0,sound.currentTime,.045)
 const old=master;setTimeout(()=>old.disconnect(),420);musicUI();return
 }
 try{
 sound??=new (window.AudioContext||window.webkitAudioContext)()
 await sound.resume()
 if(playing)return
 master=sound.createGain();master.gain.value=.58;master.connect(sound.destination)
 playing=true;beat??=0;nextNote=sound.currentTime+.05;scheduleMusic();musicTimer=setInterval(scheduleMusic,150);musicUI()
 }catch{musicBtn.title='Audio unavailable';musicBtn.textContent='Audio unavailable'}
}
window.addEventListener('pagehide',()=>{if(playing)musicBtn.click()})


const petalChars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_'
function bouquetCode([flowers,tint,paper,form,message,positions,fold,air,greens]){
 // Flag 32 stores a 15-bit presence mask, then three signed hundredths per moved flower.
 const digits=(n,size)=>Array.from({length:size},(_,i)=>petalChars[(n>>(6*i))&63]).join('')
 let mask=0,coords=''
 positions.forEach((point,i)=>{
  if(!point)return
  mask|=1<<i
  const packed=point.reduce((n,x)=>n*1024+Math.round(x*100)+512,0)
  coords+=digits(packed,5)
 })
 const settings=((((tint*5+paper)*3+form)*3+fold)*3+air)*3+greens
 const header=petalChars[settings>>6]+petalChars[settings&63]+petalChars[flowers.length+(mask?32:0)]
 const petals=flowers.map(v=>petalChars[Math.floor(v/10)*6+v%10]).join('')
 const layout=mask?digits(mask,3)+coords:''
 const data=btoa(String.fromCharCode(...new TextEncoder().encode(message))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
 return 'bouquet/'+header+petals+layout+data
}
function readBouquet(hash){
 if(!hash.startsWith('bouquet/'))return JSON.parse(decodeURIComponent(hash))
 const code=hash.slice(8)
 if(code.length>8192||!/^[a-zA-Z0-9_-]{4,}$/.test(code))return
 const value=i=>petalChars.indexOf(code[i])
 let settings=value(0)*64+value(1)
 const flags=value(2),count=flags&15
 if(!count||flags>47||code.length<3+count||settings>=2430)return
 const take=n=>{const v=settings%n;settings=Math.floor(settings/n);return v}
 const greens=take(3),air=take(3),fold=take(3),form=take(3),paper=take(5)
 const flowers=[]
 for(let i=0;i<count;i++){
  const v=value(i+3)
  if(v>=60)return
  flowers.push(Math.floor(v/6)*10+v%6)
 }
 let offset=3+count
 const spots=flowers.map(()=>null)
 if(flags&32){
  const number=size=>{
   let n=0
   for(let i=0;i<size;i++)n+=value(offset++)*2**(6*i)
   return n
  }
  const mask=number(3)
  if(mask<=0||mask>=2**count)return
  for(let i=0;i<count;i++)if(mask&(1<<i)){
   const n=number(5)
   if(offset>code.length)return
   spots[i]=[20,10,0].map(shift=>(((n>>shift)&1023)-512)/100)
  }
 }
 const raw=atob(code.slice(offset).replaceAll('-','+').replaceAll('_','/'))
 const extra=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0)))
 const [message,positions]=flags&16?JSON.parse(extra):[extra,spots]
 return [flowers,settings,paper,form,message,positions,fold,air,greens]
}
function pack(){return [stems.slice(),color,wrap,shape,note.value,spots,foldStyle,breath,eucalyptus]}
send.onclick=()=>{
 urlBox.value=location.origin+'/gift.html?bouquet='+bouquetCode(pack()).slice('bouquet/'.length);copy.textContent='Copy link';shareBox.showModal()
}
preview.onclick=()=>{shareBox.close();location.hash=giftData(new URL(urlBox.value))}
let sealFrame=0,sealStart=0,sealLift=null,sealRest=false
function resetSeal(){
 cancelAnimationFrame(sealFrame)
 sealFrame=0;sealRest=false;sealLift=null
 beeButton.classList.remove('onSeal')
 beeButton.title='Visit a random flower'
 beeButton.setAttribute('aria-label',beeButton.title)
}
function greetGift(){
 beeButton.classList.add('onSeal')
 beeButton.title='Open envelope'
 beeButton.setAttribute('aria-label',beeButton.title)
 sealStart=performance.now()
 sealFrame=requestAnimationFrame(perch)
}
function perch(now){
 if(veil.hidden)return
 const seal=envelope.querySelector('.wax').getBoundingClientRect()
 const home=beeButton.parentElement.getBoundingClientRect()
 const ox=home.left+beeButton.offsetLeft+beeButton.offsetWidth/2
 const oy=home.top+beeButton.offsetTop+beeButton.offsetHeight/2
 const t=reduced?1:Math.min(1,Math.max(0,(now-sealStart)/2050)),q=t*t*(3-2*t)
 const size=Math.min(1.72,seal.width/39)
 const u=sealLift?Math.min(1,Math.max(0,(now-sealLift.time)/2220)):0
 const x=sealLift?sealLift.x-65*u:ox+(seal.left+seal.width*.55-ox)*q+36*sin(PI*t)
 const y=sealLift?sealLift.y-80*sin(u*1.8):oy+(seal.top-7*size-oy)*q-48*sin(PI*t)**2
 const scale=sealLift?sealLift.scale*(1-.24*u):.76+(size-.76)*q
 const flying=t<1||!!sealLift
 beeButton.style.transform='translate('+(x-ox)+'px,'+(y-oy)+'px) rotate('+(-6+12*sin(t*2*PI))+'deg) scale('+(-scale)+','+scale+')'
 beeButton.classList.toggle('flying',flying)
 buzz(flying)
 if(flying&&!reduced)sparkle(now)
 sealRest=!flying
 if(flying)sealFrame=requestAnimationFrame(perch)
}
function alignSeal(){if(sealRest&&!veil.hidden)perch(performance.now())}
window.addEventListener('resize',alignSeal)
window.addEventListener('scroll',alignSeal,true)
let timer
const insertCard=envelope.querySelector('.insert')
let transferTimer
function clearLetter(){
 clearTimeout(transferTimer)
 insertCard.style.visibility=''
 for(const el of [gift,letter,...gift.children])el.getAnimations().forEach(a=>a.cancel())
}
function moveLetter(){
 const start=insertCard.getBoundingClientRect()
 const end=gift.getBoundingClientRect()
 const x=start.left+start.width/2-end.left-end.width/2
 const y=start.top+start.height/2-end.top-end.height/2
 const sx=start.width/end.width,sy=start.height/end.height
 insertCard.style.visibility='hidden'
 gift.animate([
 {transform:'translate('+x+'px,'+y+'px) scale('+sx+','+sy+')',borderRadius:'5px',backgroundColor:'#fff8ec',outline:'1px solid #ddb38d',outlineOffset:'-7px',opacity:1},
 {transform:'rotate(-2deg)',opacity:1,borderRadius:'32px',backgroundColor:getComputedStyle(gift).backgroundColor,outline:'1px solid transparent',outlineOffset:'-7px'}
 ],{duration:940,easing:'cubic-bezier(.32,0,.16,1)',fill:'forwards'})
 const label=document.createElement('b')
 label.className='forYou';label.textContent=insertCard.textContent;label.setAttribute('aria-hidden','true')
 gift.append(label)
 label.animate([{opacity:1,transform:'scale('+1/sx+','+1/sy+')'},{opacity:0,transform:'translateY(12px)'}],{duration:520,fill:'forwards'}).onfinish=()=>label.remove()
 gift.querySelector('h1').animate([{opacity:0,transform:'translateY(-6px)'},{opacity:1,transform:'none'}],{delay:385,duration:470,fill:'both'})
}
let writing=0,heartRest=false
function perchHeart(){
 if(!heartRest)return
 const r=letter.lastElementChild.getBoundingClientRect()
 positionWriter(r.left+r.width/2,r.top+r.height/2-19,-5,.84)
}
function positionWriter(x,y,tilt,size){
 const origin=beeButton.parentElement.getBoundingClientRect()
 const dx=x-origin.left-beeButton.offsetLeft-beeButton.offsetWidth/2
 const dy=y-origin.top-beeButton.offsetTop-beeButton.offsetHeight/2
 beeButton.style.transform='translate('+dx+'px,'+dy+'px) rotate('+tilt+'deg) scale('+size+')'
}
function writeLetter(departure){
 // Measure the actual cursive runs without breaking the connected characters.
 const range=document.createRange(),lines=[]
 gift.style.transform='none'
 range.selectNodeContents(letter)
 const box=letter.getBoundingClientRect()
 const height=parseFloat(getComputedStyle(letter).lineHeight)
 for(const r of range.getClientRects()){
 if(!r.width)continue
 const top=Math.max(0,Math.round((r.top+r.height/2-box.top-height/2)/height)*height)
 const last=lines.at(-1)
 if(last&&last.top===top)last.right=Math.max(last.right,r.right-box.left)
 else lines.push({top,left:r.left-box.left,right:r.right-box.left})
 }
 gift.style.transform=''
 const start=performance.now(),angle=-2*PI/180
 const total=lines.reduce((sum,l)=>sum+l.right-l.left,0)
 let elapsed=610
 for(const l of lines){
 l.start=elapsed
 l.duration=(l.right-l.left)*Math.max(3,Math.min(12,7800/total))
 elapsed+=l.duration+310
 }
 const end=elapsed-310
 const button=gift.querySelector('button')
 button.animate([{opacity:0},{opacity:1}],{delay:end,duration:400,fill:'backwards'})
 const ease=t=>t*t*(3-2*t)
 beeButton.classList.add('flying')
 buzz(true)
 function tick(now){
 const age=now-start,rect=letter.getBoundingClientRect()
 let x=departure.left+departure.width/2,y=departure.top+departure.height/2
 let tilt=6,size=1.18
 for(const l of lines){
 const lineY=l.top,dist=l.right-l.left
 const p=Math.max(0,Math.min(1,(age-l.start)/l.duration))
 const edge=l.left+dist*p
 const dx=edge-box.width/2,dy=lineY+height*.5-box.height/2
 const tx=rect.left+rect.width/2+dx*cos(angle)-dy*sin(angle)+5
 const ty=rect.top+rect.height/2+dx*sin(angle)+dy*cos(angle)-22
 const t=ease(Math.max(0,Math.min(1,1+(age-l.start)/(l===lines[0]?610:310))))
 x+=(tx-x)*t;y+=(ty-y)*t-28*sin(PI*t)
 size=.89+.29*(1-t)
 const lower=l===lines.at(-1)?box.height+12:lineY+height
 letter.style.clipPath='polygon(-10px -10px,110% -10px,110% '+lineY+'px,'+(edge+2)+'px '+lineY+'px,'+(edge-2)+'px '+lower+'px,-10px '+lower+'px)'
 if(p<1)break
 }
 if(age>=end){
 letter.style.clipPath=''
 const r=letter.lastElementChild.getBoundingClientRect()
 const t=ease(Math.min(1,(age-end)/460))
 x+=(r.left+r.width/2-x)*t;y+=(r.top+r.height/2-19-y)*t-9*sin(PI*t)
 tilt-=11*t;size-=.05*t
 if(t===1){
 writing=0;heartRest=true
 beeButton.classList.remove('flying');buzz(false);perchHeart();scheduleVisit();return
 }
 }
 positionWriter(x,y+1.6*sin(age*.019),tilt,size)
 sparkle(now)
 writing=requestAnimationFrame(tick)
 }
 writing=requestAnimationFrame(tick)
}
window.addEventListener('resize',perchHeart)
window.addEventListener('scroll',perchHeart,true)
function giftData(url){
 const code=url.searchParams.get('bouquet')
 return url.hash.slice(1)||(code?'bouquet/'+code:'')
}
const incompleteGift=document.getElementById('incompleteGift')
incompleteGift.oncancel=()=>location.replace('/')
function returnToBuilder(){
 if(location.pathname==='/gift.html'||location.search){
  history.replaceState(null,'','/')
  route()
 }else location.hash=''
}
function route(){
 if(incompleteGift.open)incompleteGift.close()
 clearLetter()
 gift.querySelector('.forYou')?.remove()
 resetSeal();stopTrip()
 if(drag)finishDrag({pointerId:drag.id},true)
 cancelAnimationFrame(spin);clearTimeout(timer);cancelAnimationFrame(anim);document.querySelectorAll('.flake').forEach(el=>el.remove())
 document.body.classList.remove('unwrapping');veil.classList.remove('opened');envelope.disabled=false;veil.hidden=true;angle=0;oldGift=false
 let payload
 try{payload=readBouquet(giftData(new URL(location.href)))}catch{}
 let range=(v,n)=>Number.isInteger(v)&&v>=0&&v<n
 if(Array.isArray(payload)&&range(payload[1],6)){
 let [a,b,c,d,e]=payload
 oldGift=range(a,3)&&typeof c==='string'
 if(oldGift||(Array.isArray(a)&&a.length&&a.length<=15&&a.every(v=>range(v,96)&&v%10<6)&&range(c,5)&&range(d,3)&&typeof e==='string')){
 draft??=state()
 if(oldGift){mix=a;color=b}else{stems=a;spots=a.map((_,i)=>{let p=payload[5]?.[i];return Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<4)?bound(new T.Vector3(...p)):null});ids=a.map(()=>++nextId);color=b;wrap=c;shape=d;foldStyle=range(payload[6],3)?payload[6]:0;breath=range(payload[7],3)?payload[7]:+(a.length>=4);eucalyptus=range(payload[8],3)?payload[8]:+(a.length>=4)}
 const message=(oldGift?c:e).slice(0,240).trimEnd()||'Thinking of you'
 const heart=document.createElement('span')
 heart.textContent=message.match(/(?:[♡♥❤💕💗💖💛💜💙💚🩷🧡💘💓💞🤍🖤]️?)$/u)?.[0]||'♡'
 const text=message.endsWith(heart.textContent)?message.slice(0,-heart.textContent.length).trimEnd():message
 letter.textContent=text+(text?' ':'')
 letter.append(heart)
 editor.hidden=gift.hidden=true;veil.hidden=false;scrollTo(0,0);greetGift();return
 }
 }
 if(location.pathname==='/gift.html'||location.hash.startsWith('#bouquet/')||new URLSearchParams(location.search).has('bouquet')){
  editor.hidden=gift.hidden=true
  incompleteGift.showModal()
  return
 }
 if(draft){[stems,color,wrap,shape,ids,spots,foldStyle,breath,eucalyptus]=draft;draft=null;note.oninput()}
 editor.hidden=false;gift.hidden=true;tabPage(0);resetScene();resize();refresh(-3);scrollTo(0,0)
}
envelope.onclick=()=>{
 if(!reduced){
 const r=beeButton.getBoundingClientRect()
 sealLift={time:performance.now(),x:r.left+r.width/2,y:r.top+r.height/2,scale:r.width/38}
 cancelAnimationFrame(sealFrame);sealFrame=requestAnimationFrame(perch)
 }
 envelope.disabled=true
 gift.hidden=false
 document.body.classList.add('unwrapping')
 resize()
 resetScene()
 if(oldGift){legacy();render()}else build(-3)
 if(!reduced){
 transferTimer=setTimeout(()=>{letter.style.clipPath='inset(0 100% 0 0)';moveLetter()},1240)
 }
 veil.classList.add('opened')
 timer=setTimeout(()=>{
 const departure=beeButton.getBoundingClientRect()
 resetSeal();stopTrip();veil.hidden=true
 document.body.classList.remove('unwrapping')
 gift.getAnimations().forEach(a=>a.cancel())
 if(!reduced)writeLetter(departure)
 if(!reduced)for(let i=0;i<20;i++){
 let petal=document.createElement('div');petal.className='flake';petal.style.left=Math.random()*98+'vw';petal.style.animationDelay=Math.random()*1.9+'s';petal.style.background=['#ffadca','#e2b6ff','#ffd1ba'][i%3]
 petal.onanimationend=()=>petal.remove();document.body.append(petal)
 }
 },reduced?0:2220)
}
const beeButton=document.getElementById('honeybee')
let trip=0,lastVisit=null,swayFrame=0,swaying=null,lastGlint=0
function sparkle(now){
 if(reduced||now-lastGlint<72)return
 lastGlint=now
 const r=beeButton.getBoundingClientRect(),star=document.createElement('span')
 star.className='bee-glint'
 star.setAttribute('aria-hidden','true')
 const size=writing?4+Math.random()*4:5+Math.random()*6
 star.style.cssText='left:'+(r.left+r.width/2-(writing?13:4)+Math.random()*10-5)+'px;top:'+(r.top+r.height/2+(writing?8:0)+Math.random()*9-4)+'px;width:'+size+'px;height:'+size+'px'
 star.onanimationend=star.onanimationcancel=()=>star.remove()
 document.body.append(star)
}
function stillBloom(){
 cancelAnimationFrame(swayFrame)
 if(!swaying)return
 swaying.rotation.z=0
 swaying.position.set(0,0,0)
 swaying=null
 render()
}
function sway(flower){
 if(reduced)return
 stillBloom()
 const holder=swaying=flower.holder,start=performance.now()
 function swing(now){
 const t=(now-start)/1000
 if(t>=1.22||!holder.parent){stillBloom();return}
 const tilt=.078*Math.exp(-2.85*t)*sin(10.3*t)
 holder.rotation.z=tilt
 // Keep the stem tied at the ribbon.
 holder.position.set(pivot.y*sin(tilt),pivot.y*(1-cos(tilt)),0)
 render()
 swayFrame=requestAnimationFrame(swing)
 }
 swayFrame=requestAnimationFrame(swing)
}
const buzzToggle=document.getElementById('buzzBtn')
let buzzEnabled=preference('buzz')!=='off',voice=null,idleTimer,autoVisit=false
function updateBuzz(){
 const label=buzzEnabled?'Mute bee buzzing':'Enable bee buzzing'
 buzzToggle.title=label
 buzzToggle.setAttribute('aria-label',label)
 buzzToggle.setAttribute('aria-pressed',buzzEnabled)
 document.getElementById('waves').setAttribute('d',buzzEnabled?'M16 9q3 3 0 6M19 6q6 6 0 12':'M16 9l6 6m0-6-6 6')
}
function buzz(flying){
 const play=flying&&buzzEnabled&&!document.hidden&&sound?.state==='running'
 if(!play){
 if(!voice)return
 const {gain,nodes}=voice,now=sound.currentTime
 voice=null
 gain.gain.setTargetAtTime(0,now,.023)
 nodes.forEach(node=>node.stop(now+.15))
 return
 }
 if(voice)return
 const now=sound.currentTime,gain=sound.createGain(),wing=sound.createOscillator()
 const flutter=sound.createOscillator(),depth=sound.createGain()
 wing.type='triangle';wing.frequency.value=201
 flutter.frequency.value=12;depth.gain.value=6
 flutter.connect(depth);depth.connect(wing.frequency)
 gain.gain.value=0;gain.gain.setTargetAtTime(.022,now,.045)
 wing.connect(gain);gain.connect(sound.destination)
 voice={gain,nodes:[wing,flutter]}
 wing.onended=()=>{gain.disconnect();depth.disconnect()}
 wing.start();flutter.start()
}
async function unlockBuzz(){
 if(!buzzEnabled)return
 try{
 sound??=new (window.AudioContext||window.webkitAudioContext)()
 if(sound.state!=='running')await sound.resume()
 buzz(beeButton.classList.contains('flying'))
 }catch{buzzToggle.title='Bee audio unavailable'}
}
buzzToggle.onclick=()=>{
 buzzEnabled=!buzzEnabled
 preference('buzz',buzzEnabled?'on':'off')
 updateBuzz()
 if(buzzEnabled)unlockBuzz()
 else buzz(false)
}
updateBuzz()
function scheduleVisit(){
 clearTimeout(idleTimer)
 if(reduced||document.hidden)return
 idleTimer=setTimeout(()=>{
 if(!writing&&!trip&&!drag&&active.length&&veil.hidden&&!oldGift&&!document.querySelector('dialog[open],textarea:focus,input:focus')&&!beeButton.classList.contains('flying')){
 randomVisit()
 autoVisit=true
 }
 scheduleVisit()
 },25000+Math.random()*20000)
}
function activity(e){
 if(autoVisit&&e.type!=='pointermove'&&!beeButton.contains(e.target))stopTrip()
 scheduleVisit()
 if((e.type==='pointerdown'||e.type==='keydown'||e.type==='pointerup')&&!buzzToggle.contains(e.target)&&sound?.state!=='running')unlockBuzz()
}
for(const type of ['pointermove','pointerdown','pointerup','keydown','wheel','scroll'])document.addEventListener(type,activity,{passive:true,capture:true})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){if(veil.hidden)stopTrip();else buzz(false)}else alignSeal()
 scheduleVisit()
})
scheduleVisit()
function stopTrip(){
 cancelAnimationFrame(writing);writing=0;heartRest=false;letter.style.clipPath=''
 autoVisit=false
 buzz(false)
 stillBloom()
 cancelAnimationFrame(trip)
 trip=0
 beeButton.getAnimations().forEach(anim=>anim.cancel())
 beeButton.style.transform=''
 beeButton.classList.remove('flying')
}
function visitBloom(id,departure){
 const perched=heartRest||trip&&!beeButton.classList.contains('flying')
 const previous=departure||(perched?beeButton.getBoundingClientRect():null)
 lastVisit=id
 stopTrip()
 const start=performance.now(),pos=new T.Vector3()
 const duration=reduced?1:1450
 let back=0,fromX=0,fromY=0,landed=false
 const brand=beeButton.parentElement
 const ox=beeButton.offsetLeft+beeButton.offsetWidth/2
 const oy=beeButton.offsetTop+beeButton.offsetHeight/2
 const origin=brand.getBoundingClientRect()
 const startX=previous?previous.left+previous.width/2-origin.left-ox:0
 const startY=previous?previous.top+previous.height/2-origin.top-oy:0
 function frame(now){
 const flower=active.find(s=>s.id===id)
 if(!flower||!veil.hidden){stopTrip();return}
 const age=now-start
 if(!landed&&age>=duration){landed=true;sway(flower)}
 if(!back&&age>=duration+3000)back=now
 const t=Math.min(1,(back?now-back:age)/duration)
 const q=t*t*(3-2*t),arc=sin(PI*t)
 const box=canvas.getBoundingClientRect(),home=brand.getBoundingClientRect()
 if(!back){
 // Project the floret into the same viewport as the logo, even during rotation.
 const k=Math.floor(flower.code/10)
 pos.set(0,[.28,.47,.05,.09,.1,.26,.31,.48,.12,.39][k],0)
 flower.head.localToWorld(pos).project(camera)
 fromX=box.left+(1+pos.x)*box.width/2-home.left-ox
 fromY=box.top+(1-pos.y)*box.height/2-home.top-oy-10
 }
 const f=back?1-q:q
 const x=(back?0:startX*(1-f))+fromX*f+(back?38:-16)*arc
 const y=(back?0:startY*(1-f))+fromY*f-Math.min(65,Math.max(0,fromY*.35))*arc*arc+8*arc*sin(4*PI*t)
 const size=.76+.18*f+.27*arc+(departure&&!back?.5*(1-f):0)
 const tilt=back?-4+16*arc:7+15*arc*cos(PI*t)
 beeButton.style.transform='translate('+x+'px,'+y+'px) rotate('+tilt+'deg) scale('+(back||(departure&&fromX<startX)?-size:size)+','+size+')'
 beeButton.classList.toggle('flying',t<1)
 buzz(t<1)
 if(t<1&&arc>.15)sparkle(now)
 if(back&&t===1){stopTrip();return}
 trip=requestAnimationFrame(frame)
 }

 trip=requestAnimationFrame(frame)
}
function randomVisit(){
 if(active.length&&veil.hidden&&!oldGift){
 const choices=active.length===1?active:active.filter(s=>s.id!==lastVisit)
 visitBloom(choices[Math.floor(Math.random()*choices.length)].id)
 }
 else if(veil.hidden)beeFlight()
}
beeButton.onclick=()=>veil.hidden?randomVisit():envelope.click()
makeHoneybee()
function makeHoneybee(){
 // Bake the wing cycle with the existing Three.js context so no second GPU loop runs.
 const world=new T.Scene(),cam=new T.OrthographicCamera(-3.15,3.15,2.8,-2.8,.1,30)
 cam.position.z=10
 const body=new T.Group();world.add(body);body.rotation.y=-.32
 const key=new T.DirectionalLight(0xfff5e4,2.1);key.position.set(-3,6,5)
 world.add(key,new T.HemisphereLight(0xfffaff,0xffceaa,1.55))
 const dark=0x342033,gold=0xffb522,geo=new T.SphereGeometry(1,32,22)
 function orb(color,x,y,z,w,h,d,opacity=1){
 const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color,roughness:.34,transparent:opacity<1,opacity}))
 obj.position.set(x,y,z);obj.scale.set(w,h,d);body.add(obj);return obj
 }
 orb(gold,-.48,-.43,0,1.89,1.32,1.29)
 for(const x of [-1.56,-.44,.57]){
 const r=Math.sqrt(1-((x+.48)/1.89)**2)
 orb(dark,x,-.43,0,.45,1.37*r,1.35*r)
 }
 orb(dark,-2.34,-.52,0,.37,.17,.16)
 orb(0xffc336,1.15,-.4,.23,1.27,1.24,1.25)
 for(const s of [-1,1]){
 const x=1.47+s*.53
 orb(0x25192b,x,-.27,1.35,.24,.32,.2)
 orb(0xffffff,x-.065,-.16,1.53,.077,.086,.05)
 orb(0xff8062,x,-.71,1.32,.20,.11,.075)
 orb(dark,1.18+s*.57,.93,.25,.075,.57,.075).rotation.z=-s*.46
 orb(dark,1.18+s*.8,1.42,.25,.17,.17,.17)
 orb(dark,-.12+s*.74,-1.72,.53,.14,.38,.14).rotation.z=s*.26
 }
 for(let i=-4;i<=4;i++)orb(dark,1.46+i*.051,-.77+.006*i*i,1.39,.045,.05,.05)
 const wings=[-1,1].map(s=>orb(0xc5edff,-.59+s*.51,1.34,s*.37,.62,1.28,.24,.87))
 const target=new T.WebGLRenderTarget(144,128)
 target.texture.colorSpace=T.SRGBColorSpace
 const surface=document.createElement('canvas');surface.width=144;surface.height=128
 const ctx=surface.getContext('2d'),frames=[],pixels=new Uint8Array(144*128*4)
 const old=renderer.getRenderTarget()
 for(let j=0;j<10;j++){
 const t=(1-cos(j*PI/5))/2
 wings.forEach((w,i)=>{w.rotation.z=(i?-1:1)*(.48+t*.77);w.position.y=1.31-.64*t;w.position.x=-.78+(i?1:-1)*(.62+.45*t)})
 renderer.setRenderTarget(target);renderer.render(world,cam)
 renderer.readRenderTargetPixels(target,0,0,144,128,pixels)
 const frame=ctx.createImageData(144,128)
 for(let y=0;y<128;y++)frame.data.set(pixels.subarray(y*576,(y+1)*576),(127-y)*576)
 frames.push(frame)
 }
 renderer.setRenderTarget(old);target.dispose();geo.dispose();body.children.forEach(o=>o.material.dispose())
 beeButton.replaceChildren(surface)
 let tick=0
 function flutter(){
 clearInterval(tick);let i=0
 ctx.putImageData(frames[0],0,0)
 if(!reduced&&beeButton.classList.contains('flying'))tick=setInterval(()=>ctx.putImageData(frames[++i%10],0,0),20)
 }
 new MutationObserver(flutter).observe(beeButton,{attributes:true,attributeFilter:['class']})
 flutter()
}
new ResizeObserver(()=>resize()).observe(canvas);window.onresize=resize;window.onhashchange=route;route();hydrate()






function beeFlight(){
 const bee=document.getElementById('honeybee')
 if(reduced||trip||!veil.hidden||bee.classList.contains('flying'))return
 const logo=bee.getBoundingClientRect()
 const box=canvas.getBoundingClientRect()
 const cx=box.left+box.width*.5-logo.left-logo.width*.5
 const cy=box.top+box.height*.39-logo.top-logo.height*.5
 const rx=Math.min(box.width*.41,box.height*.41),ry=box.height*.275
 const frames=[]
 function point(x,y,angle,size,face){
 frames.push({transform:'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+size*face+','+size+')'})
 }
 // Approach from the right, loop around the flowers, then ease down onto the logo.
 for(let j=0;j<=120;j++){
 const t=j/120,u=t*Math.PI*2
 const flip=Math.cos(u)>0?-1:1
 point(cx-rx*sin(u),cy-ry*cos(u)+9*sin(u*5),-12*cos(u*2),1.26-.16*cos(u),flip)
 }
 for(let j=1;j<=66;j++){
 const t=j/66,v=1-t,q=v*v*(1+2*t)
 point(cx*q, (cy-ry)*q+Math.min(32,cy*.14)*sin(2*PI*t)*v*v,-12+8*t,.76+.34*q,-1)
 }
 bee.classList.add('flying')
 buzz(true)
 const flight=bee.animate(frames,{duration:6900,easing:'linear'})
 function trail(now){
 if(flight.playState!=='running')return
 sparkle(now)
 requestAnimationFrame(trail)
 }
 requestAnimationFrame(trail)
 const reroute=()=>{
 if(Math.abs(box.width-canvas.getBoundingClientRect().width)<20)return
 flight.cancel()
 finish()
 requestAnimationFrame(beeFlight)
 }
 function finish(){
 window.removeEventListener('resize',reroute)
 bee.classList.remove('flying')
 buzz(false)
 }
 window.addEventListener('resize',reroute)
 flight.onfinish=finish
 flight.oncancel=()=>window.removeEventListener("resize",reroute)
}
if(veil.hidden)document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(beeFlight)))
