export function registerPavilion(game){
  // One curved plane per hip, repeated around each storey. The outer rows
  // fold back under the eaves so the river-level view has a finished soffit.
  function hip(key,inner,outer,rise,curl,tiles){
    if(game.geo[key])return game.geo[key]
    const T=game.T,n=tiles*4,rows=9
    const g=new T.PlaneGeometry(1,1,n,rows*2+1)
    const attr=g.attributes.position
    for(let j=0;j<=2*rows+1;j++){
      const under=j>rows
      const t=(under?2*rows+1-j:j)/rows
      const r=inner+(outer-inner)*t
      for(let k=0;k<=n;k++){
        const u=2*k/n-1
        const arch=curl*u**4*t**3
        const rib=under?-.15:.035*Math.cos(k*Math.PI/2)*t
        attr.setXYZ(j*(n+1)+k,u*r,rise*(1-t)**1.85+arch+rib,r)
      }
    }
    g.computeVertexNormals()
    return game.geo[key]=g
  }
  game.buildPavilion14=()=>{
    const {box:b,cyl:d,egg:e,mesh,block}=game
    const white=0xf7efe0,shadow=0xb9b9af,stone=0xe5e0d2,ink=0x293642,
      pine=0x22605b,red=0x953c2d,dark=0x552b25,gold=0xf6bc60
    const sides=[-1,1]
    function fence(x,z,len,n,across){
      const rail=(y,w,h,depth,c)=>b(c,x,y,z,across?w:depth,h,across?depth:w)
      rail(.12,len,.16,.24,shadow)
      rail(.71,len,.12,.173,white)
      rail(.31,len,.085,.12,stone)
      for(let j=0;j<=n*2;j++){
        const u=len*(j/n/2-.5),a=x+(across?u:0),t=z+(across?0:u)
        if(j%2)b(stone,a,.52,t,.103,.38,.103)
        else{
          b(stone,a,.41,t,.208,.99,.208)
          b(white,a,.895,t,.258,.094,.258)
          d(white,a,1.004,t,.14,.15)
        }
      }
      block(x+50,z-64,across?len:.16,across?.16:len)
    }
    const base=game.makeObj13(()=>{
      // The deck occupies z -68..-60. The approach joins the causeway at -49.
      b(shadow,0,-.26,9.5,3,.52,11)
      for(let j=0;j<16;j++)b(j%3?stone:0xd9d6cc,0,.016,4+(j+.5)*11/16,2.97,.06,.672)
      b(shadow,0,-.27,0,10,.55,8)
      for(let j=0;j<12;j++)b(j%2?stone:0xefe9dd,0,.016,-4+(j+.5)*2/3,9.98,.06,.651)
      d(shadow,0,.049,0,4.82,.01)
      d(white,0,.057,0,4.63,.01)
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4
        e(0xb3bfb6,Math.sin(a)*1.09,.065,Math.cos(a)*1.09,.57,.012,1.83,0,a)
      }
      d(shadow,0,.069,0,.56,.01)
      fence(0,-3.94,9.84,6,true)
      for(const s of sides){
        fence(s*1.45,9.5,11,7,false)
        fence(s*4.92,0,7.88,5,false)
        fence(s*3.19,3.94,3.46,2,true)
        for(const t of sides){
          const a=s*2.22,w=t*2.22
          block(50+a,-64+w,.52,.52)
          d(shadow,a,.16,w,.62,.27)
          d(white,a,.33,w,.5,.13)
          d(red,a,1.81,w,.303,2.91)
          for(const y of [.49,2.81,3.02])d(gold,a,y,w,.335,.074)
          b(dark,a,3.09,w,.61,.24,.61)
          b(pine,a,3.23,w,.97,.15,.48)
          b(pine,a,3.23,w,.48,.15,.97)
        }
      }
    })
    const roof=game.makeObj13(()=>{
      function tier(y,inner,r,rise,curl,count,key){
        const skin=hip(key,inner,r,rise,curl,count)
        for(let k=0;k<4;k++){
          const a=k*Math.PI/2,s=Math.sin(a),c=Math.cos(a)
          mesh(skin,0x445667,0,y,0,1,1,1,0,a)
          const height=t=>y+rise*(1-t)**1.85+curl*t**3+.045
          for(let j=0;j<9;j++){
            const q=j/9,l=inner+(j+.5)*(r-inner)/9
            const h=height(q),next=height((j+1)/9),length=Math.SQRT2*(r-inner)/9
            const ridge=b(ink,(s+c)*l,(h+next)/2,(c-s)*l,.19,.149,Math.hypot(length,next-h)+.055)
            ridge.rotation.set(-Math.atan2(next-h,length),a+Math.PI/4,0,'YXZ')
          }
          // A swept corner ridge with a small brass wind bell beneath it.
          const x=(s+c)*r,z=(c-s)*r
          d(ink,x,y+curl+.21,z,.18,.47)
          e(ink,x,y+curl+.44,z,.21,.26,.21)
          d(dark,x,y+curl-.27,z,.043,.37)
          d(gold,x,y+curl-.49,z,.15,.15)
          for(let j=0;j<14;j++){
            const u=(j-6.5)/7
            b(ink,r*(s+c*u),y+curl*u**4-.06,r*(c-s*u),r/6.71,.148,.106,0,Math.atan(4*curl*u**3/r),a).rotation.order='YXZ'
          }
        }
      }
      tier(3.62,1.44,3.16,.96,.56,22,'waterEaves14')
      b(red,0,4.67,0,3.01,1.06,3.01)
      tier(5.28,.052,2.19,1.58,.39,16,'waterCrown14')
      d(ink,0,6.84,0,.42,.26)
      e(gold,0,7.06,0,.314,.386,.314)
      d(ink,0,7.31,0,.064,.33)
      for(const s of sides){
        for(const across of [true,false]){
          const beam=(y,r,w,h,t,col)=>b(col,across?0:r*s,y,across?r*s:0,across?w:t,h,across?t:w)
          beam(3.41,2.22,5.26,.27,.37,red)
          beam(3.27,2.22,4.26,.076,.215,gold)
          beam(4.52,1.53,3.21,.116,.17,ink)
          beam(4.87,1.52,2.62,.39,.035,game.night?0xffca66:0xffe2a3)
          beam(5.12,1.52,3.29,.135,.19,pine)
          for(let j=-4;j<=4;j++)b(dark,across?j*.3:1.55*s,4.88,across?1.55*s:j*.3,.064,.48,.064)
        }
        for(const t of sides){
          const a=s*1.64,w=t*2.22
          d(dark,a,2.99,w,.039,.57)
          e(game.night?0xff8537:0xe33a26,a,2.5,w,.48,.66,.48)
          for(const u of sides)d(gold,a,2.5+.305*u,w,.24,.075)
          d(gold,a,2.01,w,.065,.31)
        }
      }
    })
    for(const part of [base,roof]){
      part.position.set(50,0,-64)
      game.batch(part)
    }
    // Only cut away the upper structure if the camera ray crosses it.
    game.motions.push(()=>{
      const {x,z}=game.cat.position
      const dx=x-50,dz=z+64
      roof.visible=true
      if(game.wide11||game.northVista12?.()||Math.abs(dx)>16||Math.abs(dz)>16)return
      for(const [height,r] of [[2.9,3.27],[4.8,2.3],[6,1.18]]){
        const run=height/Math.tan(game.tilt)
        if(Math.max(Math.abs(dx+run*Math.sin(game.rot)),Math.abs(dz+run*Math.cos(game.rot)))<r){
          roof.visible=false
          break
        }
      }
    })
  }
}
