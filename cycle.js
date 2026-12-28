// Bicycle alternative for かがやき GO！ Coordinates are in the 600 unit stage.
// Distance drives the road wheels. A freewheel allows both feet to rest on the
// pedals during coasting and braking. No independent animation clock is needed.
(() => {
'use strict'
const graphite='#193147', blue='#2163b0', cobalt='#183e79', copper='#b05940',
      ivory='#fff9ed', chrome='#dce6ea', shadow='#92797b', skin='#ffdbcc'
const motions=new WeakMap()
function phase(g,distance){
 let state=motions.get(g)
 if(!state||distance<state.distance){
   state={distance,angle:1.15+distance/88}
   motions.set(g,state)
 }
 if(g.control===0)state.angle+=(distance-state.distance)/88
 state.distance=distance
 return state.angle
}
function path(fill,d,stroke,w=1){
 const shape=new Path2D(d)
 if(fill){c.fillStyle=fill;c.fill(shape)}
 if(stroke){c.lineWidth=w;c.strokeStyle=stroke;c.stroke(shape)}
}
function r(x,y,a,b,col){
 c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fillStyle=col;c.fill()
}
function roll(x,angle){
 at(x,305,angle,()=>{
   // Spokes meet a rotating inner hub. Two copper reflectors and the tyre valve
   // let a small mobile screen show the difference between braking and coasting.
   for(let i=0;i<16;i++){
     const a=tau*i/16
     line(5*cos(a+.56),5*sin(a+.56),39*cos(a),39*sin(a),1.45,'#587592')
   }
   circle(0,0,41,'',graphite,8)
   circle(0,0,43,'','#4c6278',1.7)
   circle(0,0,38,'',ivory,2.6)
   circle(0,0,36.3,'','#3978bb',1.35)
   for(const side of [-1,1]){
     at(29*side,0,0,()=>box(-2.5,-5,5,10,1.8,'#ffc65d',copper,1))
   }
   line(0,-39,0,-31,2,graphite)
   circle(0,0,7,chrome,graphite,2.3)
   circle(0,0,3.2,'#6c87a6')
 })
}
function runningLights(brake,u,dist,glint){
 // The lamp housing is attached to the mudguard, not the rotating wheel.
 at(-92,264,-.72,()=>{
    box(-8,-4,16,9,3,graphite)
    box(-6,-3,12,5,2,brake?'#ff304b':'#c05542')
    if(brake){
      r(0,-2,12,8,'#ff5b5d4f')
      line(-3,-1,3,-1,2.5,'#fff3ca')
    }
 })
 if(brake&&u>0){
   for(const x of [-63,63]){
     for(let i=0;i<4;i++){
       const p=(dist/75+i*.25)%1
       r(x-9-p*39,348-p*(13+i*3),(.5+5*p)*u,(1+4*p)*u,'rgba(255,248,209,'+(.73*(1-p))+')')
     }
   }
 }
 if(glint){
   star(55,235,4+2*sin(dist/32),ivory)
   if(u>.5)star(14,286,3.7+2*sin(dist/41),ivory)
 }
}
function frame(t){
 const beam=(x,y,x2,y2,w,col)=>{
   line(x,y,x2,y2,w+2.5,graphite)
   line(x,y,x2,y2,w,col)
   line(x,y-1.7,x2,y2-1.7,1.5,'#ffffff85')
 }
 // Seat stays, chain stay, step-through down tube, fork and saddle.
 beam(-63,305,-26,257,4.7,blue)
 beam(-63,305,-8,299,5.1,blue)
 beam(-8,299,-29,244,7,chrome)
 beam(-8,299,-23,261,7,blue)
 beam(63,305,34,238,6.6,ivory)
 beam(44,260,35,234,7,blue)
 const tube='M-9 298C18 293 32 284 42 255'
 path(null,tube,graphite,14)
 path(null,tube,ivory,10)
 path(null,tube,copper,4.8)
 path(null,'M-10 294Q20 285 26 276','#6bb8d1',1.75)
 // Matching mudguards curve just outside the road wheels.
 for(const x of [-63,63]){
   const a=x<0?-2.95:-2.49,b=x<0?-.93:-.19
   c.beginPath();c.arc(x,305,48,a,b)
   c.strokeStyle=graphite;c.lineWidth=7;c.stroke()
   c.strokeStyle=ivory;c.lineWidth=4.4;c.stroke()
   c.strokeStyle=blue;c.lineWidth=1.8;c.stroke()
 }
 path('#233749','M-46 243Q-32 241 -9 248L-11 252L-43 254Q-53 251 -46 243Z',graphite,2)
 line(-45,245,-14,249,2.7,'#934a39')
 // Chain top and return strands; the teeth rotate about the bottom bracket.
 const chain='M-63 297L-8 284A15 15 0 1 1 -8 314L-63 313A8 8 0 1 1 -63 297'
 path(null,chain,'#38425b',3.4)
 path(null,chain,'#9aabba',1.25)
 circle(-63,305,6.5,chrome,graphite,2.3)
 circle(-63,305,2.3,blue)
 at(-8,299,t,()=>{
   circle(0,0,14.2,ivory,graphite,2.9)
   for(let i=0;i<6;i++)at(0,0,tau*i/6,()=>circle(8,0,2.8,'#69839b'))
   circle(0,0,6,blue,graphite,1.7)
 })
 // Copper and steel headlight and cable leading to the brake caliper.
 path(null,'M44 224Q76 209 52 283',graphite,1.8)
 line(36,236,49,236,4.5,graphite)
 circle(51,235,8,copper,graphite,1.6)
 r(55,235,4.5,6,'#ffdf79')
 r(56,234,2.5,3.4,'#ffffdd')
 beam(34,240,29,218,5,chrome)
 beam(29,218,44,213,5,graphite)
 line(30,218,45,217,3.1,'#94acbd')
 circle(30,211,5.6,gold,graphite,1.1)
 circle(28,209,1.7,white)
}
// Solve the knee from the two leg lengths, hip and ankle. The forward solution
// keeps both knees in front of the bottom bracket and prevents foot sliding.
function pedal(t,near,hipY){
 const px=-8+16*cos(t),py=299+16*sin(t)
 const hx=-25+(near?-1:3),hy=hipY,ax=px-3,ay=py-9
 const dx=ax-hx,dy=ay-hy,d=Math.hypot(dx,dy)
 const thigh=39,shin=37,along=(thigh*thigh-shin*shin+d*d)/(2*d)
 const rise=Math.sqrt(Math.max(0,thigh*thigh-along*along))
 const kx=hx+(dx*along+dy*rise)/d,ky=hy+(dy*along-dx*rise)/d
 const sock=near?'#263d64':'#182b4e',ankle=near?skin:'#ecb79e'
 line(-8,299,px,py,5,graphite)
 line(-8,299,px,py,2.3,chrome)
 box(px-10,py-1,20,5,2,graphite)
 line(px-5,py+1,px+5,py+1,1.6,'#f4a73e')
 line(hx,hy,kx,ky,14,shadow)
 line(hx,hy,kx,ky,11.5,ankle)
 line(kx,ky,ax,ay,11,shadow)
 line(kx,ky,ax,ay,9.7,ankle)
 const sx=kx+.19*(ax-kx),sy=ky+.19*(ay-ky)
 line(sx,sy,ax,ay,11,sock)
 line(sx+1,sy+2,ax+1,ay-2,2.3,'#ffffff25')
 at(ax,ay,0,()=>{
   path(near?ivory:chrome,'M-6 -3Q0 1 5 -4L12 0Q20 1 17 7L-7 7Z',graphite,1.6)
   line(-6,6,16,6,2.8,near?copper:'#7d4853')
   line(1,1,6,3,2.9,blue)
   line(6,-2,4,1,1.4,ivory)
 })
}
function sleeves(far,braking,lean,bob){
 const wrist=far?43:37,wy=far?212:217
 const elbow=far?16:6,ey=far?218:224
 const x=(far?1:-22)+lean,y=200+bob
 const cloth=far?'#efe1d5':'#fff9ee'
 const arm='M'+x+' '+y+'Q'+(elbow-9)+' '+ey+' '+elbow+' '+ey+'L'+wrist+' '+wy
 path(null,arm,'#957c74',15)
 path(null,arm,cloth,12.6)
 line(elbow,ey+3,wrist-7,wy+3,2.8,'#cebbae70')
 const a=Math.atan2(wy-ey,wrist-elbow)
 at(wrist,wy,a,()=>{
   path(blue,'M-15 -7L-4 -8V8L-15 7Z',cobalt,1.1)
   line(-15,-5.5,-15,5.5,3.5,copper)
   circle(-9,-3,1.3,'#fff0c4')
   circle(1,-1,5.8,skin,'#aa6d59',1.25)
   line(2,3,6,braking?3:5,3.4,skin)
   line(-1,-1,2,-3,1,'#e39a82')
 })
}
function outfit(v,bob,lean){
 // Short windblown jacket ribbons in the same blue and copper as the hat.
 at(-11+lean,201+bob,0,()=>{
   const u=7+v*1.3
   const tail='M0 0Q-'+(u+11)+' -7 -'+(u+23)+' 3L-'+(u+15)+' 6L-'+(u+21)+' 12Q-'+u+' 1 0 6Z'
   path(blue,tail,cobalt,1.5)
   path(null,'M-4 2Q-'+u+' -3 -'+(u+12)+' 3','#75c6eb',1.7)
 })
 at(-24,244+bob,.20+lean*.019,()=>{
   path(ivory,'M-7 -45Q3 -50 19 -46L15 -17L19 -5L-15 -4L-13 -24Z','#a48f84',1.4)
   path(blue,'M3 -47L15 -48L10 -14L2 -11Z',copper,2.3)
   path(ivory,'M-11 -17C-24 -13 -36 7 -50 5L-45 12Q-26 18 -11 11Q15 19 34 9Q25 -3 13 -16Z','#bba192',1.7)
   path('#dfd4c6','M-38 9Q-19 8 -15 -8L-21 10ZM-6 10L-3 -9L2 12Z')
   path(blue,'M4 -15L12 -15L29 9L16 13Z')
   path(null,'M-12 -16Q1 -12 13 -17',copper,4.2)
   path(null,'M-48 7Q-25 15 -12 8Q12 15 31 7',cobalt,2.9)
 })
}
function head(x,y,tilt){
 // Keep the original head and both hair tails while excluding standing arms.
 const portrait=art.conductor0
 if(!portrait?.naturalWidth)return
 at(x,y,tilt,()=>{
   c.beginPath()
   c.moveTo(-162,-186)
   c.lineTo(162,-186);c.lineTo(162,222)
   c.lineTo(93,209);c.lineTo(76,124);c.lineTo(70,84)
   c.lineTo(27,93);c.lineTo(21,111);c.lineTo(-19,111)
   c.lineTo(-29,92);c.lineTo(-71,83);c.lineTo(-76,123)
   c.lineTo(-94,207);c.lineTo(-162,222)
   c.closePath();c.clip()
   c.drawImage(portrait,-192,-190,384,620)
 },.404)
}
window.drawBike=function drawBike(g){
 const pos=g.pos||0,travel=235*pos/g.dist,x=136+travel
 const distance=24*pos+travel,t=phase(g,distance)
 const brake=g.control===2,speed=g.v||0
 const u=Math.min(speed/16,1)
 const bob=1.3*u*sin(2*t)
 const lean=brake?4:u*2
 c.save();c.translate(x,0);c.lineJoin='round';c.lineCap='round'
 r(0,352,111,7,'#20375a36')
 r(-63,351,23,3,'#20375a42');r(63,351,23,3,'#20375a42')
 roll(-63,distance/45);roll(63,distance/45)
 pedal(t+Math.PI,false,242+bob)
 frame(t)
 runningLights(brake,u,distance,!reduced)
 sleeves(true,brake,lean,bob)
 pedal(t,true,242+bob)
 circle(-8,299,4.1,ivory,graphite,1.6)
 outfit(speed,bob,lean)
 head(-9+lean,157+bob,.045+lean*.012)
 sleeves(false,brake,lean,bob)
 c.restore()
}
})()
