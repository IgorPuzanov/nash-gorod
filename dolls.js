// Local coordinates in each rig are relative to the feet.
const colors=['#994929','#ffca68','#bd8758','#494050','#fff4e5','#fa80ac','#bf83ec','#76bafb','#ed692c']
const pair=fn=>[-1,1].map(d=>`<g transform="scale(${d} 1)">${fn(d)}</g>`).join('')
const path=(d,c='none',s='none',w=1)=>`<path d="${d}" fill="${c.startsWith('@')?'url(#'+c.slice(1)+')':c}" stroke="${s}" stroke-width="${w}"/>`
function gradient(id,list,rad=false,vertical=false){
 const t=rad?'radialGradient':'linearGradient'
 return `<${t} id="${id}" ${rad?'cx=".44" cy=".36" r=".63"':vertical?'x2="0" y2="1"':''}>${list.map((c,i)=>`<stop offset="${i/(list.length-1)}" stop-color="${c}"/>`).join('')}</${t}>`
}
function tint(c,n){return '#'+c.slice(1).match(/../g).map(x=>Math.round(n<0?parseInt(x,16)*(1+n):255*n+parseInt(x,16)*(1-n)).toString(16).padStart(2,'0')).join('')}
const paints={jean:['#42588f','#829dd3','#b9d2f9','#8cabe0','#455d93'],plum:['#704293','#b571d7','#dfa8ff','#ce90ed','#874da7'],pink:['#b35172','#f694ac','#ffd1ce','#ff9bb2','#b95675'],truffle:['#502535','#87504b','#ac7161','#774139','#482534'],milk:['#b699b4','#ffe9db','#fffef9','#fff5ee','#d7b9c0'],boot:['#b29ba7','#ffebe1','#ffffff','#e4d1db'],chestnut:['#723c34','#cc8255','#f2bd87','#87493a'],gold:['#ed932b','#fff6a6','#ffbe49']}
const defs='<defs>'+Object.entries(paints).map(([k,v])=>gradient(k,v)).join('')+
 colors.map((c,i)=>gradient('hair'+i,[tint(c,-.53),c,tint(c,.49),c,tint(c,-.24),tint(c,-.53)],false,true)+gradient('lock'+i,[tint(c,-.55),c,tint(c,.29),c,tint(c,-.55)])).join('')+
 ['#ffdcc0','#dfa077','#ad6849'].map((c,i)=>gradient('skin'+i,[tint(c,.34),c,tint(c,-.03),tint(c,-.14)],true)).join('')+
 ['#af5421','#438bca','#43926e'].map((c,i)=>gradient('iris'+i,['#1d1022','#311b29',c,tint(c,.38)],false,true)).join('')+
 gradient('blush',['#ff6b6da8','#ff877000'],true)+gradient('shadow',['#52346f99','#58479600'],true)+'</defs>'
