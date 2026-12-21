export function registerSpecimens(game){
  // Each plate has its own paint servers so thumbnail and enlarged specimen can coexist.
  let serial=0
  const ink='#334747',paper='#fff3cc',clear='none'
  const path=(d,fill=clear,s=ink,w=1.4,a=1)=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" opacity="${a}"/>`
  const oval=(x,y,r,h,c,a=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" opacity="${a}"/>`
  const group=(tr,body)=>`<g transform="${tr}">${body}</g>`
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const eye=(x,y,r=5)=>group('translate('+x+' '+y+') scale('+r/5+')',oval(0,0,6,6,ink)+oval(0,0,5,5,'#ffe798')+oval(-.6,0,3.9,4,'#1b3034')+oval(-2,-1.9,1.45,1.32,'#fff'))
  // Depth, upper hue, middle hue, fin hue, forehead height and markings.
  const atlas={
    白鲢:[29,'#416978','#a8c8c7','#97b6b3',-3,'silver'],
    鲫鱼:[31,'#504b39','#b6a66f','#b08354',5,'bronze'],
    餐条:[15,'#376885','#9ad4d4','#a2c8c4',0,'flash'],
    翘嘴:[21,'#375974','#78acc0','#9aacbf',-12,'jaw'],
    鲤鱼:[32,'#854322','#eba649','#d45934',10,'carp'],
    草鱼:[23,'#3b5542','#a6b674','#889754',2,'olive'],
    鳜鱼:[30,'#574931','#d0b147','#a48748',-2,'marble'],
    鲈鱼:[24,'#334e54','#8faeab','#719493',-4,'spots'],
    青鱼:[22,'#243546','#547080','#344e62',5,'blue'],
    黄颡鱼:[21,'#3c3a26','#ebb632','#dc913a',3,'whisker'],
    黑鱼:[21,'#252f2e','#716f45','#5f6246',0,'snake'],
    鳊鱼:[36,'#254752','#7daca6','#749a95',4,'diamond'],
    泥鳅:[14,'#5a4026','#c28942','#bf743b',3,'loach'],
    银鱼:[8,'#6689a1','#d3e9ee','#c2dce6',0,'glass']
  }
  function addPlates(){
    const rgb=c=>'#'+c.toString(16).padStart(6,'0')
    for(const [i,[name,,,,,[,height,,back,mid,,finColor]]] of (game.fishTraits23||[]).entries()){
      const coat=['flash','whisker','olive','marble','carp','spots','marble','spots','marble','spots','bronze','marble','silver','glass','diamond'][i]
      atlas[name]=[Math.round(height*65),rgb(back),rgb(mid),rgb(finColor),[-6,3,0,2,8,-8,3,1,0,-4,5,-8,-3,-6,3][i],coat]
    }
  }
  function fin(shape,veins,c){
    return path(shape,c,ink,1.3)+path(veins,clear,paper,1,.64)
  }
  function fish([h,back,mid,accent,snout,coat],id){
    const has=(...types)=>types.includes(coat)
    const thin=has('glass','loach','flash'),long=has('loach','snake','whisker'),barred=has('marble','snake','whisker')
    const y=63-h,z=63+h,t=thin?5:long?10:8
    const mouth=63+snout
    const body='M14 '+mouth+' Q33 '+(y+4)+' 64 '+(long?y:y+2)+' C103 '+(y-(long?0:6))+' 151 '+(long?y:y+4)+' 187 '+(63-t)+' L187 '+(63+t)+' C156 '+(long?z-1:74)+' 126 '+(z+3)+' 83 '+z+' Q35 '+z+' 14 '+(mouth+3)+'Z'
    const eyeX=thin?31:36,eyeY=has('silver')?66:has('jaw')?56:63-h*.26
    let tail=long&&!has('whisker')?
      fin('M181 54Q221 35 223 63Q222 91 181 72Z','M186 57L212 50M186 60L219 57M186 64H220M186 67L217 71M186 69L210 77',accent):
      group('translate(0 63) scale(1 '+(thin?.58:has('spots','marble')?.86:1)+') translate(0 -63)',
        fin('M180 55Q195 41 227 32Q221 49 '+(has('spots','marble')?'216':'203')+' 63Q222 79 225 94Q196 86 180 71Z','M186 56L220 37M186 59L215 46M186 62L207 55M186 65L206 70M186 68L215 80M186 71L221 89',accent))
    let dorsal
    if(has('marble','spots')){
      dorsal='M65 10L70 -8L76 0L81 -14L87 -4L94 -16L99 -4L107 -13L111 -2L120 -10L127 4Q140 -13 159 0L155 19Z'
    }else if(has('snake')){
      dorsal='M54 9Q74 -15 111 -10T178 8L173 19Z'
    }else if(has('whisker')){
      dorsal='M63 6L89 -21L88 -12Q105 -9 104 8L132 11Q157 -3 167 11L165 19Z'
    }else if(has('bronze','carp')){
      dorsal='M65 9L87 -17L98 -10Q125 -4 151 -1L146 18Z'
    }else if(has('glass','jaw')){
      dorsal='M113 8L146 -12Q142 -5 156 8Z'
    }else{
      dorsal='M86 6L114 -18Q119 -14 129 -11L126 9Z'
    }
    const d=id+'d',g=id+'g',p=id+'p'
    const defs=`<defs><linearGradient id="${g}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${back}"/><stop offset=".47" stop-color="${mid}"/><stop offset=".86" stop-color="${has('blue','snake')?'#b5bca2':'#fff3d4'}"/><stop offset="1" stop-color="${mid}"/></linearGradient><clipPath id="${d}"><path d="${body}"/></clipPath><clipPath id="${p}"><path d="${dorsal}"/></clipPath></defs>`
    const top=group('translate(0 '+y+')',path(dorsal,accent)+`<g clip-path="url(#${p})">`+repeat(21,j=>path('M'+(56+j*6)+' 10l12 -26',clear,paper,1,.55))+'</g>')
    const anal=group('translate(0 '+z+') scale(1 '+(thin?.65:1)+')',fin(has('diamond','snake','whisker','jaw')?'M102 -7Q122 20 164 4L157 -17Z':'M124 -9Q136 12 161 7L151 -14Z','M119 -4L129 7M130 -3L140 6M138 -4L147 6M146 -6L155 4',accent)+fin('M74 -5Q80 11 110 15L95 -6Z','M83 -2L99 10M89 0L104 11',accent))
    let pattern=''
    if(!long&&!has('glass')){
      const m=has('carp','bronze','olive')?10:8
      pattern=repeat(9,j=>path('M'+(53+j%2*m*.5)+' '+(y+2+j*m*.68)+('q'+m+' '+m*.37+' 0 '+m*.77+'m'+m+' '+(-m*.77)).repeat(16),clear,ink,.97,has('olive','carp','blue')?.48:.24))
    }
    if(barred)pattern+=repeat(6,j=>group('translate('+(49+j*22)+' '+(y+j%3)+') scale(.85 '+h/28+')',path('M-9 -4L4 -5Q-1 5 9 15L6 24L18 37L9 38L-3 24L-2 14L-11 5Z',back,clear,0,.84)))
    if(barred||has('spots','loach'))pattern+=repeat(33,j=>oval(46+(j*23)%131,y+4+((j*59)%37)*h/26,has('spots')?1.75:3.4,1.85,back,.87))
    if(has('glass','flash','jaw','silver'))pattern+=path('M42 61Q101 53 186 63Q90 62 44 68Z','#f8ffff',clear,0,.8)
    if(has('blue','loach','flash'))pattern+=path('M30 62Q77 53 187 63',clear,back,3,.79)
    const clipped=`<g clip-path="url(#${d})">`+pattern+path('M49 65Q108 71 187 63',clear,paper,1.1,.74)+path('M12 20H61Q45 41 62 81L49 103H14Z',mid,clear,0,.52)+repeat(21,j=>oval(44+j*6,58+Math.sin(j*.71)*4,.9,.7,paper,.73))+'</g>'
    const gill=group('translate(0 63) scale(1 '+h/28+')',path('M50 -16Q66 2 46 17M54 -15Q66 -3 57 9',clear,ink,1.4,.76)+path('M47 17Q57 12 58 2',clear,paper,2,.88))
    const whiskers=has('loach','whisker','carp')?path('M17 '+mouth+'Q11 79 5 80M19 '+(mouth+3)+'Q22 84 13 89'+(has('whisker')?'M19 66Q36 69 38 82T76 94M16 64Q13 40 47 34M20 67Q28 73 26 99':''),clear,ink,1.35):''
    const lip=has('jaw','marble','spots','snake')?path('M14 '+mouth+' Q24 '+(mouth+7)+' 41 69',clear,ink,2):path('M14 '+mouth+'q6 4 12 1')
    const side=group('translate(56 66) scale('+(thin?.64:1)+')',fin('M0 0Q21 -5 40 10Q17 20 0 0Z','M4 1L34 10M9 5L27 12M10 0L30 6',accent))
    return defs+tail+top+anal+path(body,'url(#'+g+')',ink,1.8)+clipped+gill+side+lip+whiskers+eye(eyeX,eyeY,thin?3.4:5.3)
  }
  function eel(){
    return path('M12 60C21 24 74 13 117 50S184 111 227 40Q210 119 147 100C107 85 85 34 37 72Q16 79 12 60Z','#536452')+
      path('M13 61C45 8 94 35 126 68S201 110 226 44Q199 121 137 88C99 66 79 40 36 73Q18 75 13 61Z','#9e9b60')+
      path('M15 65C63 40 76 37 129 81Q188 121 220 61Q197 122 134 91C95 73 78 48 40 72Q27 80 15 65Z','#ffebbc')+
      path('M13 63Q21 67 34 60M43 43Q52 52 45 63')+eye(31,53,4.5)+fin('M49 55Q68 49 76 62Q59 68 49 55Z','M52 56L69 61','#c79354')
  }
  function crab(){
    const shell='#758055',edge='#413f36',gold='#d38a45'
    const side=repeat(2,k=>group(k?'translate(240 0) scale(-1 1)':'',repeat(4,j=>group('translate('+(j*5)+' '+j*9+') rotate('+(-j*6)+' 87 58)',path('M94 55L53 45L22 75L19 90L28 79L56 55L98 70Z',shell,edge)+oval(55,51,4.5,5,gold)+path('M50 54L30 74',clear,paper,1.6)))+
      path('M90 61L63 60L45 41L54 28L67 45L95 48Z',gold,edge)+
      path('M62 42C29 56 21 21 35 8Q36 25 52 22L44 5Q77 12 62 42Z',shell,edge,1.9)+
      path('M33 26Q36 42 52 40M65 50L83 54',clear,paper,2)+
      repeat(8,j=>oval(43+j*2,32+Math.sin(j*3)*5,1,1,gold))+eye(99,34,5)))
    return side+path('M77 63L69 52L75 51L70 43L79 44L78 38L88 39Q119 27 152 39L163 38L162 45L170 43L165 51L171 51L162 68Q153 92 120 95Q87 92 77 63Z',shell,edge,1.9)+
      path('M81 54Q90 34 118 43Q146 34 156 54L141 73L117 83L96 73Z','#93975a',clear)+
      repeat(2,j=>group(j?'translate(240 0) scale(-1 1)':'',path('M84 50Q94 43 109 47M81 61Q91 81 114 85M102 54L112 60L108 70',clear,edge,1.9,.59)+repeat(8,k=>oval(87+k*4,53+Math.sin(k*1.81)*7,1.3,1.2,paper,.6))))+oval(119,53,8,4,paper,.35)
  }
  function shrimp(red){
    const shell=red?'#c14232':'#7daca7',tint=red?'#ff8555':'#c3dacf',depth=red?'#872f28':'#41746f'
    const legs=repeat(6,j=>group('translate('+j*9+' 0)',path('M86 60L64 79L78 96L61 80Z',tint,depth,1.6)))
    const feelers=path('M76 54Q12 1 9 53M81 50Q27 13 17 17M76 47Q59 7 131 11M79 51Q59 18 9 85',clear,depth,1.35)
    const claw=path('M92 54L65 40L53 36Q23 41 12 20Q32 31 42 23L19 12Q53 4 61 28L96 40Z',shell,depth,1.9)+path('M27 13Q53 11 56 27M61 32L80 43',clear,paper,2,.69)
    const fan=fin('M179 77Q211 65 230 83L204 89L227 98L215 110L193 94L197 113Q175 103 179 77Z','M182 80L217 81M186 83L213 101M183 84L191 103',shell)
    const abdomen=repeat(6,j=>group('translate('+[159,152,140,129,114,99][j]+' '+[65,52,42,36,35,36][j]+') rotate('+[39,34,23,13,-1,-7][j]+')',path('M0 0Q22 -7 39 3L35 17L39 23Q22 20 5 35Z',j%2?shell:tint,depth)+path('M8 7Q19 0 32 5',clear,paper,2,.79)+oval(22,12,2,2,depth)))
    return feelers+legs+(red?claw+group('translate(10 115) scale(1 -1)',claw):'')+fan+abdomen+
      path('M43 36L73 40Q103 24 125 37L121 63Q96 82 66 57Z',shell,depth,1.9)+
      path('M61 43L95 39Q116 33 117 42Q100 41 91 49Z',tint,clear)+path('M79 55Q97 63 113 49',clear,depth)+eye(73,42,5)+
      repeat(12,j=>oval(81+3*j,52+Math.sin(j*4)*7,1,1,paper,.78))
  }
  game.aquaticArt10=name=>{
    const id='plate10_'+serial+++'_'
    const art=name==='河蟹'?crab():name==='河虾'||name==='小龙虾'?shrimp(name==='小龙虾'):name==='鳗鲡'?eel():fish(Object.hasOwn(atlas,name)?atlas[name]:atlas.鲫鱼,id)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 120" aria-hidden="true" focusable="false" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`
  }
  return addPlates
}
