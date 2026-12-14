function girl(p,i,active){
 const sitting=i<3&&loc==='cafe'&&seated===i,asleep=i<3&&loc==='home'&&sleeping===i, held=gesture?.drag&&gesture.person===i
 const f=held?'lift':asleep?'sleep':reaction===i?'happy':active?emotion:''
 const winter=p.outfit<2,suit=p.outfit===1,coat=['#ff9eb1','#c098ed','#fffaf1','#ffd3d4'][p.outfit],
 shade=['#d16885','#9561ca','#dac6ce','#da829b'][p.outfit],jeans=suit||p.outfit===3?'#c99ef0':'#8aaddc',
 crawl=p.age===1,baby=p.age===0,short=p.age===2,skin=['#ffdfca','#edb289','#c78665'][p.skin||0]
 const s=sitting?1:asleep?1:loc==='dress'?[2.22,2.1,1.94,1.85,1.78][p.age]:[.88,.9,.95,1.12,1.27][p.age]
 const neck=baby?-65:crawl?-54:short?-95:-117
 const o=p.outfit,b=o%2,file=o<2?'felt':'knit',mid=[411,853,395,852][o],k=.19
 const crop=(x,y,w,h)=>piece(x,y,w,h,(x-mid)*k,(y-1246)*k,k,file)
 const leg=d=>{
 const x=d>0?mid:mid-218,boot=[1080,1090,1120,1110][o]
 return `<g transform="rotate(${crawl?-65:0} 12 -49)"><g class="leg side${d}" style="--step:${12*d}px"><g transform="scale(${d} 1)">${crop(x,950,218,boot-949)}<g style="filter:${p.shoes?'sepia(.8) brightness(.55)':'none'}">${crop(x,boot,218,1254-boot)}</g></g></g></g>`
 }
 const arm=d=>`<g transform="translate(12 -10)"><g class="${f==='wave'&&d===1?'wave':'arm side'+d}"><g transform="rotate(-10 16 -91) scale(${b?1:-1} 1)">${piece(b?1069:22,678,156,393,b?3:-33,-101,.185,file)}</g></g></g>`
 const torso=crop([161,645,178,634][o],600,[461,414,438,432][o],356)+(winter&&p.unzip?path('M-8 -107L0 -55L9 -107Z','#fff2dc','#99604e',1):'')
 const gift=loc==='town'&&i===0&&!held&&!target&&!baby&&!f

 return `<g data-person="${i}" style="--direction:${target&&target.x<p.x?-1:1}" class="hot ${sitting?'sitting':''} ${active&&target?'walking':''} ${held?'held':''} ${asleep?'sleeping':''}" transform="translate(${p.x} ${p.y})" stroke-linecap="round" stroke-linejoin="round">
 ${asleep||sitting?'':'<ellipse class="footShadow" cy="3" rx="'+53*s+'" ry="'+11*s+'" fill="url(#shadow)"/>'}
 <g transform="scale(${s})"><g class="pose"><rect x="-55" y="${neck-91}" width="110" height="${91-neck}" fill="transparent"/>
 <g class="lift ${gift?'gift':''}">${baby?lineArt('M-32 -64Q0 -88 32 -64Q37 -2 0 0Q-39 -4 -32 -64','#ffa3be')+path('M-30 -52L26 -26M30 -52L-26 -27','none','white',5):
 `<g transform="scale(1 ${short?.81:1}) translate(0 ${crawl?47:0})">${pair(leg)}${torso}${pair(arm)}${gift?piece(480,151,274,225,-21,-80,.16,'knit'):''}</g>`}
 <g transform="translate(0 ${neck-(baby?22:short?16:21)}) scale(${short?1.04:1})"><g class="nod">
 ${winter&&p.hood?'<ellipse cy="-14" rx="54" ry="53" fill="'+coat+'" stroke="'+ink+'" stroke-width="3"/>'+Array.from({length:27},(_,j)=>`<ellipse transform="translate(0 -14) rotate(${j*360/27})" cy="-49" rx="11" ry="12" fill="#fff8ed"/>`).join(''):''}
 ${head(p,f)}</g></g></g></g></g></g>`
}





