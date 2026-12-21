export function registerLakeArt(game){
  // The same material is used by individual meshes, rooms and instanced town
  // blocks. All surface information is generated locally, once per renderer.
  let detail
  function grain(){
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=256
    const ctx=canvas.getContext('2d'), image=ctx.createImageData(256,256)
    let seed=701
    const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
    // Periodic noise, packed by octave so mipmaps can filter grazing surfaces.
    for(let channel=0;channel<3;channel++){
      const side=[8,32,128][channel], grid=Float32Array.from({length:side*side},random)
      const at=(x,y)=>grid[(x%side)+(y%side)*side]
      for(let y=0;y<256;y++)for(let x=0;x<256;x++){
        const u=x*side/256,v=y*side/256,i=Math.floor(u),j=Math.floor(v)
        const dx=u-i,dy=v-j,s=dx*dx*(3-2*dx),t=dy*dy*(3-2*dy),k=(y*256+x)*4
        image.data[k+channel]=255*((1-t)*((1-s)*at(i,j)+s*at(i+1,j))+t*((1-s)*at(i,j+1)+s*at(i+1,j+1)))
        image.data[k+3]=255
      }
    }
    ctx.putImageData(image,0,0)
    const tex=new game.T.Texture(canvas)
    tex.wrapS=tex.wrapT=1000
    tex.anisotropy=2
    tex.needsUpdate=true
    return tex
  }
  const weather={get value(){
    if(game.level!==4&&game.level!==0)return 0
    const w=game.weatherKind?.()
    return w==='雨'||w==='雷雨'?1:0
  }}
  function surface(shader){
    shader.uniforms.grain22={value:detail??=grain()}
    shader.uniforms.damp22=weather
    const varyings=`
      varying vec3 metric22;
      varying vec3 span22;
      varying vec3 axis22;
      varying float elevation22;
    `
    shader.vertexShader=varyings+shader.vertexShader.replace('#include <project_vertex>',`
      mat4 transform22=modelMatrix;
      #ifdef USE_INSTANCING
        transform22=transform22*instanceMatrix;
      #endif
      span22=vec3(length(transform22[0].xyz),length(transform22[1].xyz),length(transform22[2].xyz));
      // Keep grain attached when a door or piece of furniture rotates. Offset
      // neighbouring boards without anchoring the pattern to the camera.
      metric22=transformed*span22;
      axis22=normal;
      elevation22=(transform22*vec4(transformed,1.)).y;
      #include <project_vertex>`)
    shader.fragmentShader=varyings+`
      uniform sampler2D grain22;
      uniform float damp22;
    `+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 base22=diffuseColor.rgb, n22=abs(axis22);
      vec2 uv22=n22.y>=max(n22.x,n22.z) ? metric22.xz
                   : (n22.x>n22.z?metric22.zy:metric22.xy);
      float offset22=dot(base22,vec3(1.43,2.38,3.23));
      float size22=max(span22.x,max(span22.y,span22.z));
      float leaf22=smoothstep(.016,.095,base22.g-max(base22.r,base22.b));
      float wood22=smoothstep(.04,.2,base22.r-base22.g)*smoothstep(.018,.092,base22.g-base22.b);
      float deck22=step(.86,n22.y)*step(.42,min(span22.x,span22.z))*step(span22.y,.28);
      float asphalt22=1.-smoothstep(.003,.016,distance(base22,vec3(.18782,.25016,.30499)));
      float wet22=damp22*smoothstep(.54,.95,n22.y)*smoothstep(.18,.85,size22);
      float density22=1.-smoothstep(24.,62.,length(vViewPosition));
      // The canopy and rough masonry use differently sized pores, with fibres
      // parallel to the long edge of each beam. All distances are in metres.
      vec3 noise22=texture2D(grain22,uv22*.41+offset22).rgb-.5;
      vec2 lumber22=span22.y>max(span22.x,span22.z)||(n22.y>.8&&span22.z>span22.x)
                    ? uv22.yx:uv22;
      lumber22.y+=.036*noise22.x+.012*noise22.y;
      vec3 fibre22=texture2D(grain22,lumber22*vec2(.13,1.9)+offset22).rgb-.5;
      float porous22=dot(noise22,vec3(.09,.13,.23));
      float marks22=mix(porous22,dot(fibre22,vec3(.14,.19,.15))+.04*noise22.x,wood22);
      marks22=mix(marks22,dot(noise22,vec3(.29,.46,.5)),leaf22);
      float bump22=marks22;
      float stone22=deck22*(1.-max(max(leaf22,wood22),asphalt22));
      vec2 joint22=(.5*span22.xz-abs(metric22.xz))/max(vec2(.008),fwidth(metric22.xz));
      float seam22=1.-smoothstep(0.,1.15,min(joint22.x,joint22.y));
      marks22-=seam22*deck22*(.31*stone22+.23*wood22);
      diffuseColor.rgb*=1.+density22*marks22;
      diffuseColor.rgb*=1.-.24*asphalt22-.16*wet22;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.79,.86,.94),leaf22);
      diffuseColor.rgb*=1.-.13*(1.-smoothstep(.0,.36,elevation22))*step(.4,span22.y);
      roughnessFactor=clamp(roughnessFactor-.22*wood22-.12*stone22-.29*wet22+.2*noise22.b,.27,.98);
      // Bump in the tangent plane of the actual, transformed surface.
      vec3 dirX22=dFdx(-vViewPosition),dirY22=dFdy(-vViewPosition);
      vec3 bx22=cross(dirY22,normal),by22=cross(normal,dirX22);
      float det22=dot(dirX22,bx22);
      vec3 gradient22=sign(det22)*(dFdx(bump22)*bx22+dFdy(bump22)*by22);
      normal=normalize(normal-clamp(gradient22/max(1.e-8,abs(det22)),vec3(-75.),vec3(75.))
        *(.0017+.002*leaf22)*density22);
    `).replace('#include <opaque_fragment>',`
      // Keep colour in sunlit stone and cotton while preserving lamp glows.
      float peak22=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
      float high22=max(0.,peak22-.64);
      outgoingLight*=1.-high22*high22/((high22+.4)*max(.64,peak22));
      #include <opaque_fragment>`)
  }
  game.surface22=mat=>{
    if(game.r?.isWebGLRenderer)mat.onBeforeCompile=surface
    return mat
  }
  game.lakeMaterial15=()=>game.neutral
  game.lakeLens15=(x,z,rot,tilt,zoom)=>{
    game.shop7=game.keeper7=null
    game.go(4,x,z)
    game.manualView=true;game.rot=rot;game.tilt=tilt;game.zoom=zoom
    game.cat.rotation.y=rot+.32
    game.updateCamera(game.cat.position,4)
  }
  game.lakeAlbum15=()=>{
    game.show('夏日取景册','选一处落脚，沿着湖岸走一走。点居民可以聊天，点店面可以进店。',[
      ['船点铺前',game.summerLane15],['陪阿绫写生',()=>game.lakeLens15(36.34,-43.24,-.19,.45,.63)],
      ['柳荫与荷花',()=>game.lakeLens15(54,-46,.37,.42,.84)],
      ['望向东方之门',()=>{game.lakeLens15(50,-46,0,.18,2.88);game.northView12()}],
      ['南堤遛狗',()=>game.lakeLens15(51,-1.63,.12,.41,.78)],
      ['枇杷小馆',game.restaurant15],['收起来',()=>{}]
    ])
  }
  game.summerLane15=()=>{
    game.lakeLens15(26,-45.5,-.16,.41,.82)
  }
  game.restaurant15=()=>game.lakeLens15(119.4,-17.4,.16,.43,.87)
}
