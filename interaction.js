let seated=-1,gesture=null,sleeping=-1,reaction=-1,mealTimer,visitor=null
const orders=[]
const actor=i=>i===2?visitor:state.people[i]
const sprite=i=>svg.querySelector('[data-person="'+i+'"]')
function worldPoint(e){
 const m=svg.getScreenCTM()
 return new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())
}
function invite(){
 const p=actor(state.who)
 const options=[138,-138,260,-260,0].map(dx=>p.x+dx).filter(x=>x>65&&x<worldW()-65)
 const x=options.find(x=>state.people.every(q=>Math.abs(q.x-x)>121))??clamp(p.x+90,65,worldW()-65)
 cameraX=(x+p.x)/2
 visitor={i:2,age:3,x,y:Math.max(365,p.y-6),hair:1,hairColor:5,eyes:2,outfit:3}
}
function serve(k){
 if(orders.length===3)orders.shift()
 const x=[845,901,792].find(x=>!orders.some(o=>Math.abs(o.x-x)<43&&Math.abs(o.y-256)<40))||840
 orders.push({kind:k,x,y:275})
}
function dishes(){
 if(loc!=='cafe')return ''
 return orders.map(({kind,x,y},i)=>`<g transform="translate(${x} ${y})" data-food="${i}" data-do="eat" class="hot">
 <rect x="-33" y="-44" width="66" height="63" fill="transparent"/>
 <ellipse rx="29" ry="8" fill="#fff9d9" stroke="#815342" stroke-width="2"/>
 ${kind==='bun'?lineArt('M-22 0Q-25 -24 0 -22Q20 -24 23 0Q0 7 -22 0','@gold')+path('M-14 -18Q-5 -13 -10 -6M0 -21Q9 -16 6 -8','none','#fff6bb',3):
 (kind==='soup'?lineArt('M-24 -13Q-18 8 0 3Q18 8 24 -13Z','#8ddacf')+'<ellipse cy="-13" rx="24" ry="7" fill="#f9a548" stroke="#fff" stroke-width="2"/>'+path('M-10 -14l4 2M6 -15l5 1','none','#63a153',4):
 path('M12 -23C34 -26 27 -5 13 -7','none','#fff3ed',5)+lineArt('M-16 -24L-13 -2Q0 4 13 -2L16 -24Z','#ed8198')+'<ellipse cy="-24" rx="16" ry="5" fill="#753b32" stroke="white" stroke-width="2"/>'+path('M0 -6Q-14 -17 0 -14Q14 -17 0 -6','white'))+path('M-7 -30q-6 -6 0 -14M5 -31q6 -8 0 -14','none','#fff9',2)}
 </g>`).join('')
}
function eat(index,i){
 orders.splice(index,1)
 reaction=i;clearTimeout(mealTimer);render()
 mealTimer=setTimeout(()=>{reaction=-1;if(!gesture)render()},1250)
}
function edge(g,t){
 if(gesture!==g||!g.drag)return
 const r=svg.getBoundingClientRect(),v=svg.viewBox.baseVal
 const delta=clamp((g.clientX-r.right+48)/48,0,1)-clamp((r.left+48-g.clientX)/48,0,1)
 if(delta&&!overview&&v.width<worldW()){
 cameraX=clamp(v.x+v.width/2+delta*Math.min(36,t-g.last)*.52,v.width/2,worldW()-v.width/2)
 updateCamera();carry(g)
 }
 g.last=t
 requestAnimationFrame(t=>edge(g,t))
}
function carry(g){
 const pt=worldPoint(g),p=g.food>=0?orders[g.food]:actor(g.person)
 const old=p.x
 p.x=clamp(pt.x+g.dx,g.food>=0?30:64,worldW()-(g.food>=0?30:64))
 p.y=clamp(pt.y+g.dy,g.food>=0?48:218,529)
 if(g.food>=0){
 svg.querySelector('[data-food="'+g.food+'"]').setAttribute('transform','translate('+p.x+' '+p.y+')')
 }else{
 const el=sprite(g.person)
 el.setAttribute('transform','translate('+p.x+' '+p.y+')')
 el.style.setProperty('--lean',clamp((old-p.x)*.64,-15,15)+'deg')
 el.querySelector('.footShadow')?.setAttribute('cy',Math.max(0,360-p.y)/1.2)
 }
 const bed=loc==='home'&&g.person>=0&&p.x<266&&p.y<473&&sleeping<0
 svg.querySelector('[data-do=bed]')?.classList.toggle('ready',bed)
}
svg.addEventListener('pointerdown',e=>{
 if(gesture||loc==='dress'||!e.isPrimary||e.button!==0)return
 const pt=worldPoint(e),v=svg.viewBox.baseVal,food=+(e.target.closest('[data-food]')?.dataset.food??-1)
 const person=+(e.target.closest('[data-person]')?.dataset.person??-1)
 const p=food>=0?orders[food]:actor(person)
 gesture={id:e.pointerId,x:e.clientX,y:e.clientY,person,food,action:e.target.closest('[data-do]')?.dataset.do,center:v.x+v.width/2,scale:1/svg.getScreenCTM().a,drag:false}
 if(p){
 target=null;cameraX=gesture.center
 if(person>=0&&person<2)state.who=person
 Object.assign(gesture,{from:{x:p.x,y:p.y},dx:p.x-pt.x,dy:p.y-pt.y,wasSeated:person>=0&&seated===person,wasAsleep:person>=0&&sleeping===person})
 }
 svg.setPointerCapture(e.pointerId)
})
svg.addEventListener('pointermove',e=>{
 const g=gesture
 if(!g||g.id!==e.pointerId)return
 g.clientX=e.clientX;g.clientY=e.clientY
 if(!g.drag){
 if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<7)return
 g.drag=true;svg.classList.add('dragging')
 if(g.from){
 if(g.wasSeated)seated=-1;
 if(g.wasAsleep){sleeping=-1;g.dx=clamp(g.dx,-38,38);g.dy=105}
 if(g.person>=0){render();const el=sprite(g.person);el.parentNode.append(el)}
 else svg.append(svg.querySelector('[data-food="'+g.food+'"]'))
 g.last=performance.now();requestAnimationFrame(t=>edge(g,t))
 }
 }
 if(g.from)carry(g)
 else if(!overview){cameraX=clamp(g.center-(e.clientX-g.x)*g.scale,0,worldW());updateCamera()}
})
function finishGesture(e,cancel=false){
 const g=gesture;if(!g||g.id!==e.pointerId)return
 gesture=null;svg.classList.remove('dragging')
 if(cancel){
 if(g.from)Object.assign(g.food>=0?orders[g.food]:actor(g.person),g.from)
 if(g.wasSeated)seated=g.person; if(g.wasAsleep)sleeping=g.person
 render();return
 }
 if(g.food>=0){
 const item=orders[g.food]
 if(!g.drag){eat(g.food,state.who);return}
 const recipient=[0,1,2].find(i=>{
 const p=actor(i)
 return p&&Math.abs(item.x-p.x)<66&&item.y<p.y+8&&item.y>p.y-245
 })
 if(recipient!==undefined){eat(g.food,recipient);return}
 if(item.x>748&&item.y<347){item.y=275;item.x=clamp(item.x,792,904)}
 else if(item.x<310&&item.y<343)item.y=302
 else item.y=clamp(item.y,385,520)
 render();return
 }
 if(g.person>=0){
 const p=actor(g.person)
 if(g.wasSeated&&!g.drag){seated=-1;p.y=448}
 else if(g.wasAsleep&&!g.drag){sleeping=-1;p.x=154;p.y=449}
 else if(g.drag){
 if(loc==='cafe'&&p.x>658&&p.x<839&&p.y<433&&seated<0&&p.age>=2){seated=g.person;p.x=717;p.y=398;cameraX=766}
 else if(loc==='home'&&p.x<266&&p.y<473&&sleeping<0){
 sleeping=g.person;p.x=125;p.y=355;cameraX=125
 }else p.y=clamp(p.y,350,513)
 }
 save();render()
 if(g.drag&&sleeping!==g.person&&seated!==g.person)sprite(g.person).classList.add('land')
 return
 }
 if(g.drag)return
 if(g.action){action(g.action);return}
 const pt=worldPoint(e);move(pt.x,pt.y)
}
svg.addEventListener('pointerup',e=>finishGesture(e))
svg.addEventListener('pointercancel',e=>finishGesture(e,true))
svg.addEventListener('lostpointercapture',e=>finishGesture(e,true))




