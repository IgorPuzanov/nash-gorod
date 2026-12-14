// Local coordinates in each rig are relative to the feet.
const colors=['#844433','#f8bc58','#bd8758','#494050','#fff4e5','#fa80ac','#bf83ec','#76bafb','#ed692c']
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
// Features are drawn in head space with the eyes just below centre.
const ink='#291928'
const lineArt=(d,c,w=1.85)=>path(d,c,ink,w)
function head(p,f){
 const n=p.hairColor||0,c=colors[n],dark=tint(c,-.39),light=tint(c,.33),bright=tint(c,.63),
 pony=p.hair===1, asleep=f==='sleep'||f==='tired',wide=f==='surprise'||f==='lift',
 skin=['#ffdfca','#edb289','#c78665'][p.skin||0],brow=wide?-6:0
 const eye=d=>{
 const iris=['#b36b45','#71bdf0','#5ab5a2'][p.eyes||0]
 return `<g transform="translate(0 ${brow})">${lineArt(p.brow?'M13 -13Q21 -25 32 -14Q34 -10 28 -12Q21 -16 16 -10Q11 -9 13 -13Z':'M12 -15Q13 -20 20 -17L31 -12Q35 -8 30 -8L15 -11Q11 -12 12 -15',dark,1.3)}</g>`+
 (asleep||f==='happy'||p.lids?path(f==='happy'?'M9 9Q19 -5 34 6L38 2':'M9 6Q21 17 34 6L38 8','none',ink,3):
 `<g class="blink">
 ${lineArt('M8 5C9 -3 22 -9 34 0C36 10 32 19 21 19Q8 19 8 5Z','#fffdfb',1.5)}
 <g class="gaze" style="--gaze:${d*2.2}px" transform="translate(-.5 1.7)">
 <ellipse cx="20" cy="5" rx="${wide?8:9.7}" ry="${wide?9:10.7}" fill="url(#iris${p.eyes||0})" stroke="${ink}" stroke-width="1.3"/>
 ${path('M12 9Q19 14 28 8Q23 19 15 13Z',tint(iris,.45))}
 <ellipse cx="20" cy="2" rx="6" ry="7.3" fill="#291d2e"/>
 <circle cx="${20-d*5}" cy="1" r="3.5" fill="white"/><circle cx="${20+d*4}" cy="10" r="1.6" fill="white"/></g>
 ${path('M7 7Q8 -9 29 -5Q34 -4 39 -7L36 -2L40 -3Q38 0 34 3C29 -2 16 -5 7 7',ink)}
 ${p.lashes?path('M32 -3L36 -10M28 -4L30 -11','none',ink,2):''}</g>`)
 }
 const loose= lineArt('M-49 9C-55 -16 -44 -49 -16 -53Q3 -62 20 -51C44 -50 58 -19 49 9L44 6Q45 -27 19 -30Q1 -28 -12 -24Q-39 -23 -43 8Z',c)+
 path('M-47 -16Q-36 -50 0 -48Q-11 -41 -22 -37Q-37 -31 -47 -16M20 -46Q45 -39 48 -13Q36 -33 20 -34Z',light)+
 lineArt('M5 -39C-12 -29 -18 -32 -30 -22C-49 -5 -31 14 -39 28Q-43 36 -34 38C-42 48 -60 37 -54 24C-67 13 -54 2 -54 -10C-54 -34 -24 -58 5 -48',c)+
 path('M-49 1Q-42 10 -47 20Q-53 29 -44 37Q-56 33 -51 23Q-60 16 -49 1M-53 -8Q-48 -36 -20 -42Q-43 -32 -53 -8',dark)+
 path('M-53 -13Q-49 -23 -34 -26L-40 -19L-36 -20L-42 -12Q-49 -13 -53 -8Z',light)+
 lineArt('M-8 -44C5 -62 42 -43 48 -22C63 5 38 12 51 26Q56 31 60 24Q61 41 43 43C27 44 26 32 33 27Q44 21 36 7C28 -9 39 -23 18 -29Q-6 -29 -8 -44',c)+
 path('M19 -33Q36 -33 36 -7Q40 -24 19 -33M50 -10Q53 1 43 14C39 22 46 30 53 30Q48 40 34 38Q26 36 37 27Q44 20 39 12Z',dark)+
 path('M-3 -44Q18 -58 41 -30Q27 -43 10 -41Q2 -40 -3 -44M35 -17Q41 -23 49 -21L52 -14L47 -16L49 -11Q41 -12 36 -8Z',light)+
 path('M-45 -20l5 -3M39 -16l5 -1M-12 -47Q-25 -46 -32 -40','none',bright,1.7)
 const tied=lineArt('M-46 5C-59 -68 53 -72 46 6Q39 -9 36 -21Q37 -15 30 -14Q25 -27 8 -30Q-4 -20 -27 -22Q-39 -19 -46 5Z',c)+
 path('M-40 -19Q-27 -45 4 -44Q-6 -36 -25 -33L-19 -36Q-35 -27 -40 -19M16 -44Q39 -36 42 -16Q33 -32 16 -34Z',light)+
 lineArt('M-35 -29Q-51 -9 -42 14Q-38 22 -47 23Q-55 15 -50 -7Q-48 -23 -35 -29',c)+
 lineArt('M30 -31Q51 -18 46 6Q43 16 49 17Q39 25 39 7Q42 -11 30 -31',c)+
 lineArt('M-13 -47C-33 -60 -9 -81 7 -71Q23 -82 35 -67Q52 -54 33 -40Q24 -31 15 -44Z',c)+
 path('M6 -65Q29 -82 37 -57Q26 -69 17 -62L21 -66Z',light)+
 `<g transform="translate(7 -47) rotate(9)">${pair(()=>lineArt('M0 0C21 -24 29 -12 26 4Q24 16 0 3Z','#ff95b5')+path('M5 0L19 -6L13 0L21 6Z','#cb5079')+path('M14 -10L19 -11','none','#fff0de',2))}<circle r="7" fill="#ffb1c4" stroke="${ink}" stroke-width="2"/></g>`
 return `<g stroke-linejoin="round" stroke-linecap="round">
 ${lineArt(pony?'M-42 20Q-58 -58 3 -53Q59 -47 42 26Q0 47 -42 20':'M-53 12C-63 -69 58 -75 51 13Q65 27 53 36Q56 48 37 46Q31 54 20 44L-19 44Q-36 58 -45 43Q-63 49 -57 29Z',dark)}
 ${pair(()=>lineArt('M41 2Q55 -4 51 12Q49 22 40 19',skin)+path('M44 10Q50 5 47 13','none','#d48a76',1.6))}
 ${lineArt('M-44 -1C-44 -57 43 -54 44 -3C45 7 46 17 39 26C23 46 -23 46 -39 26Q-47 16 -44 -1Z',skin,2.1)}
 ${path('M-42 0Q-29 -28 0 -25Q34 -28 42 3Q45 -39 0 -39Q-42 -37 -42 0','#da8a775e')}
 ${pair(d=>'<ellipse cx="30" cy="21" rx="14" ry="9" fill="url(#blush)"/>'+eye(d)+'<g fill="#b26857" opacity=".66"><circle cx="13" cy="20" r=".9"/><circle cx="18" cy="22" r=".8"/><circle cx="9" cy="23" r=".8"/></g>')}
 ${path('M-2 19Q0 16 2 19','none','#a85c52',1.5)}
 ${wide?lineArt('M-6 30Q-8 20 0 21Q7 21 6 30Z','#823444',1.6)+path('M-5 29Q0 24 5 29','#ff8e9e'):f==='happy'||f==='wave'||p.lips&&!asleep?lineArt('M-9 24Q0 26 9 24Q1 42 -9 24','#a43651',1.5)+path('M-6 25H6Q0 30 -6 25','#fff'):path('M-8 25Q0 35 8 25Q1 27 -8 25','#e65b76')+path('M-8 25Q0 30 8 25','none','#7e3645',1.5)}
 ${pony?tied:loose}</g>`
}

