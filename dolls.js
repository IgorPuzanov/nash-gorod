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
function piece(x,y,w,h,X,Y,k=.19,file='felt'){
 return `<svg pointer-events="none" overflow="hidden" x="${X}" y="${Y}" width="${w*k}" height="${h*k}" viewBox="${x} ${y} ${w} ${h}"><image href="${file}.png" width="1254" height="1254"/></svg>`
}
let maskIndex=0;function head(p,f){const uid="locks"+(++maskIndex)
 const b=p.hair===1,n=p.hairColor??0
 const img=b?piece(636,0,618,492,-41,-55):piece(0,0,622,600,-63,-50)
 const filter=['brightness(.55) saturate(1.6)','brightness(1.9) saturate(.72)','saturate(.55)','grayscale(1) brightness(.38)','grayscale(1) brightness(2.5)','hue-rotate(304deg) saturate(1.5)','hue-rotate(240deg)','hue-rotate(180deg)','saturate(2)'][n]
 const mask=b?'M-42 -55H78V40H-42Z M-26 8Q-21 -8 0 -17Q15 -8 25 5L22 28L-24 28Z':'M-63 -50H55V64H-63Z M-36 7L-3 -8L8 -17L34 4L26 23L0 30L-30 20Z'
 const closed=['sleep','tired','happy'].includes(f)||p.lids
 let eyes=(b?[[-15,3],[14,5]]:[[-13,6],[19,3]]).map(([x,y])=>`<g transform="translate(${x} ${y})">
 ${closed?piece(b?844:330,b?278:268,46,41,-4.6,-4,.2)+path(f==='happy'?'M-4 1Q0 -5 4 1':'M-4 0Q0 5 4 0','none','#632e22',1.5):p.eyes?'<circle r="2.7" fill="'+(p.eyes===1?'#346985':'#456b49')+'"/><circle r=".9" cx="-.6" cy="-1" fill="white"/>':''}
 ${p.brow?path('M-4 -8q4 -4 8 0','none','#8a4831',1.4):''}
 ${p.lashes?path('M-2 -2l-2 -2M2 -2l2 -2','none','#502317',1.1):''}</g>`).join('')
 return `<g pointer-events="none">${img}${n!==Number(b)?'<clipPath id="'+uid+'"><path clip-rule="evenodd" d="'+mask+'"/></clipPath><g clip-path="url(#'+uid+')" style="filter:'+filter+'">'+img+'</g>':''}
 ${eyes}<g transform="translate(${b?-1:4} ${b?13:14})">${['lift','surprise'].includes(f)?'<ellipse rx="4" ry="5" fill="#933e2e"/>':p.lips||['happy','wave'].includes(f)?path('M-6 -1Q0 3 6 -1Q0 10 -6 -1','#8d3527')+path('M-3 3Q0 1 3 3Q0 6 -3 3','#ef867f'):''}</g></g>`
}


