// れみひゅー — transparent vector costumes. Draw each SVG as an independent image.
// Head coordinates and gradients follow Hiyukani. Pose 0 is anticipation, 1 the action.
(() => {
'use strict'
const remi = {"base":"<g><path fill=\"url(#skin)\" d=\"M-56.9,-156.8Q-59.6,-156.1 -59.6,-153.3L-59.6,-116.2Q-59.6,-113.4 -61.3,-111.2L-75.6,-92.1Q-77.3,-89.8 -77.6,-89.1L-77.8,-88.4Q-78.0,-87.6 -78.0,-84.8L-78.0,-80.1Q-78.0,-77.3 -77.3,-75.0L-76.6,-73.0Q-75.8,-70.7 -74.3,-68.3L-64.8,-53.2Q-63.3,-50.8 -61.0,-49.5L-59.0,-48.4Q-56.7,-47.1 -56.4,-45.1L-56.2,-43.3Q-56.0,-41.2 -54.3,-39.0L-47.3,-29.5Q-45.7,-27.2 -43.7,-25.3L-35.8,-17.4Q-33.9,-15.5 -31.6,-13.8L-23.6,-8.2Q-21.4,-6.6 -18.8,-5.4L-11.4,-1.9Q-8.8,-0.7 -6.0,-0.6L3.1,-0.1Q5.9,0.0 8.5,-0.8L10.7,-1.4Q13.3,-2.2 15.6,-3.7L27.8,-11.7Q30.2,-13.3 32.2,-15.1L46.5,-28.3Q48.6,-30.2 50.5,-32.3L71.7,-55.4Q73.6,-57.4 75.1,-59.8L83.2,-73.4Q84.7,-75.8 84.9,-78.6L85.2,-83.4Q85.4,-86.1 84.6,-88.2L84.0,-90.0Q83.2,-92.0 81.4,-94.2L61.4,-117.9Q59.6,-120.0 59.6,-122.8L59.6,-153.3Q59.6,-156.1 56.9,-156.7L40.3,-160.6Q37.6,-161.2 34.8,-161.5L24.1,-162.5Q21.4,-162.7 21.1,-163.0L20.9,-163.2Q20.6,-163.5 17.8,-163.5L14.6,-163.5Q11.8,-163.5 11.5,-163.7L11.3,-163.9Q11.0,-164.2 8.2,-164.2L-8.2,-164.2Q-11.0,-164.2 -11.3,-163.9L-11.5,-163.7Q-11.8,-163.5 -14.6,-163.3L-24.4,-162.9Q-27.2,-162.7 -27.5,-162.5L-27.7,-162.2Q-28.0,-162.0 -29.8,-162.0L-31.3,-162.0Q-33.1,-162.0 -35.9,-161.5L-45.8,-159.6Q-48.6,-159.0 -51.3,-158.3Z\"/></g>","brows":"<g transform=\"translate(-27.445 -96.301) rotate(0) scale(1 1)\"><path fill=\"#724f3f\" d=\"M-15.587 1Q-4.832 -4.616 13.587 -2Q16.587 -1 14.587 1.5Q-2.338 -0.616 -15.587 2.2Z\"/></g><g transform=\"translate(27.445 -96.301) rotate(0) scale(-1 1)\"><path fill=\"#724f3f\" d=\"M-15.587 1Q-4.832 -4.616 13.587 -2Q16.587 -1 14.587 1.5Q-2.338 -0.616 -15.587 2.2Z\"/></g>","nose":"<g transform=\"translate(0 -55.245) scale(0.97 1)\"><path fill=\"#dc9888\" d=\"M-.5 -17.45Q1 -18.45 1.5 -16.45L-1.3 -3Q.3 0 6 -1.2Q8.4 -2 8.8 .1Q8.2 2 3.5 3.1Q-.5 4 -4.2 1.1Q-5.1 .4 -4.6 -1.2Z\"/><ellipse cx=\"3.4\" cy=\"-3.3\" rx=\"2.2\" ry=\"1\" fill=\"#fce4d6\"/></g>","eyes":"<g transform=\"translate(-27.445 -78.78) rotate(5.488) scale(1 1)\"><path fill=\"#bb877c\" d=\"M-15.067 -5.737Q-6.927 -12.884 3.637 -11.777Q-7.967 -10.569 -15.067 -4.63Z\"/><path fill=\"#fffaf5\" d=\"M-17.319 0Q-2.425 -17.615 17.319 1Q9.525 4.228 -13.855 4.228Z\"/><path fill=\"#4a312a\" d=\"M-8.313 -5.435Q0 -11.173 7.101 -5.637Q9.525 0 5.542 4.228H-6.235Q-9.006 0 -8.313 -5.435Z\"/><path fill=\"#93664d\" d=\"M-7.274 0.805Q0 4.026 7.274 0L5.542 4.228H-6.235Z\"/><ellipse cx=\"-1.385\" cy=\"-3.322\" rx=\"2.35\" ry=\"2.35\" fill=\"#fffaf1\"/><ellipse cx=\"4.503\" cy=\"1.711\" rx=\"0.85\" ry=\"0.85\" fill=\"#edcfad\"/><path fill=\"#382522\" d=\"M-20.263 -2.416Q-17.319 -1.107 -15.24 -3.02Q-0.693 -19.125 17.319 1Q0 -14.998 -14.374 2Q-17.319 1 -20.263 -2.416Z\"/></g><g transform=\"translate(27.445 -78.78) rotate(-5.488) scale(-1 1)\"><path fill=\"#bb877c\" d=\"M-15.067 -5.737Q-6.927 -12.884 3.637 -11.777Q-7.967 -10.569 -15.067 -4.63Z\"/><path fill=\"#fffaf5\" d=\"M-17.319 0Q-2.425 -17.615 17.319 1Q9.525 4.228 -13.855 4.228Z\"/><path fill=\"#4a312a\" d=\"M-8.313 -5.435Q0 -11.173 7.101 -5.637Q9.525 0 5.542 4.228H-6.235Q-9.006 0 -8.313 -5.435Z\"/><path fill=\"#93664d\" d=\"M-7.274 0.805Q0 4.026 7.274 0L5.542 4.228H-6.235Z\"/><ellipse cx=\"-1.385\" cy=\"-3.322\" rx=\"2.35\" ry=\"2.35\" fill=\"#fffaf1\"/><ellipse cx=\"4.503\" cy=\"1.711\" rx=\"0.85\" ry=\"0.85\" fill=\"#edcfad\"/><path fill=\"#382522\" d=\"M-20.263 -2.416Q-17.319 -1.107 -15.24 -3.02Q-0.693 -19.125 17.319 1Q0 -14.998 -14.374 2Q-17.319 1 -20.263 -2.416Z\"/></g>","smile":"<g transform=\"translate(0.74 -35.71) scale(1 0.921)\"><path fill=\"#cf7775\" d=\"M-18.572 0Q-3.714 4.605 0 1.906Q5.2 4.605 18.572 0Q0 25.605 -18.572 0Z\"/><path fill=\"#843d40\" d=\"M-18.572 0Q0 6.605 18.572 0Q0 20.605 -18.572 0Z\"/><path fill=\"#fff7ee\" d=\"M-14.858 .6Q0 6.605 14.858 .6Q0 15.605 -14.858 .6Z\"/><path fill=\"#f4aaa1\" d=\"M-5.014 12.101Q0 13.831 4.272 12.301Q0 14.897 -5.014 12.101Z\"/></g>","laugh":"<g transform=\"translate(0.74 -35.71) scale(1 0.921)\"><path fill=\"#cf7775\" d=\"M-18.572 0Q-3.714 -1.206 0 -3.242Q5.2 -0.966 18.572 0Q0 42.994 -18.572 0Z\"/><path fill=\"#843d40\" d=\"M-18.572 0Q0 2.394 18.572 0Q0 37.994 -18.572 0Z\"/><path fill=\"#fff7ee\" d=\"M-14.858 .6Q0 3.834 14.858 .6Q0 16.994 -14.858 .6Z\"/><path fill=\"#f4aaa1\" d=\"M-5.014 20.837Q0 22.637 4.272 21.037Q0 23.717 -5.014 20.837Z\"/></g>","closed":"<g transform=\"translate(-27.445 -78.78) rotate(5.488) scale(1 1)\"><path fill=\"#382522\" d=\"M-17.319 0Q0 -10 17.319 0Q2 -5 -15.76 2Z\"/></g><g transform=\"translate(27.445 -78.78) rotate(-5.488) scale(-1 1)\"><path fill=\"#382522\" d=\"M-17.319 0Q0 -10 17.319 0Q2 -5 -15.76 2Z\"/></g>"}
const mul=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const p=(d,fill,attrs='')=>'<path d="'+d+'" fill="'+fill+'" '+attrs+'/>'
const l=(d,c,w,attrs='')=>p(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" '+attrs)
const oval=(x,y,r,s,c,attrs='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+s+'" fill="'+c+'" '+attrs+'/>'
const dot=(x,y,r,c)=>oval(x,y,r,r,c)
const g=(tr,art)=>'<g transform="'+tr+'">'+art+'</g>'
const at=(x,y,art,angle=0)=>g('translate('+x+' '+y+') rotate('+angle+')',art)
const pair=art=>art+g('translate(384 0) scale(-1 1)',art)
const gold='#f3c568',ivory='#fff9ed',skin='#ffdbcc',shadow='#efae97',crease='#dd937f'
const hair='url(#crown)',locks='url(#locks)',dark='#342328',sheen='#664947'
const glint=(x,y,s,c='#fffdf2')=>at(x,y,g('scale('+s+')',p('M0 -1Q.1 -.1 .8 0Q.1 .1 0 1Q-.1 .1 -.8 0Q-.1 -.1 0 -1',c)))
const stud=(x,y,r=2)=>dot(x,y+.4,r+.5,'#b88843')+dot(x,y,r,gold)+dot(x-r*.24,y-r*.3,r*.5,ivory)
const grad=(id,colors)=>'<linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2=".3">'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
// Read the original, editable layers at runtime, including the approved chin and smile.
function layer(raw,id) {
 const start=raw.indexOf('<g id="'+id+'"')
 if(start<0)throw Error('Missing Hiyukani layer '+id)
 let level=0
 for(const m of raw.slice(start).matchAll(/<\/?g\b[^>]*>/g)){
   level+=m[0].startsWith('</')?-1:m[0].endsWith('/>')?0:1
   if(!level)return raw.slice(start,start+m.index+m[0].length)
 }
}
const heads=new Map()
function hiyuka(expression){
 if(heads.has(expression))return heads.get(expression)
 const raw=window.hiyuPortrait({coat:'red',hand:-1,jaw:-1,smile:expression!=='rest',grin:expression==='laugh'?1:0,wink:expression==='wink',layersOnly:true})
 const head={defs:raw.slice(0,raw.indexOf('</defs>')),front:layer(raw,'face')+layer(raw,'eyes'),fringe:layer(raw,'fringe'),long:layer(raw,'long-hair-back')+layer(raw,'shoulder-locks'),side:layer(raw,'loose-locks')}
 if(['shout','chat','chew','bite'].includes(expression)){
   const shout=p('M199 498Q259 516 321 496Q319 565 260 570Q206 570 199 498Z','#df8080')+
     p('M204 500Q264 513 316 499C308 586 212 580 204 500Z','#732e3b')+
     p('M206 499Q256 509 315 499L310 512Q251 524 210 512Z','#fffaf1')+
     p('M224 549Q255 530 296 547Q263 578 224 549Z','#f58c94')+
     l('M249 564Q258 567 274 562','#ffb7ae',2.6)
   const chew=oval(166,484,42,30,'url(#cheeks)')+oval(351,484,42,30,'url(#cheeks)')+
     l('M235 522Q248 536 260 526Q272 537 284 521','#94484a',4.2)+
     l('M248 535L270 535','#ed9791',4)+l('M249 535L256 535','#ffcfbe',2.1)+
     l('M153 506Q144 489 153 482M369 480Q377 491 368 506','#f3aa9c',4)
   const bite=oval(260,535,59,42,'#eb8d8d')+
      oval(260,534,54,37,'#78343c')+
      p('M218 512Q257 483 302 512Q258 531 218 512Z',ivory)+
      p('M218 555Q251 524 300 556Q261 585 218 555Z','#ec8b8d')+
      l('M242 548Q254 541 263 546','#ffbeac',3.7)
   head.front=head.front.replace(/<path d="M198 508[^]*?(?=<path d="M187 516)/,
      expression==='chew'?chew:expression==='bite'?bite:expression==='chat'?g('translate(260 525) scale(.66) translate(-260 -525)',shout):shout)
 }
 if(expression==='stamp'){
   // Contract the original eyelids and lift the nose bridge for the TV close-up.
   // Keep the original irises, eye spacing, chin contour and beauty mark.
   for(const [side,x] of [['L',187],['R',333]]){
     const eye=layer(head.front,'eye-'+side)
     head.front=head.front.replace(eye,g('translate('+x+' 416) rotate('+(side==='L'?8:-8)+') scale(1 .66) translate('+(-x)+' -414)',eye))
   }
   const teeth=p('M198 515Q230 495 267 497Q297 494 318 512Q303 572 257 572Q218 568 198 515Z','#d66a69')+
     p('M202 514Q264 490 315 512Q306 560 263 562Q219 560 202 514Z','#762f38')+
     p('M207 512Q266 493 311 511Q302 527 297 528Q252 524 217 529Z','#fff9ec')+
     p('M224 537Q263 532 300 534Q292 545 281 548Q245 555 224 537Z','#ffe9d7')+
     l('M233 507L235 523M254 503V514M278 503L278 511M293 506L292 524','#edc5b7',1)+
     l('M240 560Q260 566 276 560','#ffbca9',3)
   const pinch=p('M260 438Q245 460 246 464Q244 474 270 469Q285 467 273 477Q241 485 237 470Q233 457 260 438Z','#db8d77')+
     l('M247 448Q255 443 269 445M244 439Q252 431 271 436M229 480Q213 480 204 499M286 478Q302 481 313 496','#df977d',2.7)+
     oval(264,461,7,3.4,'#ffebdb')+oval(248,472,4,2.4,'#ba7369')+oval(270,472,4.6,2.1,'#ba7369')+
     l('M174 439Q198 430 221 440M299 440Q323 430 346 439','#df937f',3)+
     l('M147 426L138 430M374 426L383 430','#c17867',2.8)+
     oval(173,457,48,27,'url(#cheeks)')+oval(345,457,48,27,'url(#cheeks)')
   head.front=head.front.replace(/<path d="M258 444[^]*?(?=<path d="M187 516)/,pinch+teeth)
 }
 heads.set(expression,head)
 return head
}
// The straight bob belongs to Hiyuka. Keep hair separate from either face.
function shortHair(model,style){
 const back=p('M194 32C109 27 85 98 90 171Q86 257 123 279L119 260Q137 281 168 276L212 273Q269 284 289 239L280 249C328 151 291 23 194 32Z',locks)+
   p('M130 254Q102 227 96 188Q99 263 150 269ZM251 258Q284 226 286 191Q287 236 260 269Z','#281d22')
 const bob=p('M183 32C229 17 285 74 291 124C292 145 307 226 271 269L268 248Q244 276 223 267C272 229 244 166 253 135Q251 153 242 158Q249 149 244 113Q242 155 234 155L204 151L198 121L196 149L192 133L192 150Q174 155 157 154L155 127L150 155L133 156Q127 147 124 123C113 196 156 232 160 272Q137 268 128 246L133 272Q96 255 94 190C81 80 128 29 183 32Z',hair)+
   p('M101 139C99 79 152 27 183 36C152 46 114 84 101 139ZM189 35Q257 27 282 114Q251 51 189 35Z',sheen)+
   p('M151 76Q128 106 132 142Q127 93 151 76ZM177 57C165 81 160 122 164 151Q156 118 164 81ZM185 55Q175 119 181 147Q170 128 185 55ZM195 60Q215 94 209 148Q216 112 211 84ZM222 71Q243 111 232 144Q238 94 222 71Z',sheen)+
   p('M124 95Q163 58 227 73L222 78L236 76L248 93Q215 81 208 86L203 81L195 89L178 85L171 90L169 85Z','#785552','opacity=".42"')+
   p('M129 111Q130 148 137 154Q134 154 132 152ZM145 116L145 152Q142 157 140 156ZM179 113Q179 135 175 152L172 155ZM212 105Q217 138 212 153L209 154ZM226 110Q231 126 223 155Z','#ffcfbe')+
   p('M102 128Q89 242 132 271C105 237 119 186 102 128ZM259 97Q282 148 260 199Q269 240 233 261C264 214 243 179 259 97Z','#37292c')+
   p('M111 99C101 173 126 190 115 236Q115 212 108 184Q95 132 111 99ZM274 122C295 200 251 219 262 255Q282 226 281 201Q269 235 267 234C289 178 285 162 274 122Z',sheen)
 const straight=style==='early'||style==='eat'
 const blunt=pair(p('M96 146Q86 215 103 269Q124 275 145 270L149 263L152 270L161 268Q128 220 122 146Z',locks)+
    p('M99 169Q96 220 112 269Q106 233 107 190ZM118 204L132 265L126 225Z',sheen))
 const wisps=pair(p('M119 116Q110 155 144 197Q116 183 116 136Z','#453235')+l('M120 138Q125 171 147 197','#634849',1.3))
 const clip=style==='eat'?at(263,125,l('M-8 -7L9 -15','#ee3d3d',5)+l('M-8 1L9 -7','#fc9f32',5)):''
 const bowPin=style==='bloom'?at(250,90,g('scale(.95)',bow('#fff1c6','#d8b576','#fffbed')),34):''
 return {back,front:model.front+bob+(straight?blunt:'')+(style==='guide'||style==='bloom'?wisps:'')+clip+bowPin}
}
function remiHead(expr,kind='home',pose=0){
 const face=g('translate(192 253) scale(1.1 1.06)',remi.base+
   oval(-44,-61,22,13,'url(#cheeks)')+oval(44,-61,22,13,'url(#cheeks)')+
   remi.brows+g('translate(0 3)',remi.nose)+
   g('translate(0 -80) scale(1.04 1.21) translate(0 78.78)',expr==='laugh'?remi.closed:remi.eyes)+
   g('translate(0 -37) scale(1.17 1.09) translate(0 35.71)',expr==='laugh'||expr==='chat'?remi.laugh:remi.smile))
 const fringe=p('M193 31C105 22 71 105 99 173Q113 144 114 126L127 159Q152 133 156 87Q164 128 137 150Q173 147 180 105Q179 133 168 149Q192 142 196 94Q205 139 194 149Q208 144 216 111L218 149L235 145L238 110Q254 153 273 164L270 127L285 171C313 75 250 21 193 31Z',hair)+
   p('M105 128Q118 59 177 35Q108 51 105 128ZM215 37Q269 62 284 130Q281 58 215 37ZM172 68Q176 125 152 143Q181 131 172 68ZM183 60Q199 99 183 141Q207 111 183 60ZM219 65Q252 115 230 139Q243 115 219 65Z',sheen)+
   p('M124 97Q158 51 228 73L222 78L236 76L248 93Q215 81 208 86L203 81L195 89L178 85L171 90L169 85Z','#785552','opacity=".42"')+
   pair(p('M116 112Q100 179 122 213Q106 202 102 157L109 107Z',locks)+
     l('M114 137Q119 169 109 191','#503a38',1.9))+
   p('M151 119Q145 145 134 152Q161 147 165 114Q159 135 147 142ZM203 100Q215 133 199 151Q218 143 215 111L208 133ZM242 120Q245 148 256 158L246 146Z',dark)
 const swish=kind==='run'?(pose?-10:5):kind==='air'?5:kind==='bloom'?(pose?-10:-4):0
 const back=ponytail(swish)
 const tie=kind==='run'?at(259,69,g('scale(.7)',bow('#69c9fa','#1d80d5','#d4f4ff')),36):''
 return {back,front:face+fringe+tie}
}
function ponytail(a){
 return g('rotate('+a+' 233 91)',
   p('M230 105C238 49 289 44 303 93Q323 146 301 199C292 247 359 303 265 330Q297 303 282 269Q288 314 255 328C288 255 220 199 248 146Z',locks)+
   p('M260 66C309 60 310 145 294 184Q299 120 291 102Q286 78 260 66ZM307 241Q335 288 294 311Q320 290 307 241ZM274 213Q260 244 282 264Q265 237 274 213Z',sheen)+
   p('M248 75L263 92L251 116L232 98Z','#292026'))+
   oval(192,145,101,94,locks)
}
function hostess(){
 const back=oval(192,145,102,93,locks)+oval(191,43,54,40,hair)+
    p('M139 55C128 15 180 1 183 18Q155 20 139 55ZM202 6Q247 10 242 50Q228 19 202 6Z',sheen)
 const fringe=p('M93 184C47 114 114 45 180 41C249 31 335 109 292 180Q274 216 264 203Q284 164 264 143L252 148Q195 155 138 144Q108 143 120 199Q102 199 93 184Z',hair)+
   p('M105 116Q146 86 273 103Q261 129 211 132L212 124L207 133L163 132L155 123L155 130Z','#75534d','opacity=".56"')+
   p('M103 128Q107 90 146 75C119 119 155 147 160 145Q119 149 103 128ZM203 58Q229 102 212 142Q221 89 203 58ZM256 90Q290 132 261 142Q272 120 256 90Z','#342326')+
   mul(18,i=>l('M'+(142+i*6)+' '+(96+5*Math.sin(i/4))+'q-2 15 0 '+(15+i%4*2),'#edc9b6',.9,'opacity=".29"'))+
   p('M102 183Q84 176 84 141Q86 163 102 165ZM281 164Q309 145 289 124Q321 158 281 180Z',sheen)
 const earrings=pair(stud(115,202,3)+l('M115 204C112 213 100 227 115 232C130 228 117 211 115 204Z','#e8c995',3)+
   mul(11,i=>dot(115+6*Math.sin(i*.571)*(1-.46*Math.cos(i*.571)),218-13*Math.cos(i*.571),1.66,'#fff7d6'))+glint(112,227,5))
 return {back,front:fringe+earrings}
}

// Reusable ink for pinstripes, studs, glass crystals and the microphone grille.
const cloth=grad('satin',['#ba8454','#ffebc2','#ebc497','#fff2cd','#bd8e62'])+
 grad('sleeves',['#e2d6ce','#fffbef','#fffdf6','#f3e6da'])+
 grad('mic',['#181e31','#23405a','#293e55','#0d1528'])+
 grad('steel',['#494457','#c8c7ca','#8a8796','#4b4a5c'])+
 grad('vest',['#172139','#293857','#23324b','#191c38'])+
 grad('goldTrim',['#b59450','#ffe79e','#d69b52','#f4cd87'])+
 grad('potBlue',['#137b97','#59d9dd','#58ced5','#168793'])+
 '<pattern id="tartan" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)">'+
   p('M0 0H17V17H0Z','#772e31')+l('M4 0V17M0 5H17','#251e34',6,'opacity=".79"')+
   l('M11 0V17M0 12H17','#9b4e42',1,'opacity=".81"')+'</pattern>'+
 '<pattern id="diamonds" width="14" height="17" patternUnits="userSpaceOnUse">'+
   mul(6,i=>at([3,10,6,3,12,9][i],[3,4,8,13,10,15][i],
     dot(0,0,[1.7,2,.94,1.24,1.17,1.41][i],['#c3a160','#beb2a5','#6b5058','#e2b470','#705555','#ba8645'][i])+dot(-.4,-.5,.87,ivory)))+'</pattern>'+
 '<pattern id="plaids" width="16" height="18" patternUnits="userSpaceOnUse">'+
   l('M4 0V18M0 6H16','#d8e6fe',4,'opacity=".12"')+
   l('M11 0V18M0 13H16','#f6ce8b',1,'opacity=".6"')+'</pattern>'+
 '<pattern id="grille" width="6" height="6" patternUnits="userSpaceOnUse">'+
   l('M0 0L6 6M6 0L0 6','#312e42',1,'opacity=".65"')+'</pattern>'
function legs(host,navy){
 return pair(
   p('M158 377Q154 393 164 539L178 542L186 377Z',skin)+
   p('M159 408L161 455L181 447L182 407Z',shadow,'opacity=".5"')+
   (!host?p('M159 456Q168 461 182 456L178 543H163Z',navy)+l('M160 461Q173 464 181 461',ivory,1.5):'')+
   p('M163 535Q161 542 147 548Q135 557 148 558H179L178 534Q175 542 163 535Z',host?'url(#satin)':'#302837')+
   p('M153 546Q158 542 164 546L149 551Z',host?ivory:'#5d4951')+
   l('M144 555Q161 558 179 555',host?'#af7957':'#14192d',2.6))
}
function uniform(stamp){
 const pleats='M157 338Q146 376 129 419Q190 433 255 419Q232 361 227 338Z'
 const skirt=p(pleats,stamp?'#292e48':'#3c4862')+
   mul(7,i=>p('M'+(162+i*10)+' 351L'+(139+i*16)+' '+(418+6*Math.sin(i*.55))+'l10 1Z','#191c33','opacity=".48"'))+
   p(pleats,'url(#plaids)')+l('M132 411Q194 424 252 411',gold,1.5)
 const vest='M151 269L175 261H209L233 269Q222 308 228 341L231 353Q192 365 153 353L156 341Q162 311 151 269Z'
 const body=p(vest,'url(#vest)')+
   p('M171 261L192 308L213 261Z',ivory)+
   p('M187 271Q192 266 197 271L200 311L192 319L184 311Z',stamp?'#283253':'#f3d47a')+
   (stamp?'':p('M186 280L197 273L198 280L185 288ZM185 297L198 288L199 296L185 306ZM185 314L200 304L200 311L190 318Z','#6887b4'))+
   p('M185 270H199L196 279H188Z',stamp?'#1b233b':'#a6aec2')+
   pair(p('M172 256L192 269L182 280L167 265Z',ivory)+l('M168 267L182 280L188 274','#dfcec1',1))+
   (stamp?
      l('M167 269L192 307L217 269M155 344Q192 351 229 344','#445174',2.8):
      pair(p('M169 261L159 282L168 283L162 289L192 322L177 266Z','#3f5172')+
        l('M168 263L159 282L168 283L162 289L192 322','#879bb1',1.2)+
        p('M149 266L170 263L167 270L149 274Z','#4a627b')+stud(165,267)+
        l('M157 331L178 334','#7391a6',2))+
      mul(3,i=>stud(192,314+15*i,2.3)))+
   p('M203 293L211 295L219 293V303Q217 310 211 312Q205 309 203 303Z','#b8894f')+
   p('M204 295L211 297L218 295V303Q216 309 211 310Q205 307 204 303Z','#243455')+
   l('M208 305L211 298L214 305M209 303H213M206 294L204 291M211 294V290M216 293L218 291',gold,1.4)
 return skirt+body
}
function hostDress(){
 const d='M146 269L172 259L172 254Q192 262 211 254L212 259L238 269Q247 276 252 291L225 300L221 333Q229 363 243 417L250 521Q200 535 135 521L143 417Q153 369 163 333L159 300L131 291Q136 276 146 269Z'
 return p(d,'url(#satin)')+
   p('M159 374L147 515L160 500L176 380ZM210 358L237 519L227 520L207 432Z','#be8c5c','opacity=".43"')+
   p(d,'url(#diamonds)')+
   l('M172 258Q192 265 210 258M135 290L158 296M249 290L227 296M137 517Q196 530 248 517','#fff0bf',2)+
   mul(22,i=>glint(148+(i*27)%88,278+(i*63)%239,2.6+(i*17)%5))
}
function mic(){
 return at(192,297,
   p('M-11 8H11L7 97Q0 101 -7 97Z','url(#mic)')+
   l('M-8 15L-5 95','#6e7687',1.5)+p('M-8 75H8V80H-8Z','#ec76be')+
   oval(0,0,16,18,'url(#steel)')+oval(0,0,16,18,'url(#grille)')+
   l('M-16 0Q0 3 16 0','#47658e',3.8)+l('M-16 -1Q0 2 16 -1','#90badd',1.8)+glint(-6,-10,5),-3)
}
// Arm chains rotate in image space about shoulder, elbow and wrist. Cuffs stay with
// forearms. An open palm can be swapped for a grip without moving the sleeve.
function segment(a,b,w,end,tone,trim,cuff){
 const dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy)
 let bar=p('M-'+w+' 0A'+w+' '+w+' 0 1 1 '+w+' 0L'+end+' '+h+'A'+end+' '+end+' 0 1 1 -'+end+' '+h+'Z',tone)+
   p('M-'+(w-1)+' 0L-'+(end-1)+' '+h+'L-'+(end-5)+' '+(h-9)+'Z','#301337','opacity=".08"')
 if(trim)bar+=l('M'+(w*.47)+' -1L'+(end*.53)+' '+(h+2),trim,2.3)+l('M'+(w*.8)+' 0L'+(end*.8)+' '+h,trim,1.2)
 if(cuff)bar+=at(0,h,p('M-'+(end+2)+' -12H'+(end+2)+'V1Q0 5 -'+(end+2)+' 1Z',cuff)+l('M-'+(end+2)+' -10H'+(end+2),'#a8a6a2',.9)+stud(-end*.55,-4,1.9))
 return at(a[0],a[1],bar,-Math.atan2(dx,dy)*180/Math.PI)
}
function grip(){
 return oval(0,-6,12,12,skin)+
   mul(4,i=>at(-8+i*5.1,-13,
     l('M0 7V'+(i===0?-1:-3),shadow,6.6)+l('M0 7V'+(i===0?-1:-3),skin,5.6),-3))+
   l('M-8 -3L-11 -12L2 -12',shadow,8)+l('M-9 -4L-11 -12L2 -12',skin,7)+
   l('M-9 -7L-8 -9',ivory,.9)
}
function palm(){
 return p('M-8 1Q-20 -13 -14 -23L-6 -28L10 -27Q18 -15 8 2Z',skin)+
   mul(4,i=>at(-10+i*6.5,-22,
     l('M0 3V-'+[13,18,16,12][i],shadow,7)+l('M0 4V-'+[13,18,16,12][i],skin,6),-14+i*9))+
   l('M-12 -13Q-18 -21 -22 -19',shadow,8)+l('M-11 -13Q-17 -21 -22 -19',skin,7)+
   l('M-9 -17Q0 -15 0 -9',shadow,1)
}
function point(){
 return p('M-8 1Q-20 -13 -14 -23L-6 -28L10 -27Q18 -15 8 2Z',skin)+
   l('M-8 -22V-49',shadow,10)+l('M-8 -21V-49',skin,8.7)+
   mul(3,i=>at(-.5+i*5.7,-23,
     l('M0 5V-'+[4,3,0][i],shadow,7)+l('M0 4V-'+[4,3,0][i],skin,6),-5+i*9))+
   l('M-12 -13Q-10 -22 1 -18',shadow,9)+l('M-11 -13Q-10 -21 1 -17',skin,8)+
   l('M-9 -34L-6 -33',shadow,1.1)
}
function callHand(){
 return p('M-10 4C-15 -9 -9 -29 9 -39L21 -37L17 -22Q11 -9 9 -2Z',skin)+
   mul(4,i=>at(i*2-1,i*4-25,
     l('M0 0Q11 -18 28 -10',shadow,7)+l('M0 1Q11 -18 28 -10',skin,6),4*i))+
   l('M6 -6Q15 -10 26 -4',shadow,9)+l('M6 -5Q15 -9 26 -4',skin,8)+
   l('M5 -13L10 -11',shadow,1.4)
}
// Forward-facing rightward tsukkomi palm. The thumb rises above the four
// near-horizontal fingertips, independent of the angle of the sleeve.
function slapHand(){
 return p('M-4 -8Q2 -9 6 -18Q10 -32 15 -27Q19 -24 13 -12L28 -11L27 12Q12 15 -3 8Z',skin,'stroke="#de9983" stroke-width="1.3"')+
   mul(4,i=>at(21,-8.9+i*6,
     l('M-1 0H'+[19,23,20,15][i],crease,7.5)+l('M-3 0H'+[19,23,20,15][i],skin,5.9),-3+i*2))+
   l('M6 -8Q13 -8 14 0M8 5Q13 4 17 6M12 -22L13 -25','#e8a18f',1.1)
}
function arm(side,elbow,wrist,{tone='#20304e',hand='grip',angle=0,trim='',cuff=ivory,bare=false,flip=side>0}={}){
 const upper=segment([192+37*side,278],elbow,bare?10:14,bare?9:12,tone,trim)
 const lower=segment(elbow,wrist,bare?9:12,bare?7.7:11,tone,trim,cuff)
 const shape=hand==='palm'?palm():hand==='point'?point():hand==='call'?callHand():hand==='slap'?slapHand():grip()
 return {upper,lower,hand:at(...wrist,g('scale('+(flip?-1:1)+' 1)',shape),angle)}
}
function trackLeg(isH,inside,raised,color,fold){
 const sign=(isH?-1:1)*(inside?-1:1)
 const hip=[192+sign*18,373],knee=[192+sign*(inside?44:31),raised?416:457]
 const ankle=[192+sign*(inside?63:44),raised?493:538]
 const leg=segment(hip,knee,23,18,color)+segment(knee,ankle,18,14,color)
 const cuff=at(ankle[0],ankle[1],p('M-15 -10H15L13 7L-13 8Z',fold)+l('M-13 -5H14',ivory,2))
 const seam='M'+(hip[0]+sign*15)+' 365L'+(knee[0]+sign*12)+' '+knee[1]+'L'+(ankle[0]+sign*10)+' '+(ankle[1]-10)
 const shoe=at(...ankle,g('scale('+(inside?-sign:sign)+' 1)',
   p('M-14 2Q0 6 10 0L18 7Q30 7 28 17Q22 22 -14 19Z',ivory)+
   p('M-14 15Q7 18 28 13L28 17Q24 22 -14 20Z','#b9c9da')+
   p('M-13 4L9 7L16 12L-9 11Z',color)+
   l('M6 4L2 8M12 6L9 10','#d6e5f6',2)))
 return leg+l(seam,ivory,3)+g('translate('+(-sign*4)+' 0)',l(seam,ivory,1.3))+cuff+shoe
}
function tracksuit(h,t,color,fold){
 const pants=trackLeg(h,true,t,color,fold)+trackLeg(h,false,!t,color,fold)+
   p('M151 342H233L234 383Q192 373 150 383Z',color)
 const jacket=p('M146 273L174 257L210 257L238 273L230 327L235 358Q197 373 149 358L154 327Z',color)+
   p('M174 255Q192 267 210 255L192 281Z',ivory)+
   p('M153 317L162 343L186 352L153 345ZM230 311L211 345L231 336Z',fold)+
   p('M149 350Q192 360 235 350L235 361Q194 371 149 361Z',fold)+
   pair(p('M174 251Q162 253 164 264L192 284V270Z',fold)+
     l('M168 253L192 278',ivory,2.3)+l('M156 338L169 325',fold,2))+
   l('M192 279V364','#e2e8ef',3.3)+l('M192 281V290',ivory,5)+
   p('M209 295L220 289L217 296L204 300Z',ivory)
 return pants+jacket+at(212,303,dot(0,0,9,'#fffcf1')+dot(0,0,7,h?'#ff7435':'#278bfd')+
   l(h?'M-3 -4V4M3 -4V4M-3 0H3':'M-3 4V-4Q5 -5 3 -1L-2 0L3 4',ivory,1.7))
}

// Stage duet. The cuff, the striped tie and the floral clip distinguish each
// outfit even when the gardener sprite is only 110 pixels tall.
function bow(c,d,light){
 const half=p('M0 -5Q-13 -12 -28 -12Q-35 2 -29 14Q-20 17 0 6Z',c)+
   p('M-28 13Q-28 4 -3 4Q-16 12 -28 13Z',d)+
   p('M-23 -8Q-10 -5 -4 1L-23 -4Z',light)
 return half+g('scale(-1 1)',half)+p('M-6 -6Q0 -9 6 -6L5 7H-5Z',d)+oval(-1,-1,4,6,c)
}
function recital(h){
 const shirt=h?'#ffe1e9':'#e6f3ff',vest=h?'#b5a8c6':'#f8ba99',fold=h?'#958fab':'#ca8478'
 let skirt=p('M158 324H226L258 422Q192 440 126 422Z','#4c4a55')+
   mul(9,i=>at(160+i*8,336,
    p('M-3 0L-7 90L4 92L3 0Z',i%2?'#41404b':'#54525e')+p('M3 0L3 92L7 90Z','#363645'),(4-i)*4.1))+
   p('M158 322H226L230 336Q193 342 154 336Z','#33313e')
 const waist=h?'M178 262L154 268L162 317Q192 326 222 317L230 268L206 262L192 300Z':
    'M175 261L153 268L158 336L172 350L192 340L212 350L226 336L231 268L209 261L192 293Z'
 const top=p('M153 269L179 257H205L231 269L226 326L158 326Z',shirt)+
    p(waist,vest)+l(waist,fold,.95)+
    l('M192 298V'+(h?322:340),fold,1.3)+
    mul(h?2:4,i=>stud(194,302+i*10,1.7))+
    pair(p('M175 254L192 270L182 279L166 264Z',ivory)+l('M169 268L182 279L191 271',fold,1.3))+
    (h?p('M187 267H197L200 309L192 318L184 309Z',ivory)+
       p('M187 274L197 268L198 273L186 280ZM186 293L199 285L199 291L185 299ZM184 310L200 301V308L189 315Z','#ccadb5')+
       l('M186 284L197 278M186 303L199 295','#8b94a3',2.1)+p('M185 266H199L196 275H188Z',ivory):
       at(192,274,g('scale(.72)',p('M-6 1L-30 36L-20 32L-12 38L-1 9L15 38L19 33L32 37L7 2Z','#afdae2')+bow('#b7e2e9','#7da7b2','#e5fbff'))))
 return skirt+top
}
function recitalClip(h){
 if(h)return at(227,39,g('scale(1.36)',p('M-9 3L-43 31L-24 25L-17 29L-4 6L14 33L26 30L35 32L8 5Z','#f9daa1')+
    bow('#fff1c6','#d8b576','#fffbed')),12)
 return at(128,118,mul(7,i=>g('rotate('+(i*360/7)+')',oval(0,-11,6.6,10,'#ec9c94')+oval(0,-13,5,8,'#ffcab5')+oval(0,-16,3,4,'#ffe6ce')))+stud(0,0,6)+glint(-2,-5,6))
}
function can(t){
 const spout=p('M23 2L80 -33L84 -23L32 18Z','#1da6bc')+
   l('M32 5L78 -27','#82e2e0',2.7)+
   at(88,-31,p('M-9 -6L4 -15L9 -15V15L4 15L-9 6Z','#158599')+
    l('M6 -15V15','#61cfd7',5)+l('M-5 -6L2 -10','#8ceddf',2),-17)
 const handle=l('M-29 -24Q-29 -48 -14 -48H12Q27 -48 27 -24','#10738a',12)+
    l('M-29 -24Q-29 -48 -14 -48H12Q27 -48 27 -24','#46c9ce',8)
 const pot=p('M-35 -26H35L30 26Q0 33 -30 26Z','url(#potBlue)')+
   oval(0,-26,35,7,'#11657e')+oval(0,-24,29,4,'#88deef')+
   l('M-35 -26Q0 -12 35 -26','#7ce0d5',6)+
   l('M-29 25Q0 32 29 25','#137b93',5)+
   p('M0 -8C-16 -14 -20 1 0 14C20 1 16 -14 0 -8Z',ivory)+glint(-25,-11,5)
 return at(t?263:244,t?333:351,handle+spout+pot,t?42:-7)
}
function pouch(t){
 return at(t?101:143,t?332:346,
   p('M-22 -62H22L17 -41C32 -19 44 16 29 29L-26 30C-43 13 -32 -18 -17 -41Z','#f6a638')+
   p('M-21 -59H19L12 -39C25 -13 34 19 16 23L-28 24C-37 18 -31 -14 -13 -41Z','#ffdc7d')+
   p('M-22 -62L-19 -50H20L22 -62ZM-29 20Q-4 24 32 18L30 31H-30Z','#6d9b48')+
   p('M-26 -26H25Q32 -9 34 13H-34Q-31 -11 -26 -26Z',ivory)+
   p('M-3 9Q1 -10 20 -17Q22 0 3 3V9ZM-4 4Q-20 -1 -18 -12Q-3 -12 -4 4Z','#5db086')+
   p('M-19 -52L-22 -61L-13 -62L-7 -51Z','#acc85f')+l('M-28 20L-15 7M32 20L25 7','#d8a045',1.8),t?-112:-10)
}
// Train-themed outfit. The copper wave, nose, twin running lights and contrasting
// blue panel are painted at full scale, so they remain legible in the HUD portrait.
function railHead(model){
 const tails=pair(p('M128 139Q61 160 76 258Q90 320 60 355Q129 335 116 250Q124 291 115 318Q145 285 124 207L146 158Z',locks)+
    p('M85 205Q79 233 94 287Q106 318 71 337Q100 314 87 281Q71 230 85 205Z',sheen))
 const front=p('M94 182L97 87L286 87L290 179L272 156L264 125L251 153L210 150L206 131L201 153L178 151L172 125L169 152L137 149L130 138L129 151L112 153L113 199Z',hair)+
    pair(p('M111 157Q137 193 115 240L116 203Q114 222 104 233Q118 201 104 166ZM152 120L152 149L147 154Z','#4f373a')+
       p('M135 123Q139 146 144 155L139 149ZM156 113Q158 133 164 154L160 152Z','#ffccbb'))
 const shell=p('M91 112C72 96 63 24 92 3Q117 -21 191 -24Q274 -21 297 5C317 25 312 98 291 113Q207 84 91 112Z','#c3c0c5')+
    p('M92 109C73 91 64 24 92 3Q117 -21 191 -24Q274 -21 297 5C317 25 312 92 291 110Q207 80 92 109Z','url(#sleeves)')+
    p('M127 -13Q192 -35 255 -13L240 36Q189 25 144 36Z','#1d508e')+
    pair(p('M121 -10L131 -14L150 36L76 60L75 49L135 30Z','#a85742')+
      p('M87 23L116 7L124 25L93 35Z','#f6c955')+
      p('M93 23L115 11L117 20L96 28Z','#fff1ab')+
      glint(108,18,7))+
    p('M134 -10Q192 -27 250 -10L236 1Q191 -8 148 1Z','#182337')+
    l('M143 -9Q190 -21 241 -9','#8fc8db',2.5)+
    p('M86 82Q176 43 301 78Q301 95 291 110Q192 80 91 109Z','#c5b9b0','opacity=".34"')
 return {back:tails+oval(192,139,98,78,locks),front:model.front+front+shell}
}
function railDress(){
 const shape='M152 268L178 257H206L232 268L226 336L268 449Q192 465 116 449L158 336Z'
 return p(shape,'url(#sleeves)')+
    pair(p('M169 343L137 451L150 452Z','#d8cdc0')+
      p('M174 259L163 265L173 336L184 335Z','#9f5144'))+
    l('M158 336Q192 340 226 336','#9f5144',7)+
    p('M175 245Q192 253 209 245L214 264L204 336L217 456H167L180 336L170 264Z','#265695')+
    l('M175 260Q192 264 209 260','#193971',3.5)+
    l('M117 446Q192 461 267 446','#23558f',4.5)+glint(192,279,7)
}
function training(){
 const color='#263a72',fold='#19284c'
 const trouser=pair(p('M151 345H192V412L181 534H149L142 423Z',color)+
    p('M152 407L170 445L150 431ZM174 478L164 511L180 499L181 479Z',fold)+
    l('M151 365L149 435L154 525M156 365L154 434L159 525',ivory,2.5)+
    p('M149 522L182 525L181 537Q187 548 181 558H139Q136 550 148 542L157 535Z',ivory)+
    l('M142 554H181M157 541L169 547L177 542','#bdcde3',2.9))
 const top=p('M150 267L178 254Q192 263 206 254L234 267L245 319L235 355L239 370Q192 382 145 370L149 355L139 319Z',color)+
   p('M165 257L173 251Q192 261 211 251L224 257L192 299Z',ivory)+
   pair(p('M152 269Q165 246 177 255L192 299L170 272L153 279Z',fold)+
      l('M156 271Q171 254 192 299M143 362L159 363',ivory,2.2))+
   l('M192 298L192 374','#f7f6f6',3)+l('M192 301V311','#dce4f2',5.4)+
   p('M148 352Q185 367 237 355L239 369Q193 382 145 370Z',fold)+
   l('M150 358L167 337M232 358L219 337',fold,2)
 const name=at(214,313,p('M-14 -24H14V24H-14Z','#fffef3')+
   l('M-11 -14H-4M-8 -20V-6M-11 -5L-5 -8M-4 -7Q-1 -9 -1 -19H9M-1 -14L9 -14Q8 -8 1 -5M2 -13Q4 -8 10 -5M-7 4Q-6 17 -10 20M0 5V18M8 4V20','#253049',2.3),-6)
 return trouser+top+name
}
function guideDress(){
 const sk='M155 331H229L255 415Q201 428 127 415Z'
 const blazer='M146 268L170 257L192 307L214 257L238 268Q229 313 237 353L202 361L192 339L182 361L147 353Q154 305 146 268Z'
 const lapel='M152 267L166 256L176 259L192 307L165 283L169 278Z'
 const crest=at(217,301,
   p('M-7 -7L0 -5L7 -7V2Q6 8 0 11Q-7 8 -7 2Z','#353756','stroke="#d9ba77" stroke-width="1.4"')+
   l('M-4 4L0 -3L4 4M-2 1L2 1M-6 -10Q0 -15 6 -10M-8 -1Q-14 4 -3 10M8 -1Q14 4 3 10','#f1d18d',1.35)+stud(0,-12,1.5))
 return p(sk,'url(#tartan)')+mul(8,i=>p('M'+(161+i*9)+' 344L'+(132+i*15)+' 413l8 1Z','#19182d','opacity=".35"'))+
   p('M152 267L173 255H211L232 267L230 321L237 365Q198 382 147 365L155 321Z',ivory)+
   p('M178 263L204 263L198 276L205 303L193 318L183 305L188 276Z','#242849')+
   l('M181 266L197 271M187 276L197 276M187 298L200 291M188 303L202 296','#696f82',1.4)+
   p(blazer,'url(#vest)')+pair(p(lapel,'url(#tartan)')+
     l('M165 258L192 309','#994739',1.2)+p('M172 252L192 262L181 277L163 261Z',ivory))+
   mul(3,i=>stud(192,311+i*12,2.6))+crest
}
function guideRibbon(){
 return at(119,110,
   p('M-8 -15C-5 -7 16 -12 20 -6L19 2Q4 2 -8 10Z','#30182c')+
   p('M-6 -13L17 -8L16 -1L-8 7Z','url(#tartan)')+
   p('M-8 2L10 1L18 10L-9 9Z','url(#tartan)')+stud(-5,0,2),-48)
}
function gardeners(h,t){
 const wear={tone:h?'#f5d6df':'#deedfa',trim:h?'':'#adcade',cuff:h?'#fff3f3':'#edf7ff'}
 if(t===2){
   const toward=h?1:-1
   const hip=arm(toward,[192+77*toward,311],[192+44*toward,335],{...wear,angle:-116*toward})
   const high=arm(-toward,[192-97*toward,237],[192-137*toward,166],{...wear,hand:'palm',angle:-22*toward})
   return {behind:high.upper+high.lower+high.hand+hip.upper,front:hip.lower+hip.hand}
 }
 // Anchor every sleeve at the near edge of the prop. Render both sleeves
 // below the object, then only the fingers that curl round its silhouette.
 const left=h?
   arm(-1,[136,342],t?[210,351]:[203,371],wear):
   arm(-1,t?[94,303]:[92,322],t?[82,345]:[102,344],wear)
 const right=h?
   arm(1,t?[266,290]:[273,322],t?[279,289]:[254,311],wear):
   arm(1,t?[224,351]:[244,355],t?[153,335]:[185,347],wear)
 const prop=h?can(t):pouch(t)
 const handle=t?at(295,297,gripAtHandle(),42):at(238,303,gripAtHandle(),-7)
 const under=(x,y,a)=>at(x,y,
   p('M-15 -6Q-11 -12 4 -8L17 -6L13 5Q-9 14 -16 6Z',skin)+
   mul(3,i=>l('M'+(4+i*2.2)+' '+(-5+i*5)+'l13 '+(-1-1.5*i),shadow,6.1)+
            l('M'+(4+i*2.2)+' '+(-5+i*5)+'l13 '+(-1-1.5*i),skin,5.1))+
   l('M-5 -1L6 -11',shadow,8)+l('M-5 -1L6 -11',skin,7),a)
 const support=h?
    (t?under(225,348,-1):under(218,374,16)):
    (t?under(90,357,28):under(112,345,4))
 const pinch=h?handle:
    (t?at(141,330,g('scale(-1 1)',under(0,0,15))):at(173,346,g('scale(-1 1)',under(0,0,-9))))
 return {behind:left.upper+right.upper,front:left.lower+right.lower+prop+support+pinch}
}
function gripAtHandle(){
 return p('M-11 -2Q-11 -16 -2 -16Q12 -20 16 -9L16 1Q1 8 -11 -2Z',skin)+
  mul(4,i=>at(i*5.5-8,-1,
    l('M0 -6V5',shadow,6.6)+l('M0 -7V5',skin,5.8)))+
  l('M11 -8Q4 -14 -5 -9',shadow,7.5)+l('M11 -8Q4 -14 -5 -9',skin,6.3)
}
function gestures(kind,h,t,tone){
 if(kind==='bloom')return gardeners(h,t)
 let a,b,between=''
 if(kind==='conductor'){
   const coat={tone:'url(#sleeves)',cuff:'#28589b'}
   a=t?arm(-1,[80,252],[76,172],{...coat,hand:'palm',angle:23}):
     arm(-1,[121,328],[161,348],{...coat,angle:70})
   b=arm(1,[256,324],[224,343],{...coat,angle:-115})
 }else if(kind==='guide'){
   const coat={tone:'url(#sleeves)',cuff:ivory}
   a=t?arm(-1,[99,276],[60,252],{...coat,hand:'point',angle:-68,flip:true}):
     arm(-1,[125,325],[165,345],{...coat,angle:71})
   b=arm(1,[252,330],[227,301],{...coat,angle:-55})
   between=g('translate(209 237) rotate(-8) scale(.93) translate(-192 -297)',mic().replace('url(#steel)','#201f26').replace('#ec76be','#393943').replace('#47658e','#1a1b24').replace('#90badd','#46424c'))
 }else if(kind==='eat'){
   const wear={tone:'#263a72',cuff:'#19284c',trim:ivory,hand:t?'palm':'grip'}
   a=arm(-1,t?[102,287]:[102,303],t?[90,223]:[124,249],{...wear,angle:t?-23:12})
   b=arm(1,t?[282,287]:[282,303],t?[294,223]:[260,249],{...wear,angle:t?23:-12})
 }else if(kind==='stamp'){
   const shirt={tone:'url(#sleeves)'}
   a=arm(-1,t?[95,294]:[101,310],t?[131,222]:[122,237],{...shirt,hand:'call',angle:t?8:0})
   b=arm(1,[252,323],[252,380],{...shirt,angle:176})
 }else if(kind==='host'){
   a=arm(-1,[134,339],[185,345],{tone:skin,bare:true,cuff:'',angle:82,flip:true})
   b=arm(1,[247,353],[204,370],{tone:skin,bare:true,cuff:'',angle:-78,flip:false})
   between=mic()
 }else if(kind==='air'){
   const jacket={tone:'#2a405f',cuff:'#3d5670'}
   a=!h&&t===2?arm(-1,[105,315],[88,264],{...jacket,hand:'palm',angle:-30}):
     arm(-1,[138,332],[164,335],{...jacket,angle:48})
   b=h&&t===1?arm(1,[283,251],[330,232],{...jacket,hand:'slap',flip:false,angle:-12}):
     h&&t===2?arm(1,[279,315],[296,264],{...jacket,hand:'palm',angle:30}):
     arm(1,[247,323],[221,335],{...jacket,angle:-26})
 }else{
   const suit={tone,cuff:tone,trim:ivory}
   const sign=h?1:-1
   const inner=arm(sign,[192+sign*66,290],[192+sign*89,278],{...suit,angle:sign*90})
   const outer=arm(-sign,[192-sign*(t?73:56),t?322:329],[192-sign*(t?106:94),t?274:347],{...suit,angle:-sign*(t?23:123)})
   return {behind:inner.upper+inner.lower+inner.hand+outer.upper,front:outer.lower+outer.hand}
 }
 return {behind:a.upper+b.upper,front:a.lower+b.lower+between+a.hand+b.hand}
}
window.castSVG=function(kind,pose=0){
 if(!/^(conductor|eat|guide|stamp|host|(air|run|bloom)[HR])$/.test(kind))throw Error('Unknown character '+kind)
 const role=kind.replace(/[HR]$/,''),h=!kind.endsWith('R'),t=Number(pose)
 const air=role==='air',stamp=role==='stamp',host=role==='host',bloom=role==='bloom',run=role==='run'
 const rail=role==='conductor',eat=role==='eat',guide=role==='guide'
 const expr=eat?(t?'bite':'chew'):guide&&t?'chat':rail&&t?'wink':t===2?(air?'chat':'laugh'):!t?(air&&h?'rest':'smile'):air&&h?'shout':stamp?'stamp':!h?'laugh':host?'wink':'smile'
 const model=hiyuka(h?expr:'smile')
 let back,front
 if(!h)({back,front}=remiHead(expr,role,t))
 else if(rail)({back,front}=railHead(model))
 else if(host){
   const special=hostess()
   back=special.back
   front=model.front+special.front
 }else{
   if(stamp){back=model.long;front=model.front+model.side+model.fringe}
   else ({back,front}=shortHair(model,role))
 }
 if(guide)front+=guideRibbon()
 if(bloom&&!h)front+=recitalClip(false)
 const tilt=rail||eat?0:guide?(t?-6:-1):run?(h?-1:1)*(t?5:8):air?(h?1:-1)*(t===1?(h?6:-6):t===2?2:5):bloom?(h?-1:1)*(t===2?7:t?6:1):stamp?(t?7:2):t?-5:1
 const rotate=art=>g('rotate('+tilt+' 192 250)',art)
 const tone=h?'#233967':'#1083d4',fold=h?'#17294e':'#1756a1'
 const outfit=run?tracksuit(h,t,tone,fold):eat?training():legs(host,'#29334d')+(rail?railDress():guide?guideDress():host?hostDress():bloom?recital(h):uniform(stamp))
 const arms=gestures(role,h,t,tone)
 const neck=p('M178 233L176 270Q192 283 208 270L206 233Z',skin)+p('M178 244L177 255Q193 262 207 256L206 244Z',shadow)
 const body=rotate(back)+neck+arms.behind+outfit+rotate(front)+arms.front
 return '<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1240" viewBox="0 -40 384 620">'+model.defs+cloth+'</defs>'+body+'</svg>'
}

// 20歳 & 7周年. Use separate garment layers so the approved expressions, finger
// curves and dinosaur jaw angles continue to come from the original wardrobe.
const black='#231b2c'
const festivalDefs=grad('celebrationRed',['#bd1c29','#ff5f36','#ed3035','#ff8747','#c42124'])+
 grad('celebrationMint',['#133e91','#499ff6','#2677ef','#82c9ff','#275db0'])+
 grad('crownGold',['#bc791b','#ffe991','#df9b2c','#fff3b9','#cc8a26'])+
 grad('hoodie',['#cd2940','#f85268','#ff7580','#f94560','#c52236'])+
 grad('cap',['#19181b','#504948','#25242a','#19191e'])+
 grad('visor',['#16171b','#474448','#25242a','#17171a'])+
 grad('hoodBlack',['#17161a','#25232a','#222128','#131216'])
function outerSVG(content){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="768" height="1240" viewBox="0 -40 384 620">'+content+'</svg>'
}
function sparkStar(x,y,r,color,trim='#fff5cb'){
 const star=mul(10,i=>{
   const a=(i*.2-.5)*Math.PI,k=r*(i%2?.51:1)
   return (i?'L':'M')+(Math.cos(a)*k).toFixed(2)+' '+(Math.sin(a)*k).toFixed(2)
 })
 return at(x,y,p(star+'Z',color,'stroke="'+trim+'" stroke-linejoin="round" stroke-width="1.15"'))
}
function seven(x,y,s){
 return at(x,y,g('scale('+s+')',
   p('M-9 -10H9V-5L0 12H-7L2 -5H-9Z','url(#crownGold)','stroke="#ac642c" stroke-width=".9"')+
   l('M-7 -8H6',ivory,1.7)+glint(7,-7,4)))
}
function crabBadge(){
 const side=p('M-8 1L-16 -5Q-25 -10 -20 -20L-14 -13L-11 -21Q-4 -17 -11 -8L-6 -4Z','#ff654f','stroke="#bc2535" stroke-width="1.3"')+
   l('M-12 1L-19 4M-11 5L-18 10M-9 8L-13 14','#dc3540',2.7)+
   l('M-19 -11L-17 -9','#ffce98',2)
 return side+g('scale(-1 1)',side)+
   oval(0,2,14,10,'#c32039')+oval(0,1,13.7,9,'#ff6055')+
   dot(-5,-3,3,ivory)+dot(5,-3,3,ivory)+dot(-5,-3,1.8,black)+dot(5,-3,1.8,black)+
   l('M-3 2Q0 6 3 2',black,1.7)+glint(6,3,2.9)
}
function dinoPatch(){
 return p('M-12 11Q-22 0 -17 -4L-7 0L-11 -10L-4 -9L-2 -17L4 -12L11 -17L12 -9L16 -8L14 1Z','#fa936b')+
    p('M-24 -2Q-8 12 -8 -4Q-7 -14 6 -12Q15 -11 15 -4Q27 0 18 7L9 8L12 15L-7 16Q-20 13 -24 -2Z','#62d1ac','stroke="#297d86" stroke-width="1.5"')+
    p('M-2 14Q-5 9 4 7L10 15Z','#fff1c4')+dot(6,-6,3,ivory)+dot(6,-6,1.9,black)+
    l('M6 0Q14 4 19 1','#257373',1.7)
}
// Cover wardrobe from AKB PRODUCER / Phrase 2 - chatgpt / assets/v3/avatars/illustrator.
// 夢のポップスター · M8 君はペガサス. The groups retain their Illustrator layer IDs.
// 07-Hiyuka Sakagawa.svg, wear_u75_pegasus_4 and accessory_u75_pegasus_4.
// 10-Remi Tokunaga.svg, wear_u75_pegasus_1 and accessory_u75_pegasus_1.
// These are self-contained copies. No external requests or changes to PRODUCER files.
const pegasus={
 hiyuka:{
   wingsAndTrain:'<g id="wear_u75_pegasus_4__wingsAndTrain" transform="matrix(1 0 0 1.00154 192 273.13694)"><path d="M-35 42L34 41L69 198Q45 207 26 183L8 109H-6L-25 187Q-41 202 -66 194Z" fill="#823446"/><path d="M-62 191Q0 204 62 191" fill="none" stroke="#d5ad65" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>',
   thighL:'<g id="wear_u75_pegasus_4__thighL"><path fill="#f8d6ca" fill-rule="evenodd" d="M158.01,381.86L158.41,464.48A11 11 0 0 0 180.39,465.17L185.99,382.75A14 14 0 0 0 158.01,381.86Z"/></g>',
   shinL:'<g id="wear_u75_pegasus_4__shinL"><path fill="#f8d6ca" fill-rule="evenodd" d="M158.41,464.48L159.00,540.75A8 8 0 0 0 175.00,541.25L180.39,465.17A11 11 0 0 0 158.41,464.48Z"/></g>',
   footwearL:'<g id="wear_u75_pegasus_4__footwearL"><path fill="#302b38" fill-rule="evenodd" d="M158.11,461.29L156.71,540.68A10.3 10.3 0 0 0 177.29,541.32L180.89,462.01A11.4 11.4 0 0 0 158.11,461.29Z"/><path fill="#302b38" fill-rule="evenodd" d="M158.00570370531622 461.29024990678096L157.91570370531622 464.146763506781Q169.41 466.5089136 180.90429629468377 464.87106369321907L180.99429629468378 462.01455009321904Z"/><g transform="translate(167 541) scale(-1 1)"><path fill="#302b38" fill-rule="evenodd" d="M-11 -7Q0 -13 12 -5Q14 .5 20 3.7Q28 6 26 13Q23 18 -11.5 15.5Q-15 10 -11 -7Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-13 12Q5 16 26 10L26 14Q21 20 -12 16Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-9 -3Q0 .5 12 -4L14 -.5Q3 4 -9 .7Z"/><ellipse cx="8" cy="-1" rx="1.6" ry="1.7" fill="#d5ad65"/><path fill="#fffcf4" fill-rule="evenodd" d="M12 6Q18 4 22 7Q17 6 13 7.5Z"/></g></g>',
   thighR:'<g id="wear_u75_pegasus_4__thighR"><path fill="#f8d6ca" fill-rule="evenodd" d="M198.01,382.75L203.61,465.17A11 11 0 0 0 225.59,464.48L225.99,381.86A14 14 0 0 0 198.01,382.75Z"/></g>',
   shinR:'<g id="wear_u75_pegasus_4__shinR"><path fill="#f8d6ca" fill-rule="evenodd" d="M203.61,465.17L209.00,541.25A8 8 0 0 0 225.00,540.75L225.59,464.48A11 11 0 0 0 203.61,465.17Z"/></g>',
   footwearR:'<g id="wear_u75_pegasus_4__footwearR"><path fill="#302b38" fill-rule="evenodd" d="M203.11,462.01L206.71,541.32A10.3 10.3 0 0 0 227.29,540.68L225.89,461.29A11.4 11.4 0 0 0 203.11,462.01Z"/><path fill="#302b38" fill-rule="evenodd" d="M203.00570370531622 462.01455009321904L203.09570370531623 464.87106369321907Q214.59 466.5089136 226.08429629468378 464.146763506781L225.99429629468378 461.29024990678096Z"/><g transform="translate(217 541) scale(1 1)"><path fill="#302b38" fill-rule="evenodd" d="M-11 -7Q0 -13 12 -5Q14 .5 20 3.7Q28 6 26 13Q23 18 -11.5 15.5Q-15 10 -11 -7Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-13 12Q5 16 26 10L26 14Q21 20 -12 16Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-9 -3Q0 .5 12 -4L14 -.5Q3 4 -9 .7Z"/><ellipse cx="8" cy="-1" rx="1.6" ry="1.7" fill="#d5ad65"/><path fill="#fffcf4" fill-rule="evenodd" d="M12 6Q18 4 22 7Q17 6 13 7.5Z"/></g></g>',
   skirt:'<g id="wear_u75_pegasus_4__skirt" transform="matrix(1 0 0 1.00154 192 273.13694)"><path d="M-32 66Q0 73 32 66L46 124L7 132L0 111L-6 132L-46 124Z" fill="#543444"/><path d="M0 76L0 111M-42 121L-9 128M9 128L42 121" fill="none" stroke="#d5ad65" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 65L32 66L55 141L25 163L2 95L-25 155L-53 142Z" fill="#823446"/><path d="M-26 77L-43 136M26 76L45 138" fill="none" stroke="#d5ad65" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>',
   neck:'<g id="wear_u75_pegasus_4__neck"><path fill="#f8d6ca" fill-rule="evenodd" d="M178.50,236.14L178.00,273.14A14 14 0 0 0 206.00,273.14L205.50,236.14A13.5 13.5 0 0 0 178.50,236.14Z"/><g transform="matrix(1 0 0 1.00154 192 273.13694)"><path fill="#f8d6ca" fill-rule="evenodd" d="M-12 -17Q-13 -9 -20 -6Q-31 -3 -37 2L-39 14Q-35 21 -34 29H34Q35 21 39 14L37 2Q31 -3 20 -6Q13 -9 12 -17Z"/></g></g>',
   bodice:'<g id="wear_u75_pegasus_4__bodice" transform="matrix(1 0 0 1.00154 192 273.13694)"><path d="M-36.00 -3.00L-18.00 -8.00L0.00 -2.00L17.00 -8.00L36.00 -3.00L42.00 18.00L33.00 72.00L-33.00 72.00L-42.00 18.00Z" fill="#823446"/><path d="M-17 -8L0 44L18 -8Q0 -2 -17 -8Z" fill="#fff9ef"/><path d="M-20 -5L-26 8L-17 13L-23 18L0 46L23 17L16 12L25 6L20 -5M0 46V70M-30 52l15 2M17 54l13 -3" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1" cy="51" r="2.1" fill="#d5ad65"/><circle cx="1" cy="63" r="2.1" fill="#d5ad65"/><path d="M-19 -8L0 0L-10 15L-27 -1ZM19 -8L0 0L10 15L27 -1Z" fill="#543444"/><path d="M-5 3L5 3L3 10L6 36L0 43L-5 36L-2 10Z" fill="#d5ad65"/><path d="M-34 67Q-2 71 34 67v8Q0 79 -34 75Z" fill="#543444"/><path d="M-8 66H8V76H-8Z" fill="#d5ad65"/><path d="M-5 68H5V73H-5Z" fill="#272734"/><g transform="translate(-24 25) scale(0.6)"><g transform="translate(0 0) scale(1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="0" cy="3" r="1.8" fill="#fff0a1"/></g></g><circle cx="-24" cy="25" r="1.8" fill="#d5ad65"/><g transform="translate(24 25) scale(0.6)"><g transform="translate(0 0) scale(1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="0" cy="3" r="1.8" fill="#fff0a1"/></g></g><circle cx="24" cy="25" r="1.8" fill="#d5ad65"/><path d="M-21 26Q0 41 22 25" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="26" r="2" fill="#d5ad65"/><path d="M-21 37Q0 52 22 36" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="37" r="2" fill="#d5ad65"/><path d="M-21 48Q0 63 22 47" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="48" r="2" fill="#d5ad65"/></g>',
   sleeveUpperL:'<g id="wear_u75_pegasus_4__sleeveUpperL"><path fill="#823446" fill-rule="evenodd" d="M172.5,267.1508Q144.24,272.60 141.12,287.27L133.98,326.65A11.8 11.8 0 0 0 157.06,331.56L166.55,292.68Z"/></g>',
   sleeveLowerL:'<g id="wear_u75_pegasus_4__sleeveLowerL"><path fill="#823446" fill-rule="evenodd" d="M133.84,327.46L130.22,362.50A10.5 10.5 0 0 0 151.02,365.42L157.21,330.74A11.8 11.8 0 0 0 133.84,327.46Z"/><path fill="#823446" fill-rule="evenodd" d="M130.6430837146341 361.66831932464066L129.3571242617631 370.8183962798128Q139.4578585629271 374.2379619096055 149.5585928640911 373.65752753939813L150.8445523169621 364.507450584226Z"/><path fill="#d5ad65" fill-rule="evenodd" d="M129.8704590991132 366.44729946725386L129.5030421125786 369.0616071687316Q139.7028032206168 372.4950901086203 149.902564328655 371.92857304850895L150.26998131518957 369.3142653470312Z"/></g>',
   sleeveUpperR:'<g id="wear_u75_pegasus_4__sleeveUpperR"><path fill="#823446" fill-rule="evenodd" d="M211.5,267.1508Q239.76,272.60 242.88,287.27L250.02,326.65A11.8 11.8 0 0 1 226.94,331.56L217.45,292.68Z"/></g>',
   sleeveLowerR:'<g id="wear_u75_pegasus_4__sleeveLowerR"><path fill="#823446" fill-rule="evenodd" d="M226.79,330.74L232.98,365.42A10.5 10.5 0 0 0 253.78,362.50L250.16,327.46A11.8 11.8 0 0 0 226.79,330.74Z"/><path fill="#823446" fill-rule="evenodd" d="M233.1554476830379 364.507450584226L234.4414071359089 373.65752753939813Q244.5421414370729 374.2379619096055 254.6428757382369 370.8183962798128L253.3569162853659 361.66831932464066Z"/><path fill="#d5ad65" fill-rule="evenodd" d="M233.73001868481043 369.3142653470312L234.097435671345 371.92857304850895Q244.2971967793832 372.4950901086203 254.4969578874214 369.0616071687316L254.1295409008868 366.44729946725386Z"/></g>',
   hat:'<g id="accessory_u75_pegasus_4" aria-label="夢のポップスター · M8 君はペガサス · 酒紅天鵝絨長騎裝"><g transform="translate(192 253.13693999999998) rotate(0) scale(1.045 1.025)"><g transform="translate(0 -182.15)"><g transform="translate(0 -2) scale(1.52)"><path d="M-48 1Q-35 0 -28 -6L-22 -27Q-18 -32 -5 -26Q13 -37 24 -26L29 -8Q40 -4 50 -11Q50 4 24 8Q-17 16 -48 4Z" fill="#823446"/><path d="M-26 -8Q0 -1 28 -11" fill="none" stroke="#dcb676" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 -11Q29 -32 45 -37Q40 -22 25 -10Z" fill="#543444"/></g></g></g></g>'
 },
 remi:{
   wingsAndTrain:'<g id="wear_u75_pegasus_1__wingsAndTrain" transform="matrix(1 0 0 0.9981800000000002 192 275.01998)"><path d="M-35 42L34 41L69 198Q45 207 26 183L8 109H-6L-25 187Q-41 202 -66 194Z" fill="#243769"/><path d="M-62 191Q0 204 62 191" fill="none" stroke="#d5ad65" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>',
   thighL:'<g id="wear_u75_pegasus_1__thighL"><path fill="#f8d3cb" fill-rule="evenodd" d="M158.01,383.38L158.41,465.20A11 11 0 0 0 180.39,465.90L185.99,384.27A14 14 0 0 0 158.01,383.38Z"/></g>',
   shinL:'<g id="wear_u75_pegasus_1__shinL"><path fill="#f8d3cb" fill-rule="evenodd" d="M158.41,465.20L159.00,540.75A8 8 0 0 0 175.00,541.25L180.39,465.90A11 11 0 0 0 158.41,465.20Z"/></g>',
   footwearL:'<g id="wear_u75_pegasus_1__footwearL"><path fill="#302b38" fill-rule="evenodd" d="M158.11,462.05L156.71,540.67A10.3 10.3 0 0 0 177.29,541.33L180.89,462.77A11.4 11.4 0 0 0 158.11,462.05Z"/><path fill="#302b38" fill-rule="evenodd" d="M158.00581423618223 462.0451586089495L157.91581423618226 464.87436980894955Q169.41 467.2400112 180.90418576381774 465.6056525910505L180.99418576381777 462.77644139105047Z"/><g transform="translate(167 541) scale(-1 1)"><path fill="#302b38" fill-rule="evenodd" d="M-11 -7Q0 -13 12 -5Q14 .5 20 3.7Q28 6 26 13Q23 18 -11.5 15.5Q-15 10 -11 -7Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-13 12Q5 16 26 10L26 14Q21 20 -12 16Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-9 -3Q0 .5 12 -4L14 -.5Q3 4 -9 .7Z"/><ellipse cx="8" cy="-1" rx="1.6" ry="1.7" fill="#d5ad65"/><path fill="#fffcf4" fill-rule="evenodd" d="M12 6Q18 4 22 7Q17 6 13 7.5Z"/></g></g>',
   thighR:'<g id="wear_u75_pegasus_1__thighR"><path fill="#f8d3cb" fill-rule="evenodd" d="M198.01,384.27L203.61,465.90A11 11 0 0 0 225.59,465.20L225.99,383.38A14 14 0 0 0 198.01,384.27Z"/></g>',
   shinR:'<g id="wear_u75_pegasus_1__shinR"><path fill="#f8d3cb" fill-rule="evenodd" d="M203.61,465.90L209.00,541.25A8 8 0 0 0 225.00,540.75L225.59,465.20A11 11 0 0 0 203.61,465.90Z"/></g>',
   footwearR:'<g id="wear_u75_pegasus_1__footwearR"><path fill="#302b38" fill-rule="evenodd" d="M203.11,462.77L206.71,541.33A10.3 10.3 0 0 0 227.29,540.67L225.89,462.05A11.4 11.4 0 0 0 203.11,462.77Z"/><path fill="#302b38" fill-rule="evenodd" d="M203.00581423618223 462.77644139105047L203.09581423618226 465.6056525910505Q214.59 467.2400112 226.08418576381774 464.87436980894955L225.99418576381777 462.0451586089495Z"/><g transform="translate(217 541) scale(1 1)"><path fill="#302b38" fill-rule="evenodd" d="M-11 -7Q0 -13 12 -5Q14 .5 20 3.7Q28 6 26 13Q23 18 -11.5 15.5Q-15 10 -11 -7Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-13 12Q5 16 26 10L26 14Q21 20 -12 16Z"/><path fill="#4a414b" fill-rule="evenodd" d="M-9 -3Q0 .5 12 -4L14 -.5Q3 4 -9 .7Z"/><ellipse cx="8" cy="-1" rx="1.6" ry="1.7" fill="#d5ad65"/><path fill="#fffcf4" fill-rule="evenodd" d="M12 6Q18 4 22 7Q17 6 13 7.5Z"/></g></g>',
   skirt:'<g id="wear_u75_pegasus_1__skirt" transform="matrix(1 0 0 0.9981800000000002 192 275.01998)"><path d="M-32 66Q0 73 32 66L46 124L7 132L0 111L-6 132L-46 124Z" fill="#354d93"/><path d="M0 76L0 111M-42 121L-9 128M9 128L42 121" fill="none" stroke="#d5ad65" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 65L32 66L55 141L25 163L2 95L-25 155L-53 142Z" fill="#243769"/><path d="M-26 77L-43 136M26 76L45 138" fill="none" stroke="#d5ad65" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>',
   neck:'<g id="wear_u75_pegasus_1__neck"><path fill="#f8d3cb" fill-rule="evenodd" d="M178.50,238.02L178.00,275.02A14 14 0 0 0 206.00,275.02L205.50,238.02A13.5 13.5 0 0 0 178.50,238.02Z"/><g transform="matrix(1 0 0 0.9981800000000002 192 275.01998)"><path fill="#f8d3cb" fill-rule="evenodd" d="M-12 -17Q-13 -9 -20 -6Q-31 -3 -37 2L-39 14Q-35 21 -34 29H34Q35 21 39 14L37 2Q31 -3 20 -6Q13 -9 12 -17Z"/></g></g>',
   bodice:'<g id="wear_u75_pegasus_1__bodice" transform="matrix(1 0 0 0.9981800000000002 192 275.01998)"><path d="M-36.00 -3.00L-18.00 -8.00L0.00 -2.00L17.00 -8.00L36.00 -3.00L42.00 18.00L33.00 72.00L-33.00 72.00L-42.00 18.00Z" fill="#243769"/><path d="M-17 -8L0 44L18 -8Q0 -2 -17 -8Z" fill="#fff9ef"/><path d="M-20 -5L-26 8L-17 13L-23 18L0 46L23 17L16 12L25 6L20 -5M0 46V70M-30 52l15 2M17 54l13 -3" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="1" cy="51" r="2.1" fill="#d5ad65"/><circle cx="1" cy="63" r="2.1" fill="#d5ad65"/><path d="M-19 -8L0 0L-10 15L-27 -1ZM19 -8L0 0L10 15L27 -1Z" fill="#354d93"/><path d="M-5 3L5 3L3 10L6 36L0 43L-5 36L-2 10Z" fill="#d5ad65"/><path d="M-34 67Q-2 71 34 67v8Q0 79 -34 75Z" fill="#354d93"/><path d="M-8 66H8V76H-8Z" fill="#d5ad65"/><path d="M-5 68H5V73H-5Z" fill="#272734"/><g transform="translate(-24 25) scale(0.6)"><g transform="translate(0 0) scale(1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="0" cy="3" r="1.8" fill="#fff0a1"/></g></g><circle cx="-24" cy="25" r="1.8" fill="#d5ad65"/><g transform="translate(24 25) scale(0.6)"><g transform="translate(0 0) scale(1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><g transform="scale(-1 1)"><path d="M0 4Q-1 -3 -8 -4Q-14 -5 -10 -10Q-6 -13 -5 -8Q-6 -6 -8 -8M-6 -4Q-7 1 -12 0M-3 -2Q-2 -8 -4 -11" fill="none" stroke="#e6bb58" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="0" cy="3" r="1.8" fill="#fff0a1"/></g></g><circle cx="24" cy="25" r="1.8" fill="#d5ad65"/><path d="M-21 26Q0 41 22 25" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="26" r="2" fill="#d5ad65"/><path d="M-21 37Q0 52 22 36" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="37" r="2" fill="#d5ad65"/><path d="M-21 48Q0 63 22 47" fill="none" stroke="#d5ad65" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-21" cy="48" r="2" fill="#d5ad65"/><path d="M-7 1L7 1L14 38L5 36L1 45L-12 38Z" fill="#fff8ed"/><circle cx="0" cy="3" r="3.7" fill="#bdc1c9"/><path d="M-15 23h-17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-23 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-29 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15 35h-17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-23 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-29 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15 47h-17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-17 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-23 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M-29 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 23h17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 23v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 35h17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 35v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 47h17" fill="none" stroke="#d5ad65" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/><path d="M29 47v5" fill="none" stroke="#d5ad65" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></g>',
   sleeveUpperL:'<g id="wear_u75_pegasus_1__sleeveUpperL"><path fill="#243769" fill-rule="evenodd" d="M172.5,269.00359999999995Q144.24,274.45 141.12,289.13L133.98,328.50A11.8 11.8 0 0 0 157.06,333.41L166.55,294.53Z"/></g>',
   sleeveLowerL:'<g id="wear_u75_pegasus_1__sleeveLowerL"><path fill="#243769" fill-rule="evenodd" d="M133.84,329.31L130.22,364.35A10.5 10.5 0 0 0 151.02,367.27L157.21,332.60A11.8 11.8 0 0 0 133.84,329.31Z"/><path fill="#243769" fill-rule="evenodd" d="M130.6430837146341 363.52111932464067L129.3571242617631 372.6711962798128Q139.4578585629271 376.0907619096055 149.5585928640911 375.51032753939813L150.8445523169621 366.360250584226Z"/><path fill="#d5ad65" fill-rule="evenodd" d="M129.8704590991132 368.30009946725386L129.5030421125786 370.9144071687316Q139.7028032206168 374.3478901086203 149.902564328655 373.78137304850895L150.26998131518957 371.1670653470312Z"/></g>',
   sleeveUpperR:'<g id="wear_u75_pegasus_1__sleeveUpperR"><path fill="#243769" fill-rule="evenodd" d="M211.5,269.00359999999995Q239.76,274.45 242.88,289.13L250.02,328.50A11.8 11.8 0 0 1 226.94,333.41L217.45,294.53Z"/></g>',
   sleeveLowerR:'<g id="wear_u75_pegasus_1__sleeveLowerR"><path fill="#243769" fill-rule="evenodd" d="M226.79,332.60L232.98,367.27A10.5 10.5 0 0 0 253.78,364.35L250.16,329.31A11.8 11.8 0 0 0 226.79,332.60Z"/><path fill="#243769" fill-rule="evenodd" d="M233.1554476830379 366.360250584226L234.4414071359089 375.51032753939813Q244.5421414370729 376.0907619096055 254.6428757382369 372.6711962798128L253.3569162853659 363.52111932464067Z"/><path fill="#d5ad65" fill-rule="evenodd" d="M233.73001868481043 371.1670653470312L234.097435671345 373.78137304850895Q244.2971967793832 374.3478901086203 254.4969578874214 370.9144071687316L254.1295409008868 368.30009946725386Z"/></g>',
   hat:'<g id="accessory_u75_pegasus_1" aria-label="夢のポップスター · M8 君はペガサス · 藏青金流蘇、白領巾長騎裝"><g transform="translate(192 255.01997999999998) rotate(0) scale(1.045 1.025)"><g transform="translate(0 -174.78)"><g transform="translate(0 -2) scale(1.52)"><path d="M-48 1Q-35 0 -28 -6L-22 -27Q-18 -32 -5 -26Q13 -37 24 -26L29 -8Q40 -4 50 -11Q50 4 24 8Q-17 16 -48 4Z" fill="#293c79"/><path d="M-26 -8Q0 -1 28 -11" fill="none" stroke="#dcb676" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M23 -11Q29 -32 45 -37Q40 -22 25 -10Z" fill="#354d93"/></g></g></g></g>'
 }
}
function ridingCoat(h){
 const d=h?pegasus.hiyuka:pegasus.remi
 // Keep the original gold hem on the two tails, clear of the gap between boots.
 const tails=d.wingsAndTrain.replace(/(<path d="([^"]+)" fill="#[^"]+"\/>)(<path [^>]+\/>)/,
   '$1<clipPath id="ridingHem"><path d="$2"/></clipPath><g clip-path="url(#ridingHem)">$3</g>')
 return tails+d.thighL+d.shinL+d.footwearL+d.thighR+d.shinR+d.footwearR+
   d.skirt+d.neck+d.bodice
}
// Move the two original sleeve panels around shoulder, elbow and wrist. Transform
// along the sleeve axis only, keeping its gold wrist band and width intact.
function fitPanel(art,from,to,a,b){
 const size=(u,v)=>Math.hypot(v[0]-u[0],v[1]-u[1])
 const angle=(u,v)=>Math.atan2(v[1]-u[1],v[0]-u[0])*180/Math.PI
 const ratio=size(a,b)/size(from,to)
 return at(...a,g('scale('+ratio+' 1) rotate('+(-angle(from,to))+') translate('+(-from[0])+' '+(-from[1])+')',art),angle(a,b))
}
function ridingSleeves(h,t){
 const d=h?pegasus.hiyuka:pegasus.remi
 const offset=h?0:1.8528
 const raw=h?window.hiyuPortrait({coat:'red',hand:100,jaw:-1,smile:true,layersOnly:true}):''
 let back='',front=''
 for(const side of [-1,1]){
   const k=side<0?'L':'R'
   const oldShoulder=[192+side*34,279.5+offset]
   const oldElbow=[192+side*46.48,329.105+offset]
   const oldWrist=[192+side*52.60338,372.67368+offset]
   const shoulder=[192+side*35,h?277:279]
   const elbow=h?[192+side*86.16,293.93]:side<0?[123,310]:t?[301,272]:[289,277]
   const wrist=h?[192+side*98.18793,232.08703]:side<0?[154,334]:t?[335,208]:[302,214]
   back+=fitPanel(d['sleeveUpper'+k],oldShoulder,oldElbow,shoulder,elbow)
   // The elbow cap belongs to the upper panel. Limit the lower one's overlap
   // when a raised forearm projects longer than the Illustrator rest pose.
   const clipId='elbow'+k
   const forearmAngle=Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])*180/Math.PI
   front+='<clipPath id="'+clipId+'"><rect x="-7" y="-22" width="106" height="44" transform="translate('+elbow.join(' ')+') rotate('+forearmAngle+')"/></clipPath>'+
     '<g clip-path="url(#'+clipId+')">'+fitPanel(d['sleeveLower'+k],oldElbow,oldWrist,elbow,wrist)+'</g>'
   if(h){
     // Take the original V hand at its original angle, leaving the old cuff out.
     const forearm=layer(raw,'forearm-and-v-'+k)
     front+=forearm.slice(0,forearm.indexOf('>')+1)+forearm.slice(forearm.indexOf('</g>')+4)
   }else{
     front+=side<0?at(...wrist,grip(),122):at(...wrist,g('scale(-1 1)',palm()),t?28:-2)
   }
 }
 return {back,front}
}
function townWear(){
 // The two emblems sit on the hoodie and the soft headband.
 const pants=pair(p('M155 353L192 364L190 411L182 528L161 533L150 435Z','#203954')+
    l('M157 384L156 435L165 524','#f9edd2',3)+
    p('M159 523L184 520L181 537Q184 548 181 558H140Q136 549 148 544L159 535Z',ivory)+
    l('M143 554H181M157 538L169 545L177 541','#d83250',3.5))
 const top=p('M139 275Q123 250 147 244L238 246Q259 260 242 281L235 348L240 368Q192 378 144 368L149 349Z','url(#hoodie)')+
   p('M140 250Q186 278 241 249L229 269Q191 285 153 267Z','#b51d3c')+
   pair(l('M179 268L175 292',ivory,2.4)+dot(175,292,2.9,'#ffda85'))+
   p('M163 326Q163 336 151 341L150 355Q192 361 234 355L233 341Q222 336 221 326Z','#d03551')+
   l('M164 329L154 342M220 329L230 342M146 364Q193 371 239 364','#ffd5ad',3)+
   at(192,310,g('scale(.91)',dinoPatch()))+sparkStar(216,296,5,ivory)
 return pants+top
}
function townBand(){
 return p('M92 127Q185 52 292 125L290 145Q188 74 92 146Z','#cc1d39')+
    p('M93 127Q187 58 291 126L291 138Q189 67 93 141Z','#fa5a54')+
    l('M98 129Q186 65 287 127','#ffe1a8',2.3)+
    at(117,110,g('scale(.99)',p('M-4 2Q-32 7 -39 26L-22 22L-13 33L6 4Z','#dd183e')+
      oval(0,0,23,21,ivory)+crabBadge()),-20)
}
// Appearance in the recording booth, based on the three supplied-link stills.
function boothCap(){
 const panel='M89 123C85 50 132 16 192 16C252 16 302 59 295 126Q194 84 89 123Z'
 const logo='M-40 5L-24 -22L-14 -22L-1 5H-11L-14 -1H-27L-31 5Z M-24 -8L-18 -8L-21 -16Z'
 const cans=pair(
   p('M105 116C83 115 74 139 75 164Q78 196 102 201Q114 198 114 187L113 131Z','#151419')+
   oval(90,162,17,34,'#535058')+oval(91,160,14,32,'#111114')+oval(88,161,11,25,'#383438')+
   oval(87,162,10,23,'#232024')+
   l('M99 118L93 135M97 189L101 198','#a7836e',2.2)+
   l('M95 120L91 129','#e03e30',4.1)+
   l('M83 146Q78 166 86 177','#787372',1.6))
 return p(panel,'url(#cap)')+pair(
    l('M185 16Q136 35 133 106M90 101Q105 80 125 71','#484348',1.45)+
    dot(117,72,3.2,'#111116')+l('M112 73Q116 79 120 74','#535055',1))+
   l('M191 20Q191 42 191 98','#100f15',2)+
   p('M96 114Q185 75 288 114L298 142Q189 111 85 143Z','#0e0e14')+
   p('M95 108Q188 71 289 108Q322 148 277 140Q191 119 106 141Q65 149 95 108Z','url(#visor)')+
   l('M87 127Q183 88 297 127M88 131Q183 96 296 131','#4e4747',1.35)+
   l('M90 121Q183 85 294 123','#141317',1.8)+
   at(192,73,p(logo,'#252327','stroke="#635c59" stroke-width="2.2" fill-rule="evenodd"')+
    l('M31 -17Q7 -23 6 -9Q6 6 32 2','#595450',10)+l('M31 -17Q7 -23 6 -9Q6 6 32 2','#222227',6))+
   l('M93 137C87 -23 296 -23 291 137','#161518',10)+
   l('M93 115C106 -17 277 -17 291 115','#595050',3)+cans+pair(l('M88 111L85 125','#c13838',4.2))+
   l('M86 190Q83 255 127 293Q148 320 135 378','#261f26',2.7)
}
function boothHair(){
 return pair(p('M100 114Q99 181 121 220L122 163L130 136Q141 154 140 192Q151 156 154 132L155 110Z',locks)+
    p('M121 129Q110 166 128 190Q120 173 121 129Z',sheen))+
   p('M126 110Q138 134 148 151L153 136L162 147L171 131L174 150L186 131L184 150Q200 145 202 128L205 145L212 135L227 151L224 126Q238 143 252 148L266 112Z',hair)+
   l('M155 121Q163 128 161 144M210 122L219 148M189 121L184 144',sheen,2)
}
function boothWear(){
 const pants=pair(p('M150 350L192 354V424L182 530H151L143 420Z','#282832')+
   p('M152 406L174 440L157 429L168 511Z','#1d1e25')+l('M149 370L148 446L154 524','#41434d',2)+
   p('M150 524L182 525V555H135Q130 545 150 537Z',ivory)+l('M136 549L182 551','#9696a2',2))
 return pants+
   p('M142 266Q130 234 158 232H228Q251 243 240 268L244 337L238 370Q192 383 146 370L140 337Z','url(#hoodBlack)')+
   pair(p('M140 272Q124 255 152 241L167 246Q169 261 194 280Z','#27252b')+
     l('M136 258Q155 248 189 281','#48444a',1.7)+
     p('M154 245Q160 258 194 279Q164 273 153 259Z','#101015')+
     l('M170 278L165 315','#141419',3.8)+l('M169 278L164 313','#424046',1.8)+
     p('M171 326H192V359L149 355L151 342Z','#19181d')+
     l('M173 327L150 346','#424046',1.8))+
   p('M145 359Q192 368 239 359L238 375Q192 386 146 375Z','#151419')
}
function otherArmChain(tower,t){
 let a,b,prop=''
 if(tower){
   const wear={tone:'#f15162',trim:'#ffa48b',cuff:'#c42244'}
   a=t?arm(-1,[100,274],[66,207],{...wear,angle:-15}):
       arm(-1,[117,326],[165,308],{...wear,angle:67})
   b=t?arm(1,[283,275],[299,214],{...wear,angle:18}):
       arm(1,[269,320],[309,300],{...wear,angle:78})
 }else{
   const kit={tone:'#25242a',cuff:'#161519'}
   a=t?arm(-1,[93,253],[54,206],{...kit,hand:'palm',angle:-18}):
       arm(-1,[121,334],[146,366],{...kit,angle:146})
   b=arm(1,t?[289,268]:[290,271],t?[309,204]:[306,203],{...kit,hand:'palm',angle:t?-16:-21,flip:false})
 }
 return {back:a.upper+b.upper,front:a.lower+b.lower+prop+a.hand+b.hand}
}
window.specialSVG=function specialSVG(kind,pose=0){
 if(!['birthdayH','birthdayR','tower','mc'].includes(kind))throw Error('Unknown special cast '+kind)
 const home=kind.startsWith('birthday'),h=kind!=='birthdayR',tower=kind==='tower',t=Number(pose)
 const mood=t?'laugh':kind==='mc'?'chat':'smile'
 const base=hiyuka(mood)
 const remi=h?null:remiHead(mood)
 const younger=tower?shortHair(base,'early'):null
 const back=home?(h?base.long:remi.back):tower?younger.back:oval(192,136,98,104,locks)+
   p('M111 131C77 194 177 189 116 285Q130 287 136 274L135 290Q197 251 170 146Z',locks)
 const arms=home?ridingSleeves(h,t):otherArmChain(tower,t)
 const outfit=home?ridingCoat(h):tower?townWear():boothWear()
 const accessory=home?(h?pegasus.hiyuka:pegasus.remi).hat:tower?townBand():boothCap()
 const face=tower?younger.front:!home?base.front+boothHair():h?base.front+base.side+base.fringe:remi.front
 const tilt=home?(h?(t?-3:0):(t?4:-1)):tower?(t?-4:0):(t?-6:0)
 const rotate=art=>g('rotate('+tilt+' 192 250)',art)
 const neck=p('M178 234L176 267Q192 280 208 267L206 234Z',skin)+p('M178 245L177 257Q193 262 207 256L206 245Z',shadow)
 const body=rotate(back)+(home?'':neck)+arms.back+outfit+rotate(face+accessory)+arms.front
 return outerSVG(base.defs+cloth+festivalDefs+'</defs>'+body)
}
// The full costume is indivisible: preserve every group and its source order,
// including hair accessories, shoulders, sleeves, waist, hands, and skirt.
window.crabSVG=function crabSVG(pose,dino=false){
 return outerSVG(window.hiyuPortrait({coat:dino?'mint':'red',hand:pose,jaw:dino?pose:-1,smile:true,grin:dino?pose/100:0,layersOnly:true}))
}

})()
