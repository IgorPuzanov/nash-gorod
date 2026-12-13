function girl(p,i,active){
 const f=active?emotion:'',winter=p.outfit<2, suit=p.outfit===1,coat=['pink','plum','milk','pink'][p.outfit],
 line=['#803745','#633577','#8e6a77','#8d4161'][p.outfit],crawl=p.age===1,baby=p.age===0,
 s=loc==='dress'?[2.15,2,1.78,1.73,1.68][p.age]:[.79,.82,.84,.94,1.06][p.age], short=p.age===2,
 bodyH=short?.8:1, neck=baby?-85:crawl?-81:-115*bodyH,skin='@skin'+(p.skin||0)
 const leg=d=>`<g transform="rotate(${crawl?-65:0} 12 -64)"><g class="leg side${d}">
 ${path('M-2 -70H22Q32 -52 23 -44L28 -38L25 -34Q36 -14 24 -10H2Q-5 -12 2 -23L0 -40Z',suit||p.outfit===3?'@plum':'@jean',suit?'#79488f':'#3b4e7c',1.6)}
 ${path('M21 -60L20 -42L24 -35L23 -21M2 -37L8 -42M25 -30L16 -24','none','#fff7',1.5)}
 ${suit?path('M1 -45Q13 -39 24 -45','none',line,1.6):''}
 ${path(winter?'M2 -26Q11 -22 26 -26L26 -12Q36 -8 31 -1Q21 3 2 0Q-1 -4 2 -13L0 -20Z':'M3 -16Q12 -10 21 -16C25 -11 34 -13 33 -2Q25 2 3 0Q0 -6 3 -16',p.shoes?'@chestnut':'@boot','#855d68',1.6)}
 ${path('M3 -4Q17 -2 32 -5L32 -1Q21 2 3 0Z','#fff9ee','#956e73')}
 ${path(winter?'M2 -18Q13 -13 25 -18M3 -12Q13 -8 25 -13':'M13 -13l8 5m-3 -5l6 4','none','#fff',2.5)}
 </g></g>`
 const arm=d=>`<g class="${f==='wave'&&d===1?'wave':'arm side'+d}">
 ${path('M24 -97Q38 -100 41 -67Q49 -60 41 -54Q33 -50 31 -62L28 -73Z',skin,'#a86252',1.4)}
 ${path(winter?'M16 -114Q32 -120 38 -98L37 -93Q42 -91 42 -80L44 -68Q37 -62 28 -65L21 -90Z':'M14 -114Q30 -120 38 -95L22 -89Z','@'+coat,line,1.6)}
 ${winter?path('M26 -99Q32 -98 38 -102L39 -92Q35 -88 27 -88ZM29 -79Q38 -78 42 -83L44 -73Q40 -68 30 -69Z',suit?'#8d49a54d':'@truffle',line,.8):''}
 ${path(winter?'M30 -68Q39 -68 42 -71':'M24 -93L36 -98','none','#fff9',2)}
 </g>`
 const torso=path('M-24 -111Q0 -126 24 -111Q32 -99 25 -88Q32 -83 27 -77Q32 -72 27 -59Q0 -53 -27 -59Q-29 -76 -25 -88L-27 -94Z','@'+coat,line,1.7)+
 (winter?path('M-26 -97Q0 -91 26 -97V-87Q0 -81 -26 -87ZM-27 -77Q0 -71 27 -77V-67Q0 -61 -27 -67Z',suit?'#aa5cba42':'@truffle',line)+
 path('M-24 -62Q0 -57 24 -62M-22 -70l8 -8M22 -70l-8 -8','none','#fff9',2)+
 (p.unzip?path('M-12 -109L-6 -58H6L12 -109Z','@milk',line,2):path('M0 -109V-58','none','#fff3df',2)+'<circle cy="-94" r="3" fill="url(#gold)"/>')+
 pair(()=>path('M2 -114Q26 -132 39 -115L37 -112Q43 -109 37 -105Q40 -98 34 -99Q34 -93 28 -96Q24 -90 20 -95Q15 -91 13 -96Q6 -93 2 -103Z','@milk','#a77a80',1.2)):
 path('M0 -81C-24 -96 -6 -102 0 -94C7 -102 23 -96 0 -81','#ffc6d7','#e87798',1.4))
 return `<g data-person="${i}" class="hot ${active&&target?'walking':''}" transform="translate(${p.x} ${p.y})" stroke-linecap="round" stroke-linejoin="round">
 <ellipse cy="3" rx="${62*s}" ry="${13*s}" fill="url(#shadow)"/>
 <g transform="scale(${s})"><rect x="-48" y="${neck-88}" width="96" height="${88-neck}" fill="transparent"/>
 <g class="lift">${baby?path('M-34 -76Q0 -110 34 -76Q43 -2 0 0Q-38 -4 -34 -76','@pink',line,2)+path('M-31 -64L30 -35M32 -66L-31 -36','none','white',6):
 `<g transform="scale(1 ${bodyH}) translate(0 ${crawl?39:0})">${pair(leg)}${pair(arm)}${torso}</g>`}
 <g transform="translate(0 ${neck-40}) scale(${short?1.04:.97})"><g class="nod">
 ${winter&&p.hood?'<ellipse rx="65" ry="68" fill="url(#'+coat+')" stroke="'+line+'" stroke-width="3"/>'+Array.from({length:36},(_,j)=>`<ellipse transform="rotate(${j*10})" cy="-60" rx="10" ry="12" fill="url(#milk)"/>`).join(''):''}
 ${head(p,f)}</g></g></g></g></g>`
}

