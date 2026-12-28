'use strict'
const $=s=>document.querySelector(s), canvas=$('canvas'), c=canvas.getContext('2d',{alpha:false})
const ink='#153753',pink='#fc4263',gold='#ffc532',jade='#008f93',milk='#fff9e7',colors=['#f84857','#00ac79','#3187f3'],white='#fff'
const clamp=(x,l=0,h=1)=>Math.max(l,Math.min(h,x)), rand=n=>Math.floor(Math.random()*n), choose=a=>a[rand(a.length)], pad=n=>String(n).padStart(2,'0')
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
const icons={
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6 M16 15l6-6',
 help:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0M9 9q.5-3.5 4-2.5c3 .7 2.2 3.8.4 4.6Q12 12 12 13.4M12 17h.01',
 pause:'M8 5v14M16 5v14', play:'M6 3l14 9L6 21Z',map:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cup:'M6 3h12q0 13-6 13T6 3ZM6 5H2q0 8 6 7M18 5h4q0 8-6 7M12 16v4m-5 1h10',
 next:'M5 12h14m-6-6 6 6-6 6',retry:'M4 11a8 8 0 1 1 2 6M4 4v7h7',home:'M3 10l9-7 9 7v11h-7v-7h-4v7H3z'
}
function icon(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'" '+(k==='play'?'fill="currentColor"':k==='pause'?'stroke-width="5"':'')+'/></svg>'}
const data=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)
const props={
 dino:`<path fill="#ff7b89" d="M27 63 9 51l18-6-9-17 18 3 1-20 16 12 11-17 9 18"/><path fill="#49c8ad" d="M6 73Q20 81 26 65L25 47Q25 20 54 18Q72 16 82 38Q98 38 95 57Q95 72 61 68L69 79Q81 90 65 91H31Q9 90 6 73Z"/><path fill="#ffeecc" d="M47 91Q42 69 60 67L68 80L69 90Z" stroke="none"/><path d="M54 57Q73 64 91 56" fill="none"/><path fill="white" d="M63 60l3 6 5-5 4 5 3-6"/><circle fill="white" cx="53" cy="39" r="9"/><circle cx="54" cy="39" r="3"/><path d="M84 47h1M38 78l-2 12"/><path stroke="#ffa8a4" stroke-width="6" d="M39 52h7"/>`,
 heart:`<path fill="#ff5686" d="M50 91C21 69-5 48 9 23Q24 0 50 25Q80 0 93 26C105 50 75 76 50 91Z"/><path stroke="#ffb9ca" fill="none" stroke-width="7" d="M20 37q1-12 12-11"/><path stroke="none" fill="white" d="M73 31l3 10 9 3-9 3-3 11-3-11-9-3 9-3Z"/>`,
 mic:`<path fill="#35476c" d="M25 85 51 35 70 50 36 94Z"/><circle cx="65" cy="32" r="25" fill="#a9dcec"/><path d="m44 19 42 27M51 12l39 25M41 29l36 24M55 51 79 14M46 42 68 8M65 56 87 25" stroke-width="2" stroke="#50849e"/><path stroke="#fff" stroke-width="6" d="M45 19l41 27"/><path stroke="#ff5771" stroke-width="7" d="M38 58l19 12"/>`,
 flower:`<g fill="#ff9db6">${[0,72,144,216,288].map(a=>'<ellipse cx="50" cy="28" rx="18" ry="24" transform="rotate('+a+' 50 50)"/>').join('')}</g><circle cx="50" cy="50" r="20" fill="#ffcc31"/><path d="M43 47v2M57 47v2M47 56q3 4 6 0" fill="none"/>`,
 train:`<path fill="#f3f5ee" d="M5 24Q29 19 54 23Q64 24 79 46Q95 65 95 72Q97 84 62 84H5Z"/><path fill="#2176c6" d="M5 22Q37 16 56 21Q70 28 80 48Q56 30 5 39Z"/><path fill="#284864" d="M48 30L65 31L80 49L53 44Z"/><path stroke="#da8f59" d="M6 56H52L90 66"/><path stroke="#3169ad" stroke-width="8" d="M8 72H86"/><path d="M15 48h4m9 0h4" stroke-width="6"/>`,
 photo:`<rect x="14" y="6" width="72" height="88" rx="6" fill="#fff"/><path d="M22 14H78V72H22Z" fill="#97ddea"/><path d="M27 71Q28 43 49 47Q67 42 73 71" fill="#fe7794"/><circle cx="50" cy="38" r="17" fill="#ffdfc3"/><path d="M31 39Q28 18 50 18T68 38L54 29Z" fill="#51353b"/>`,
 locker:`<rect x="12" y="5" width="76" height="90" rx="5" fill="#8fd9ce"/><path d="M50 6V95M22 18h18m-18 8h18m20-8h18m-18 8h18M40 46v12m20-12v12"/>`,
 egg:`<path fill="#fffaf3" d="M16 58Q16 30 38 12Q54-1 70 20Q99 62 74 83Q55 101 30 86Q16 76 16 58Z"/><circle cx="50" cy="57" r="21" fill="#ffbb22"/><path d="M41 52l3-4" stroke="white" stroke-width="6"/>`
}
const svgIcon=k=>data('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100"><g stroke="#233e59" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.5">'+props[k]+'</g></svg>')
const art={},loading=[]
function loadImg(k,url){
 const a=art[k]=new Image()
 loading.push(new Promise(resolve=>{a.onload=resolve;a.onerror=()=>{console.error('Failed artwork',k);resolve()}}))
 a.src=url
}
function loadArt(){
 for(const [name,src] of Object.entries(window.saladIngredients()))loadImg(name,src)
 for(const k of Object.keys(props)) loadImg(k,svgIcon(k))
 loadImg('crab','crab.svg')
 for(const n of ['tower','rail','training','wall','lockers','seats','booth','crab','meadow','auditorium'])loadImg('bg-'+n,'art/'+n+'.webp')
 for(const n of ['curtain','stamp'])loadImg(n,'art/'+n+'.svg')
 for(const n of ['classroom','gym','onair','field'])loadImg(n,'art/'+n+'.webp')
 for(const kind of ['stamp','host','airH','airR','runH','runR','bloomH','bloomR','eat','guide','conductor']){
   for(let j=0;j<(/^(bloom|air)/.test(kind)?3:2);j++)loadImg(kind+j,data(castSVG(kind,j)))
 }
 for(const name of ['birthdayH','birthdayR','tower','mc']){
  for(let j=0;j<2;j++)loadImg(name+j,data(specialSVG(name,j)))
 }
 for(const j of [0,25,50,75,100]){
   loadImg('peace'+j,data(crabSVG(j,false)))
   loadImg('rex'+j,data(crabSVG(j,true)))
 }
 return Promise.all(loading)
}
const tau=2*Math.PI, cos=Math.cos,sin=Math.sin
function scene(key,dx=0,dy=0,zoom=1){
 const im=art[key]
 if(!im?.naturalWidth){box(0,0,600,600,0,'#98e1ed');return}
 const size=Math.min(im.naturalWidth,im.naturalHeight)/zoom
 c.drawImage(im,(im.naturalWidth-size)/2+dx,(im.naturalHeight-size)/2+dy,size,size,0,0,600,600)
}
function at(x,y,a,fn,s=1,sy=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,sy);fn();c.restore()}
function box(x,y,w,h,r,col,border='',width=3){
 c.beginPath();c.roundRect(x,y,w,h,r)
 if(col){c.fillStyle=col;c.fill()}
 if(border){c.strokeStyle=border;c.lineWidth=width;c.stroke()}
}
function circle(x,y,r,col,stroke='',width=3){c.beginPath();c.arc(x,y,Math.max(.01,r),0,tau);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}}
function line(x,y,x2,y2,w,col){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function label(s,x,y,size,color=ink,w=560,outline='',font='Zen',lw=6,weight=900){
 s=L(String(s));c.textAlign='center';c.textBaseline='middle';c.font=weight+' '+size+'px '+font+', "Microsoft JhengHei", sans-serif'
 if(outline){c.strokeStyle=outline;c.lineWidth=lw;c.strokeText(s,x,y,w)}
 c.fillStyle=color;c.fillText(s,x,y,w)
}
function tag(s,x,y,w,bg=ink,color=white,size=23,h=43){
 box(x-w/2,y-h/2,w,h,h/2,bg)
 label(s,x,y+1,size,color,w-16)
}
function pop(s,x,y,size=46,color=pink,w=550,weight=900){
 label(s,x,y+4,size,ink,w,ink,'Pop',13,weight)
 label(s,x,y,size,color,w,white,'Pop',9,weight)
}
function sprite(key,x,y,w,h=w,a=0){
 const im=art[key];if(!im?.naturalWidth)return
 at(x,y,a,()=>c.drawImage(im,-w/2,-h/2,w,h))
}
// Stage coordinates are measured at the centre of the head, y=150 in the character sheet.
function actor(key,x,y,s=1,rot=0,flip=1){
 at(x,y,rot,()=>{if(art[key]?.naturalWidth)c.drawImage(art[key],-192,-190,384,620)},s*flip,s)
}
function star(x,y,r,color=gold,angle=0,n=4){
 at(x,y,angle,()=>{c.beginPath();for(let i=0;i<2*n;i++){let a=i*Math.PI/n,R=i%2?r*.38:r;c.lineTo(sin(a)*R,-cos(a)*R)}c.closePath();c.fillStyle=color;c.fill()})
}
function meter(x,y,w,p,col=jade){
 box(x,y,w,23,12,ink)
 box(x+4,y+4,Math.max((w-8)*clamp(p),1),15,7,col)
}
let reduced=false,sparks=[],trauma=0
function burst(x,y,n=18,type='star',col=null){
 if(reduced)n=Math.min(n,3)
 for(let j=0;j<n;j++){
  let a=Math.random()*tau,v=40+Math.random()*310
  sparks.push({x,y,vx:cos(a)*v,vy:sin(a)*v-105,life:0,t:.36+.6*Math.random(),r:5+rand(12),a,col:col||choose([...colors,white,gold,'#fba0cb']),type})
 }
 if(sparks.length>180)sparks.splice(0,sparks.length-180)
}
function punch(x,y,big=false){
 trauma=Math.max(trauma,big?10:3.5);burst(x,y,big?38:14);burst(x,y,big?20:8,'paper');burst(x,y,1,'ring',white)
}
function effects(dt){
 trauma=Math.max(0,trauma-46*dt)
 for(const f of sparks){
  f.life+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=550*dt
  const q=clamp(f.life/f.t),sz=f.r*(1-q*.65)
  c.globalAlpha=clamp(2-2*q)
  if(f.type==='paper')at(f.x,f.y,f.a+q*7,()=>box(-sz/2,-sz,sz,sz*1.8,1,f.col))
  else if(f.type==='ring'){circle(f.x-f.vx*f.life,f.y-f.vy*f.life+275*f.life*f.life,22+q*118,'transparent',f.col,6*(1-q)+.1)}
  else if(f.type==='star')star(f.x,f.y,sz,f.col,f.a+q*4,5)
  else if(f.type==='drop')circle(f.x,f.y,sz*.46,f.col)
  else sprite(f.type,f.x,f.y,sz*2.4,sz*2.4,q*4)
 }
 c.globalAlpha=1;sparks=sparks.filter(f=>f.life<f.t)
}
function memberImage(id){
 const key='m'+String(id).padStart(2,'0')
 if(!art[key]){
   const img=art[key]=new Image()
   const src='art/'+key+'.webp'
   img.src=window.tenArt?.[src]||src
 }
 return art[key]
}
function glitter(t,count=14,col='#fff6ac'){
 for(let j=0;j<count;j++)star(18+j*139%560,30+j*257%535,4+6*(.5+.5*sin(t*5+j*3)),col,.12*sin(t*2+j))
}
function speedLines(t,cx=300,cy=300){
 if(reduced||t<0||t>.47)return
 const w=1-t/.47
 c.save();c.globalAlpha=w*.85
 for(let j=0;j<45;j++){
  const angle=tau*j/45+.018*sin(j*9),r=335-(j%6+1)*26*w
  at(cx,cy,angle,()=>{
   c.beginPath();c.moveTo(r,0);c.lineTo(600,12);c.lineTo(600,-12);c.closePath()
   c.fillStyle=j%4===0?'#ffde51':white;c.fill()
  })
 }
 c.restore()
}
