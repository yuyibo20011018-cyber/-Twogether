function room18(p){
  const n=p.night, alt=p.layout===1, cosy=p.layout===2, repeat=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('')
  const [a,b,c,d]=[['#c6dbaf','#83b59a','#477e72','#e6efd2'],['#f4c3b8','#e18779','#a85052','#fce2cf'],['#addbd9','#65a9c0','#396f93','#ddf4f0']][p.theme]||[]
  let [fur,patch,nose]=[['#fffaf0','#dfc9a9','#da9182'],['#ed9c48','#b9592c','#96483a'],['#3e3c48','#292835','#ffb795'],['#a6a8ae','#686977','#d88784']][p.coat]||[]
  const [tx,ty,px,py,tint]=p.decor||[400,cosy?388:364,655,339,'']
  if(tint&&/^[a-f0-9]{6}$/.test(tint))fur='#'+tint
  const uid='cottage'+(room18.seq=(room18.seq||0)+1)
  const plant=(x,y,s=1,t=p.plant)=>`<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="5" cy="1" rx="27" ry="8" fill="#7b462a" opacity=".18"/>
  ${repeat(9,i=>`<g transform="translate(0 -25) rotate(${(i%2?1:-1)*(i*9+2)})">
  <path d="M0 0Q-3 -36 0 ${i*3-76}" fill="none" stroke="#517952" stroke-width="2.5"/>
  <ellipse cx="0" cy="${i*4-67}" rx="${t===1?7:13}" ry="${t===1?14:23}" fill="${['#548864','#478970','#86ad58','#adca65'][i%4]}"/>
  <path d="M0 -32V${i*4-71}" stroke="#d4df82" opacity=".6" stroke-width="1.6"/>
  ${t===1||t===2&&i%3===1?`<g transform="translate(0 ${i*4-80})">${repeat(5,j=>`<ellipse cy="-7" rx="5" ry="8" transform="rotate(${72*j})" fill="${t===1?'#f99689':'#fff3c8'}"/>`)}<circle r="5" fill="#ffbe56"/></g>`:''}</g>`)}
  <path d="M-22 -35Q-21 -3 -14 -1Q0 5 14 -1Q21 -3 22 -35Z" fill="url(#pot)"/>
  <rect x="-24" y="-38" width="48" height="9" rx="4" fill="#fff0c6"/>
  <path d="M-18 -19Q0 -12 18 -19" stroke="#e39862" stroke-width="4" fill="none"/></g>`
  const mug=(x,y,color)=>`<g transform="translate(${x} ${y})"><ellipse rx="17" ry="7" fill="#b7794e" opacity=".45"/><ellipse cy="-2" rx="15" ry="6" fill="#ffefd6"/>
  <circle cx="10" cy="-10" r="5" fill="none" stroke="${color}" stroke-width="4"/><path fill="${color}" d="M-10 -17H10L8 -5Q0 0 -8 -5Z"/><ellipse cy="-17" rx="10" ry="4" fill="#fff7da"/><ellipse cy="-16" rx="8" ry="3" fill="#965c3d"/>
  <path d="M0 -24q-5 -6 0 -10t0 -10" stroke="#fff" stroke-width="2.6" fill="none" opacity=".7"><animate attributeName="opacity" values=".1;.9;.1" dur="3.7s" repeatCount="indefinite"/></path></g>`
  const gift=['<path d="M-19 -5L10 -12L26 -1L-3 7Z" fill="#fdf3ce"/><path d="M-19 -8L10 -15L26 -4L-3 4Z" fill="#699a87"/><path d="M-13 -7L9 -12" stroke="#fadc99" stroke-width="2"/>', plant(0,0,.52,1),'<g transform="rotate(-12)"><rect x="-24" y="-27" width="48" height="30" rx="4" fill="#fff7de" stroke="#cc8956" stroke-width="2"/><path d="M-22 -25L0 -7L22 -25" fill="#f7ddaf" stroke="#cc8956"/><path fill="#e45c47" d="M0 -6C-17 -16 -4 -20 0 -15C4 -20 17 -16 0 -6"/></g>','<ellipse rx="25" ry="9" fill="#fff8ea"/><rect x="-18" y="-22" width="36" height="21" rx="6" fill="#d9745b"/><path d="M-18 -12H18" stroke="#fff4c9" stroke-width="5"/><ellipse cy="-22" rx="19" ry="8" fill="#fffadd"/><circle cy="-30" r="7" fill="#e25543"/><path d="M0 -34l5 -9" stroke="#58814a" stroke-width="4"/>'][p.gift||0]
  const [cx,cy]=[[275,419],[515,420],[399,483]][p.spot||0]
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 580" role="img" aria-label="小屋">
  <defs>
    ${[['wall','#fff7de',d],['floor','#f9d496','#e8a767'],['sky',n?'#233252':'#86d5e9',n?'#926895':'#ffefbd'],['pot','#fcdfa2','#d08b54'],['couch',a,b]].map(([id,x,y])=>`<linearGradient id="${id}" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="${x}"/><stop offset="1" stop-color="${y}"/></linearGradient>`).join('')}
    <radialGradient id="glow"><stop stop-color="#ffef96" stop-opacity=".9"/><stop offset="1" stop-color="#ffdd77" stop-opacity="0"/></radialGradient>
    <clipPath id="out"><rect x="57" y="-155" width="214" height="115" rx="5"/></clipPath>
    <clipPath id="base"><path d="M60 360L400 190L740 360L400 530Z"/></clipPath>
  </defs>
  <g stroke-linejoin="round" stroke-linecap="round">
  <path d="M35 378L400 555L765 378L400 220Z" fill="#51331e" opacity=".08"/>
  <path d="M51 360V378L400 553L749 378V360" fill="#ae6847"/><path d="M51 360L400 531V548L51 373Z" fill="#dd9258"/>
  <path d="M54 361L400 189L746 361L400 535Z" fill="url(#floor)" stroke="#f6ce8f" stroke-width="7"/>
  <g clip-path="url(#base)"><g transform="matrix(1 -.5 1 .5 60 360)">
    ${repeat(15,i=>`<rect x="0" y="${i*24}" width="340" height="24" fill="${['#ffe9b9','#eeab65','#ffe3ac'][i%3]}" opacity=".55"/><path d="M0 ${i*24}h340M${38*i%137} ${i*24}v24m149 -24v24" fill="none" stroke="#ce8f58" stroke-width="1.6"/><path d="M${i*31%228} ${i*24+10}q30 3 53 0" stroke="#fff8cc" stroke-width="2" opacity=".6" fill="none"/>`)}
  </g></g>
  <g clip-path="url(#base)">${n?'':'<path d="M158 289L438 463L622 371L327 206Z" fill="#fff9cd" opacity=".52"/>'}</g>
  <g transform="translate(400 386) scale(1 .51)">
    <ellipse rx="202" ry="180" fill="#a46741" opacity=".22"/><ellipse cy="-8" rx="200" ry="180" fill="#fff0ce" stroke="#fff8df" stroke-width="4"/>
    <ellipse cy="-8" rx="186" ry="166" fill="none" stroke="${a}" stroke-width="12"/><ellipse cy="-8" rx="171" ry="151" fill="none" stroke="${b}" stroke-dasharray="4 10" stroke-width="4"/>
    ${repeat(16,i=>`<path d="M0 -148L8 -130L0 -111L-8 -130Z" transform="rotate(${i*22.5})" fill="${a}"/>`)}
  </g>
  <g transform="${alt?'translate(800 0) scale(-1 1)':''}">
  ${repeat(2,i=>`<g transform="matrix(${i?-1:1} -.5 0 1 ${i?740:60} 360)">
    <path d="M0 0V-175H340V0Z" fill="${i?d:'url(#wall)'}"/>
    ${repeat(15,j=>`<path d="M${j*23+5} -164v149" stroke="#fff" opacity=".26" stroke-width="5"/>`)}
    <path d="M0 -43H340V0H0Z" fill="${a}"/><path d="M0 -43H340M0 -6H340M0 -175H340M0 -173V0" fill="none" stroke="#ce8f60" stroke-width="10"/>
    <path d="M0 -47H340M0 -180H340M6 -169V-6" fill="none" stroke="#ffdaa1" stroke-width="5"/>
  </g>`)}
  <g transform="matrix(1 -.5 0 1 60 360)">
    <rect x="49" y="-161" width="230" height="128" rx="6" fill="#ac704d"/>
    <g clip-path="url(#out)">
    <rect x="57" y="-156" width="214" height="116" fill="url(#sky)"/>
    <circle cx="207" cy="-124" r="17" fill="#fff4b5"/>
    ${n?repeat(16,i=>`<circle cx="${61+i*13}" cy="${-151+i*13%42}" r="1.6" fill="#fff"/>`):'<path d="M74 -123q0 -10 15 -8q8 -17 25 -3q23 -3 20 11Z" fill="white"/>'}
    <path d="M40 -73Q132 -137 185 -88Q232 -117 285 -81V-39H40Z" fill="${n?'#47467a':'#81b8ab'}"/>
    <path d="M45 -81Q90 -60 128 -83T280 -68V0H45Z" fill="${n?'#344863':'#8acbd5'}"/>
    ${repeat(12,i=>`<path d="M${63+i*17} ${-60-i*9%19}h14" stroke="#fff3bf" stroke-width="1.5" opacity=".78"/>`)}
    ${repeat(10,i=>`<circle cx="${59+i*24}" cy="${-58+Math.sin(i/3)*30}" r="21" fill="${n?'#273e4e':['#79aa63','#9fc758','#689750'][i%3]}"/>`)}
    </g>
    <path d="M129 -154V-42M201 -154V-42M58 -118H269" stroke="#fff9dd" stroke-width="6"/>
    <path d="M40 -165H288" stroke="#905e40" stroke-width="5"/>
    ${repeat(2,i=>`<g transform="${i?'translate(330 0) scale(-1 1)':''}"><path d="M40 -164H98Q100 -127 61 -89L81 -39Q60 -27 31 -42Q52 -88 40 -164Z" fill="${a}"/><path d="M56 -160Q66 -132 54 -90L45 -44M82 -160Q79 -122 56 -90L65 -45" fill="none" stroke="${b}" opacity=".7" stroke-width="5"/><path d="M43 -88H66" stroke="#e39b45" stroke-width="7"/></g>`)}
    <rect x="35" y="-40" width="260" height="9" rx="3" fill="#d99d6f"/>
  </g>
  <g transform="matrix(1 .5 0 1 400 190)">
    <rect x="50" y="-148" width="79" height="88" rx="4" fill="#bc8254"/><rect x="55" y="-143" width="69" height="78" fill="#fff6dd"/>
    <circle cx="89" cy="-113" r="23" fill="#f7b47e"/><path d="M60 -78L78 -112L94 -95L107 -105L120 -78Z" fill="${c}"/>
    <circle cx="162" cy="-117" r="21" fill="#a56645"/><circle cx="162" cy="-117" r="17" fill="#fff6dd"/><path d="M162 -129v12l9 4" stroke="#704f34" fill="none" stroke-width="3"/>
    <rect x="196" y="-106" width="110" height="8" rx="2" fill="#b77447"/>
    ${repeat(6,i=>`<rect x="${206+i*10}" y="${-137+i*17%12}" width="9" height="${31-i*17%12}" rx="2" fill="${[c,b,'#d47a57','#e6bb70','#799764','#d4694e'][i]}"/>`)}
    ${plant(285,-105,.42,0)}
  </g>
  <g transform="translate(${cosy?93:62} ${cosy?334:349})">
  <g transform="matrix(1 -.5 0 1 0 0)">
    <path d="M48 4H235L313 80H121Z" fill="#9c6844" opacity=".28"/>
    <rect x="47" y="-72" width="201" height="77" rx="15" fill="${c}"/>
    <rect x="54" y="-77" width="202" height="72" rx="15" fill="url(#couch)"/>
    <path d="M55 -12H252L312 48H115Z" fill="${a}"/>
    <rect x="112" y="45" width="200" height="30" rx="9" fill="${c}"/>
    <path d="M123 72v10M296 72v10" stroke="#845337" stroke-width="9"/>
    ${repeat(2,i=>`<g transform="translate(${i*85} 0)"><rect x="72" y="-65" width="83" height="59" rx="11" fill="${b}" stroke="${a}" stroke-width="2"/><path d="M72 -10H155L210 45H127Z" fill="${a}"/><rect x="126" y="42" width="85" height="14" rx="6" fill="${b}"/></g>`)}
    ${repeat(2,i=>`<g transform="translate(${i*181} 0)"><path d="M49 -38L65 -41L133 27L115 36Z" fill="${a}"/><path d="M49 -38L115 28V72L49 6Z" fill="${c}"/><rect x="113" y="26" width="23" height="44" rx="8" fill="${b}"/></g>`)}
    ${repeat(2,i=>`<g transform="translate(${123+i*107} -5) rotate(${i?12:-10})"><rect x="-22" y="-25" width="47" height="46" rx="10" fill="${i?'#fff1c6':'#f2aa63'}"/>${repeat(5,j=>`<ellipse cy="-10" rx="5" ry="9" transform="rotate(${j*72})" fill="${i?b:'#fff6d7'}"/>`)}<circle r="5" fill="#ffc348"/></g>`)}
  </g></g>
  <g transform="matrix(1 .5 0 1 441 239)">
  <path d="M0 -60L36 -96H194L158 -60Z" fill="#ffda97"/><path d="M158 -60L194 -96V-36L158 0Z" fill="#9a5c39"/>
  <rect y="-60" width="158" height="60" rx="3" fill="#cc8656"/><rect x="6" y="-52" width="146" height="43" fill="#8a4d35"/>
  ${repeat(8,i=>`<rect x="${11+i*9}" y="${-46+i*17%10}" width="8.5" height="${36-i*17%10}" rx="1.5" fill="${[b,'#f4d091','#f19669',d][i%4]}"/>`)}
  <rect x="87" y="-54" width="66" height="47" fill="#efb574"/><circle cx="120" cy="-32" r="4" fill="#875333"/>
  <rect x="30" y="-84" width="52" height="20" rx="4" fill="#a66746"/><rect x="30" y="-85" width="52" height="8" rx="3" fill="#e6a457"/>
  <circle cx="70" cy="-72" r="4" fill="#ffe4b0"/>
  </g>
  ${plant(567,234,.62,2)}
  <g data-move="plant" transform="translate(${px} ${py})">${plant(0,0,1.23)}</g>
  ${plant(109,357,.74)}
  </g>
  <path d="M400 16v95" stroke="#926041" stroke-width="4"/>
  <circle cx="400" cy="141" r="85" fill="url(#glow)"/>
  <path d="M358 139L383 102Q400 96 417 102L442 139Z" fill="${c}"/><ellipse cx="400" cy="139" rx="42" ry="10" fill="#ffdf8a"/><circle cx="400" cy="141" r="11" fill="#fff6b8"/>
  <g data-move="table" transform="translate(${tx} ${ty})">
  <ellipse rx="88" ry="39" cy="39" fill="#b56a43" opacity=".19"/>
  <path d="M-55 4L-61 48M55 4L61 48M0 8V65" stroke="#a96b41" stroke-width="11"/>
  <ellipse rx="83" ry="40" cy="10" fill="#bf784a"/><ellipse rx="83" ry="40" fill="#ffda98" stroke="#ffebbf" stroke-width="3"/>
  ${mug(-46,4,b)}${mug(45,-2,'#ed9167')}<g transform="translate(0 10)">${gift}</g>
  </g>
  ${p.pet?`<g transform="translate(${cx} ${cy}) scale(1.1)">
  <ellipse rx="39" ry="12" fill="#825533" opacity=".25"/>
  <path d="M18 -5Q48 -1 48 -25T59 -46" fill="none" stroke="${patch}" stroke-width="11"><animateTransform attributeName="transform" type="rotate" values="-8 18 -5;14 18 -5;-8 18 -5" dur="3.2s" repeatCount="indefinite"/></path>
  <ellipse cx="6" cy="-19" rx="25" ry="21" fill="${fur}" stroke="#99633f" stroke-width="1.5"/>
  <ellipse cx="16" cy="-13" rx="10" ry="11" fill="${patch}"/>
  <ellipse cx="-12" cy="-2" rx="8" ry="5" fill="${fur}"/><ellipse cx="5" cy="-2" rx="8" ry="5" fill="${fur}"/>
  <path d="M-20 -22Q-6 -17 9 -22" stroke="#e45d47" stroke-width="6"/><circle cx="-5" cy="-17" r="4" fill="#ffc353"/>
  <path d="M-28 -42L-27 -67L-10 -55Q-3 -57 5 -55L21 -67L22 -40C27 -13 -34 -13 -28 -42Z" fill="${fur}" stroke="#986446" stroke-width="1.5"/>
  <path d="M-24 -50L-24 -61L-15 -54M10 -54L18 -61L18 -50" fill="#f3a29a"/>
  <path d="M-9 -55L-6 -46L-3 -55L0 -46L3 -55" fill="${patch}"/>
  <g transform="translate(-3 -38)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .07;1 1;1 1" keyTimes="0;.44;.47;.5;1" dur="4.5s" repeatCount="indefinite"/>
  ${repeat(2,i=>`<ellipse cx="${i?11:-11}" rx="4" ry="5.3" fill="#382e2c" stroke="#f6cc73" stroke-width="1.2"/><circle cx="${i?10:-12}" cy="-2" r="1.6" fill="white"/>`)}
  </g></g><path d="M-6 -34h6l-3 3Z" fill="${nose}"/><path d="M-8 -30q3 3 5 -1q3 4 6 1M-21 -35l-13 -2M-20 -32l-12 2M15 -35l13 -2M15 -32l12 2" stroke="${p.coat===2?'#fff1d9':'#876047'}" stroke-width="1.3" fill="none"/></g>`:''}
  ${n?`<path d="M50 182L400 8L750 182V378L400 553L50 378Z" fill="#30265c" opacity=".38"/><ellipse cx="400" cy="298" rx="268" ry="255" fill="url(#glow)" opacity=".48"/><ellipse cx="400" cy="145" rx="96" ry="90" fill="url(#glow)"/><circle cx="400" cy="140" r="11" fill="#fff6b8"/>`:''}
  </g></svg>`
  return svg.replaceAll('id="','id="'+uid).replaceAll('url(#','url(#'+uid)
}
