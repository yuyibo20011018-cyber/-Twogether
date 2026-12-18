export function registerTerrace(game){
  let enamel,face
  game.buildTerrace15=()=>{
    const {box:B,cyl:C,egg:E,T,night}=game
    const lime=0xffebbc,clay=0xb95031,wood=0x713b29,oak=0xad7144,leaf=0x236457,gold=0xf4a12c
    const X=119.4,Z=-17.4
    const glow=o=>{if(night)o.material=game.glow20;return o}
    // A narrow deck on the north side of the paved east street. The centre aisle
    // stays open from the promenade to the brass pull on the kitchen door.
    for(let i=0;i<15;i++){
      B([0xcb9363,0xdb9f71,0xdba774][i%3],X,.069,-15.27-i*.265,6.86,.025,.256)
    }
    for(const s of [-1,1])B(wood,X+s*3.435,.075,-17.13,.058,.034,4)
    B(leaf,X,.085,-18.62,1.63,.012,.73)
    for(const s of [-1,1])B(0xffdc8c,X,.096,-18.62+s*.27,1.55,.01,.028)
    const front=-19.1
    game.block(X,-21.36,6.76,4.56)
    function plaque(){
      if(!game.r.isWebGLRenderer)return
      if(!enamel){
        const canvas=document.createElement('canvas')
        canvas.width=640;canvas.height=144
        const ctx=canvas.getContext('2d')
        if(!ctx?.fillText)return
        ctx.strokeStyle='#ffd38a';ctx.lineWidth=5;ctx.strokeRect(5,5,630,134)
        ctx.fillStyle='#fff0b8';ctx.textAlign='center';ctx.textBaseline='middle'
        ctx.font='bold 108px "STKaiti","KaiTi",serif'
        ctx.fillText('枇 杷 小 馆',320,76,590)
        const map=new T.Texture(canvas);map.colorSpace='srgb';map.needsUpdate=true
        enamel=new T.MeshBasicMaterial({map,alphaTest:.32})
        face=new T.PlaneGeometry()
      }
      const sign=new T.Mesh(face,enamel)
      sign.position.set(X,3.35,front+.226)
      sign.scale.set(2.61,.587,1)
      sign.userData.dynamic=true
      game.holder.add(sign)
    }
    function fruit(x,y,z,s){
      E(gold,x-.074*s,y,z,.185*s,.235*s,.169*s,-.29)
      E(0xfcbc45,x+.074*s,y+.02*s,z+.05*s,.18*s,.21*s,.17*s,.22)
      E(leaf,x-.111*s,y+.15*s,z,.235*s,.1*s,.07*s,-.4)
      E(0x86a443,x+.081*s,y+.18*s,z,.20*s,.105*s,.07*s,.51)
    }
    const kitchen=game.item('枇杷小馆 · 用餐',X,2.43,Z,()=>game.supper15(),()=>{
      B(0xf5d9a5,X,1.91,-21.34,6.67,3.74,4.48)
      B(0x7e4c37,X,.37,-21.34,6.71,.61,4.5)
      B(wood,X,2.71,front,6.84,.19,.24)
      for(const s of [-1,1]){
        // Deep bays with warm transoms, pendant lamps and a planter.
        const x=X+2.11*s
        B(wood,x,1.65,front,2.12,2.02,.17)
        B(night?0xfba95e:0x52807b,x,1.66,front+.1,1.94,1.84,.066)
        B(0xedad61,x,2.37,front+.145,1.9,.37,.035)
        for(const u of [-.58,0,.58])B(oak,x+u,1.67,front+.181,.063,1.94,.072)
        for(const y of [.86,1.83,2.17])B(wood,x,y,front+.18,2.04,.068,.067)
        B(wood,X+s*3.23,1.9,front,.19,3.78,.24)
        B(oak,x,.76,front+.27,2.08,.39,.41)
        B(wood,x,.887,front+.48,2.16,.089,.061)
        for(let i=-3;i<=3;i++){
          const u=x+i*.265
          E(i%2?0x568853:leaf,u,.99,front+.31,.36,.32,.37)
          if(i%2)game.flower(u,1.17,front+.3,.63,i+5)
        }
        game.block(x,front+.27,2.15,.53)
        const post=X+s*.93
        B(wood,post,1.39,front+.05,.15,2.78,.22)
        C(wood,post,2.18,front+.55,.043,.58)
        glow(E(0xf87442,post,1.95,front+.55,.39,.53,.39))
        for(const h of [1.7,2.2])C(wood,post,h,front+.55,.22,.06)
        C(gold,post,1.58,front+.55,.04,.2)
        // Cedar lattice wrapping onto both gables.
        const wall=X+s*3.35
        for(let j=0;j<3;j++){
          const z=-20.04-j*1.33
          B(wood,wall,1.71,z,.11,1.77,1.1)
          B(night?0xf9b86d:0x6e9187,wall+s*.069,1.76,z,.07,1.51,.94)
          B(wood,wall+s*.13,1.76,z,.055,1.57,.065)
        }
      }
      B(wood,X,1.31,front+.04,1.74,2.5,.18)
      for(const s of [-1,1]){
        B(leaf,X+s*.405,1.28,front+.157,.76,2.31,.074)
        B(0xf6ba6c,X+s*.405,1.55,front+.21,.599,1.33,.045)
        for(const y of [1.21,1.87])B(oak,X+s*.405,y,front+.24,.63,.049,.045)
        C(gold,X+s*.11,1.17,front+.283,.056,.35)
      }
      B(wood,X,3.34,front+.08,2.88,.71,.21)
      B(leaf,X,3.35,front+.201,2.66,.62,.044)
      plaque()
      for(const s of [-1,1])fruit(X+s*1.84,3.23,front+.11,1.82)
      // Alternating canvas strips and scalloped valance.
      for(let j=-8;j<=8;j++){
        const x=X+j*.39,c=j%2?lime:clay
        B(c,x,2.73,front+.57,.389,.085,1.22).rotation.x=.249
        B(c,x,2.5,front+1.15,.391,.17,.067)
        E(c,x,2.423,front+1.15,.39,.174,.066)
      }
      for(const s of [-1,1]){
        const z=-21.34+s*1.28
        B(0x294b48,X,4.16,z,7.28,.19,2.77).rotation.x=s*.33
        for(let i=-13;i<=13;i++){
          B(i%2?0x396461:0x457370,X+i*.266,4.28,z,.112,.094,2.76).rotation.x=s*.33
        }
        B(0x204a48,X,3.731,-21.34+s*2.58,7.41,.204,.17)
      }
      B(0x294640,X,4.66,-21.34,7.36,.19,.24)
      B(0xb26443,X+2.35,4.53,-22.14,.57,1.47,.62)
      B(wood,X+2.35,5.24,-22.14,.71,.149,.76)
    },X,Z,8)
    game.batch(kitchen)
    game.towers16.push({g:kitchen,x:X,z:-21.34,h:5.31})
    function table(x,z,tint){
      const leg=0x466158
      game.block(x,z,1.45,3.02)
      C(leg,x,.45,z,.15,.76)
      C(leg,x,.13,z,.6,.084)
      C(wood,x,.79,z,1.37,.114)
      C(lime,x,.86,z,1.31,.05)
      for(const s of [-1,1]){
        const v=z+s*1.08
        for(const u of [-.22,.22])for(const w of [-.19,.19])B(leg,x+u,.31,v+w,.068,.47,.068)
        B(oak,x,.54,v,.63,.095,.59)
        B(tint,x,.62,v,.59,.085,.54)
        for(const u of [-.236,.236])B(leg,x+u,.8,v+s*.24,.048,.596,.048)
        for(const h of [.89,1.04])B(oak,x,h,v+s*.24,.63,.101,.065)
        C(0xfdf5dd,x,.91,z+s*.359,.392,.059)
        C(tint,x,.946,z+s*.359,.339,.015)
        E(s===1?0xffc159:0xffefd9,x,1,z+s*.36,.26,.15,.23)
        C(lime,x+s*.371,.989,z+s*.17,.145,.185)
        C(0x8f572c,x+s*.371,1.085,z+s*.17,.12,.012)
      }
      C(wood,x,1.67,z,.071,1.62)
      E(tint,x,2.354,z,2.52,.46,2.52)
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6
        E(i%2?tint:lime,x+.684*Math.cos(a),2.38,z+.684*Math.sin(a),1.29,.18,.61,-.256,-a)
      }
      E(gold,x,2.63,z,.158,.183,.158)
    }
    table(X-2.31,-16.94,0x367b68)
    table(X+2.31,-16.94,0xe19047)
    // The light cable hangs clear above both parasols and the walking lane.
    for(const s of [-1,1]){
      const x=X+s*3.25
      C(leaf,x,1.73,-15.64,.075,3.34)
      game.plant(x,.08,-15.64,.76,true)
      game.block(x,-15.64,.52,.59)
    }
    const y=i=>3.33-.57*Math.sin(i*Math.PI/16)
    for(let i=0;i<16;i++){
      const x=X+(i-8)*.40625,h=y(i),d=y(i+1)-h
      B(wood,x+.203,h+d*.5,-15.64,Math.hypot(.40625,d),.026,.026,0,Math.atan2(d,.40625))
      if(i){
        C(wood,x,h-.06,-15.64,.04,.12)
        glow(E(i%3?0xffdf87:0xff9b5c,x,h-.174,-15.64,.114,.145,.114))
      }
    }
    game.lightAt(X,2.38,-17.73,.65)
  }
}