function head(p,f){
 const n=p.hairColor??0,h='@hair'+n,l='@lock'+n,edge=tint(colors[n],-.65),shine=tint(colors[n],.63),skin='@skin'+(p.skin||0)
 const pony=p.hair===1,closed=f==='happy'||f==='tired'||p.lids
 const eye=()=>path(p.brow?'M10 -12Q22 -23 34 -12Q22 -18 10 -10':'M11 -11Q20 -19 32 -13Q20 -15 11 -9',edge)+
 (closed?path(f==='happy'?'M10 7Q21 -7 33 5L37 2':'M10 5Q22 15 34 5L37 6','none','#3a1b26',3):
 `<g class="blink">${path('M8 5C9 -10 34 -12 34 5C35 21 9 23 8 5','#fffbef')}
 <ellipse cx="20" cy="5" rx="10.7" ry="13.1" fill="url(#iris${p.eyes||0})" stroke="#41202b" stroke-width="1.2"/>
 <ellipse cx="20" cy="3" rx="6.7" ry="9.4" fill="#241523"/>
 ${path('M8 5C8 -6 21 -12 32 -6L37 -9L35 -4L40 -5Q36 0 32 2C26 -8 13 -6 8 5','#351421')}
 ${p.lashes?path('M30 -4Q37 -4 39 -12M29 -5Q34 -9 33 -12','none','#371325',2):''}
 <circle cx="16" cy="0" r="4.5" fill="white"/><circle cx="25" cy="11" r="2.4" fill="white"/><circle cx="14" cy="12" r="1.4" fill="#ffd47e"/></g>`)
 return `${pony?path('M-8 -42Q-37 -95 -7 -75Q0 -89 8 -64Q33 -81 26 -63Q18 -54 8 -43Z',h,edge,1.4):''}
 ${path(pony?'M-47 13C-75 -82 70 -82 48 16Q0 59 -47 13':'M-52 39C-58 10 -68 -58 -4 -57Q55 -62 54 5Q55 36 49 46Q10 42 -47 45Z',l,edge,2)}
 ${pair(()=>'<ellipse cx="44" cy="12" rx="8" ry="10" fill="url(#skin'+(p.skin||0)+')" stroke="#b56a56"/><circle cx="46" cy="19" r="3" fill="url(#gold)"/>')}
 ${path('M-44 3C-45 -52 42 -54 44 -2C48 30 27 40 0 41Q-48 40 -44 3Z',skin,'#a95841',1.35)}
 ${pair(()=>'<ellipse cx="31" cy="21" rx="14" ry="9" fill="url(#blush)"/>'+path('M29 19l-2 3m6 -3l-2 3','none','#ef937e',1)+eye())}
 ${path('M-2 16Q0 19 2 16','none','#c8785c',1.4)}
 ${f==='surprise'?'<ellipse cy="26" rx="5" ry="6" fill="#6b2334"/>':f==='happy'||f==='wave'||p.lips?
 path('M-10 23Q0 25 10 23Q9 34 0 34Q-8 34 -10 23','#6e2338','#642133')+path('M-6 30Q0 26 6 30Q1 36 -6 30','#ff8082')+path('M-7 24Q0 28 7 24','#fff'):
 path(f==='tired'?'M-4 26q4 -4 8 0':'M-7 24Q0 30 7 23','none','#882d36',1.9)}
 ${path('M-46 15C-65 -32 -27 -64 12 -52C45 -50 55 -24 45 9Q40 -19 15 -33C0 -16 -33 -25 -46 15Z',h,edge,1.5)}
 ${pair(d=>(pony?'':path('M43 -20Q58 6 48 44L45 36L43 49Q30 47 27 40Q42 36 40 4Q40 -16 29 -27Z',l,edge,1.2))+
 path('M13 -47Q31 -46 41 -24M20 -48Q43 -41 46 -18M42 -21Q50 -2 45 24','none',shine,.85)+
 path('M41 -24l3 6 -2 -2 -1 5 -5 -10 3 2Z',shine))}
 ${path('M14 -45C-1 -56 -37 -48 -44 -10Q-39 -24 -18 -27Q4 -27 14 -45',h)}
 ${path('M11 -48Q-26 -52 -41 -18M7 -50Q-21 -49 -36 -27M-38 5Q-40 29 -37 36M12 -43Q6 -31 -15 -28M17 -46Q16 -31 38 -19','none',shine,1.3)}
 ${path('M-35 -31l4 -8 1 3 5 -7 1 4 6 -4 -4 8 -1 -2 -6 6 1 -4Z',shine)}
 ${pony?pair(()=>path('M0 -52C24 -76 29 -56 24 -45Q20 -41 0 -52Z','@pink','#9b435d',1.5)+path('M3 -52l12 -4 -5 4 7 4Z','#c04c75'))+'<circle cy="-52" r="7" fill="url(#pink)" stroke="#9b435d"/>':''}`
}


