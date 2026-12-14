function girl(p,i,active){
 const sitting=i<3&&loc==='cafe'&&seated===i,asleep=i<3&&loc==='home'&&sleeping===i, held=gesture?.drag&&gesture.person===i
 const f=held?'lift':asleep?'sleep':reaction===i?'happy':active?emotion:''
 const winter=p.outfit<2,suit=p.outfit===1,coat=['#ff9eb1','#c098ed','#fffaf1','#ffd3d4'][p.outfit],
 shade=['#d16885','#9561ca','#dac6ce','#da829b'][p.outfit],jeans=suit||p.outfit===3?'#c99ef0':'#8aaddc',
 crawl=p.age===1,baby=p.age===0,short=p.age===2,skin=['#ffdfca','#edb289','#c78665'][p.skin||0]
 const s=sitting?1:asleep?1:loc==='dress'?[2.22,2.1,1.94,1.85,1.78][p.age]:[.88,.9,.95,1.12,1.27][p.age]
 const neck=baby?-65:crawl?-54:short?-80:-99
 const leg=d=>`<g transform="rotate(${crawl?-81:0} 10 -50)"><g class="leg side${d}" style="--step:${d*12}px">
 ${lineArt('M0 -58L18 -56Q23 -42 21 -32L25 -15Q17 -9 2 -13L0 -38',jeans,2)}
 ${path('M2 -48L7 -43L6 -24L11 -17L22 -19L23 -15Q14 -12 3 -14Z',suit?'#ab78d4':'#6789bd')}
 ${path('M18 -45L19 -34L21 -25M6 -16L19 -17','none','#fff9',1.4)}
 ${lineArt(winter?'M3 -23Q14 -19 22 -23Q27 -21 24 -15L25 -10Q33 -6 28 -1Q24 2 4 0Q0 -4 3 -12Q0 -18 3 -23Z':'M3 -14Q9 -10 20 -15L22 -10Q32 -9 29 -1Q22 2 3 0Q1 -5 3 -14Z',p.shoes?'#bd7451':'#fff8ee',2)}
 ${path('M4 -4Q22 -2 29 -5L28 -1H4Z','#dfcedb',ink,1.1)}
 ${path(winter?'M3 -16Q14 -12 24 -16M5 -10L16 -9Q20 -13 25 -10':'M14 -12L20 -8M17 -13L23 -9','none',p.shoes?'#ffdfbf':'#bca7b0',1.6)}
 </g></g>`
 const arm=d=>`<g class="${f==='wave'&&d===1?'wave':'arm side'+d}">
 ${lineArt('M14 -88Q21 -96 26 -81L34 -56Q41 -50 37 -48Q37 -44 34 -45Q31 -41 29 -45Q26 -44 26 -48Q22 -46 24 -52L25 -57L15 -74Z',skin,1.8)}
 ${lineArt(winter?'M11 -96Q22 -102 28 -85Q34 -83 32 -77Q36 -76 35 -70Q40 -65 36 -60L37 -55Q30 -51 23 -53L22 -59Q18 -61 21 -69L13 -83Z':'M12 -96Q26 -97 30 -78L17 -73Z',coat,2)}
 ${winter?path('M19 -81Q26 -79 31 -84L32 -76Q27 -73 20 -74ZM22 -66Q31 -65 35 -70L37 -62Q30 -58 22 -59Z',suit?shade:'#784349')+path('M23 -59Q32 -58 36 -61','none',ink,1.25):''}
 ${path(winter?'M33 -58L34 -56M28 -58L29 -55':'M20 -77L27 -80','none',shade,1.6)}
 </g>`
 const torso=lineArt('M-16 -98Q0 -105 16 -98L21 -81Q24 -76 21 -69Q26 -65 22 -59L22 -51Q0 -46 -22 -51V-59Q-26 -65 -21 -69Q-24 -76 -21 -81Z',coat,2.1)+
 path('M-18 -83L-14 -64L-16 -57Q0 -52 22 -56V-51Q0 -47 -21 -52Z',shade)+
 (winter?path('M-21 -84Q0 -79 21 -84V-75Q0 -70 -21 -75ZM-22 -66Q0 -61 22 -66V-57Q0 -52 -22 -57Z',suit?'#ab77d4':'#784349')+
 path('M-19 -59l7 -7M19 -59l-7 -7','none',ink,2.5)+path('M-19 -60l7 -7M19 -60l-7 -7','none','#ffe5ed',1.4)+
 (p.unzip?lineArt('M-11 -93L-5 -49H5L11 -93Z','#fff9f1',1.6):path('M0 -94V-49','none',ink,2)+path('M0 -90V-49','none','#fff4dc',1)+lineArt('M-2 -82H2L3 -75H-3Z','#fcd381',1))+
 pair(()=>lineArt('M1 -96Q20 -114 29 -99Q34 -96 30 -92Q33 -87 26 -87Q26 -82 21 -85Q17 -79 13 -83Q8 -79 6 -85Q-1 -82 1 -96Z','#fff8ed',1.5)+path('M14 -84L14 -74','none','#fff',1.8)+'<circle cx="14" cy="-73" r="2.8" fill="#fff" stroke="#733a59"/>'):
 lineArt('M0 -68C-22 -81 -6 -86 0 -79C7 -86 22 -81 0 -68','#ff9cba',1.4))
 return `<g data-person="${i}" style="--direction:${target&&target.x<p.x?-1:1}" class="hot ${sitting?'sitting':''} ${active&&target?'walking':''} ${held?'held':''} ${asleep?'sleeping':''}" transform="translate(${p.x} ${p.y})" stroke-linecap="round" stroke-linejoin="round">
 ${asleep||sitting?'':'<ellipse class="footShadow" cy="3" rx="'+53*s+'" ry="'+11*s+'" fill="url(#shadow)"/>'}
 <g transform="scale(${s})"><g class="pose"><rect x="-46" y="${neck-91}" width="92" height="${91-neck}" fill="transparent"/>
 <g class="lift">${baby?lineArt('M-32 -64Q0 -88 32 -64Q37 -2 0 0Q-39 -4 -32 -64','#ffa3be')+path('M-30 -52L26 -26M30 -52L-26 -27','none','white',5):
 `<g transform="scale(1 ${short?.81:1}) translate(0 ${crawl?47:0})">${pair(leg)}${pair(arm)}${torso}</g>`}
 <g transform="translate(0 ${neck-37}) scale(${short?1.04:1})"><g class="nod">
 ${winter&&p.hood?'<ellipse rx="64" ry="63" fill="'+coat+'" stroke="'+ink+'" stroke-width="3"/>'+Array.from({length:27},(_,j)=>`<ellipse transform="rotate(${j*360/27})" cy="-57" rx="11" ry="12" fill="#fff8ed"/>`).join(''):''}
 ${head(p,f)}</g></g></g></g></g></g>`
}


