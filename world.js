const zone=(a,x,y,w,h)=>`<rect class="hot" data-do="${a}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`
const atlas=(y=0)=>`<image href="rooms.png" y="${y}" width="960" height="1120" preserveAspectRatio="none"/>`
function room(){
 if(loc==='cafe')return atlas(-560)+zone('food',0,48,330,365)+zone('food',730,160,230,210)+
 (order?`<g transform="translate(875 255)" data-do="eat" class="hot"><ellipse rx="29" ry="8" fill="#fff9d9" stroke="#815342"/>
 ${order==='bun'?path('M-22 0Q-25 -24 0 -22Q20 -24 23 0Q0 7 -22 0','@gold','#854024',2)+path('M-14 -18Q-5 -13 -10 -6M0 -21Q9 -16 6 -8','none','#fff6bb',3):
 path('M13 -18C39 -21 21 0 11 -6','none','white',4)+path('M-18 -20Q-18 7 0 2Q18 6 18 -20Z','@milk','#8b515d')+'<ellipse cy="-20" rx="18" ry="6" fill="'+(order==='soup'?'#ee9636':'#73382a')+'" stroke="white" stroke-width="2"/>'+path('M-7 -30q-6 -6 0 -14M5 -31q6 -8 0 -14','none','white',2)}
 </g>`:'')
 const overlay=(deg,d)=>deg?`<clipPath id="part${d.length}">${path(d,'white')}</clipPath><g clip-path="url(#part${d.length})" style="filter:hue-rotate(${deg}deg)">${atlas()}</g>`:''
 return atlas()+overlay([0,215,93][state.wall%3],'M0 0H960V320H828V131Q758 5 680 130V319H620V0H317V319H236V207H0Z')+overlay(state.room%2*270,'M0 225L186 225L239 284V350L0 398Z')+zone('bed',0,170,260,230)+zone('decor',664,60,200,315)
}
function town(){
 return '<image href="town.png" width="1600" height="560" preserveAspectRatio="none"/>'+
 zone('home',0,60,233,295)+zone('cafe',233,70,291,285)+zone('tree',524,0,265,365)+zone('secret',563,286,199,82)+zone('rink',789,138,395,225)+zone('tree',1184,60,65,240)+zone('ski',1249,130,158,207)+zone('home',1407,70,193,290)+
 `<g transform="translate(1360 460)" data-do="car" class="hot">
 <ellipse rx="110" ry="19" fill="url(#shadow)"/>
 ${path('M-91 -9Q-101 -46 -62 -49Q-50 -99 13 -92Q54 -92 66 -49Q97 -45 89 -10Z','@pink','#733345',3)}
 ${path('M-52 -52Q-44 -86 0 -83V-52ZM9 -83Q40 -84 55 -52H9Z','#63719e','#fff0da',3)}
 ${pair(()=>'<circle cx="54" cy="-11" r="19" fill="#3e2b47"/><circle cx="54" cy="-11" r="11" fill="url(#milk)"/><circle cx="54" cy="-11" r="6" fill="url(#pink)"/>'+path('M13 -41h12M77 -35h8','none','#fff5bc',6))}
 ${path('M-55 -80Q-18 -109 39 -85L47 -77Q26 -85 20 -81Q-5 -88 -55 -75Z','@milk','#998397')}
 </g>`+
 '<g pointer-events="none">'+Array.from({length:92},(_,j)=>`<circle class="flake" cx="${j*293%1600}" cy="${j*79%570-90}" r="${1+j%3}" fill="white" style="animation-delay:-${j%8}s"/>`).join('')+'</g>'
}
if(Math.abs(state.people[0].x-state.people[1].x)<195)cameraX=(state.people[0].x+state.people[1].x)/2
let order='',locations={town:state.people.map(({x,y})=>({x,y}))},previous='town'
function updateCamera(){
 const W=worldW(),r=svg.getBoundingClientRect(),dress=loc==='dress'
 let w=Math.min(W,560*r.width/r.height),center=cameraX??state.people[state.who].x
 if(overview)w=W
 if(dress){center=480;w=Math.min(960,w)}
 svg.setAttribute('viewBox',clamp(center-w/2,0,W-w)+' 0 '+w+' 560')
 $('#overview').classList.toggle('overview',overview)
}
function actors(){
 const ppl=state.people.map((p,i)=>({...p,i}))
 if(guest){let p=ppl[state.who];ppl.push({i:2,age:3,x:p.x+(p.x>worldW()-180?-120:120),y:p.y-6,hair:1,hairColor:5,eyes:2,outfit:3})}
 return ppl.sort((a,b)=>a.y-b.y).map(p=>girl(p,p.i,p.i===state.who)).join('')
}
function render(){
 coin()
 document.querySelectorAll('[data-emote]').forEach(b=>{
 const face=b.dataset.emote
 b.innerHTML='<svg viewBox="-64 -72 128 124">'+head(state.people[state.who],face)+'</svg>'
 })
 const dress=loc==='dress'
 $('#game').classList.toggle('dress',dress)
 for(let id of ['camera','nav','bottom'])$('#'+id).hidden=dress
 $('#place').textContent=({town:'Зимний район',home:'Дом',cafe:'Кафе',dress:'Примерочная'})[loc]
 $('#back').hidden=loc==='town'
 $('#back').textContent=dress?'Готово':'← В город'
 const body=dress?girl({...state.people[state.who],x:480,y:485},state.who,true):actors()
 svg.innerHTML=defs+(loc==='town'?town():room())+'<g id="actors">'+body+'</g>'
 updateCamera()
 document.querySelectorAll('[data-pick]').forEach((b,i)=>{
 b.classList.toggle('selected',i===state.who)
 b.innerHTML='<svg viewBox="-60 -72 120 124">'+head(state.people[i],'')+'</svg>'
 })
}
function go(next){
 if(loc!=='dress'){
 previous=loc
 locations[loc]=state.people.map(({x,y})=>({x,y}))
 }
 cameraX=null;overview=false;resetMotion();loc=next;mode='';panel.hidden=true;target=null;emotion=''
 if(next!=='dress')state.people.forEach((p,i)=>Object.assign(p,locations[next]?.[i]??{x:410+i*138,y:470+i*12}))
 if(next!=='dress'&&Math.abs(state.people[0].x-state.people[1].x)<195)cameraX=(state.people[0].x+state.people[1].x)/2
 render()
 if(next==='dress')open('wardrobe')
 if(next==='home')open('decor')
 if(next==='cafe')toast('Нажми на витрину или стол')
}
function resetMotion(){ski=false;gesture=null;svg.classList.remove('dragging')}
function position(i){
 const p=state.people[i],a=$('[data-person="'+i+'"]')
 if(!a)return
 a.setAttribute('transform','translate('+p.x+' '+p.y+')')
 const parent=a.parentNode
 const others=[...parent.children].filter(n=>n!==a)
 const next=others.find(n=>n.transform.baseVal[0].matrix.f>p.y)
 if(a.nextElementSibling!==(next||null))parent.insertBefore(a,next||null)
}
let last=0
function move(x,y){
 if(loc==='dress')return
 cameraX=null;target={x:clamp(x,65,worldW()-65),y:clamp(y,350,513)}
 last=performance.now();render()
 if(!anim)anim=requestAnimationFrame(step)
}
function step(t){
 anim=0;if(!target)return
 const p=state.people[state.who],dx=target.x-p.x,dy=target.y-p.y,d=Math.hypot(dx,dy)
 const speed=Math.min(40,Math.max(t-last,1))*(ski?.45:p.age===1?.115:.27);last=t
 if(d<=speed){Object.assign(p,target);target=null;save();render();return}
 p.x+=dx/d*speed;p.y+=dy/d*speed;position(state.who);updateCamera();anim=requestAnimationFrame(step)
}



