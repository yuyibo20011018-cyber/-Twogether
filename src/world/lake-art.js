export function registerLakeArt(game){
  // Preserve real shadows and lamp colors, add painted pigment variation in
  // world coordinates. The brush marks stay fixed as the camera moves.
  let pigment
  game.lakeMaterial15=()=>{
    if(!game.r.isWebGLRenderer)return game.neutral
    if(pigment)return pigment
    pigment=game.neutral.clone()
    pigment.onBeforeCompile=shader=>{
      shader.vertexShader='varying vec3 lakePoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
        vec4 lakeLocal=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          lakeLocal=instanceMatrix*lakeLocal;
        #endif
        lakePoint=(modelMatrix*lakeLocal).xyz;
        #include <project_vertex>`)
      shader.fragmentShader=`
        varying vec3 lakePoint;
        float paper15(vec2 p){
          vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
          q+=dot(q,q.yzx+19.19);
          return fract((q.x+q.y)*q.z);
        }
        float wash15(vec2 p){
          vec2 a=floor(p),t=smoothstep(vec2(0.),vec2(1.),fract(p));
          return mix(mix(paper15(a),paper15(a+vec2(1.,0.)),t.x),
            mix(paper15(a+vec2(0.,1.)),paper15(a+1.),t.x),t.y);
        }
      `+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 base15=diffuseColor.rgb;
        vec2 uv15=lakePoint.xz+vec2(.31,1.)*lakePoint.y;
        float light15=dot(outgoingLight,vec3(.24,.65,.11));
        float key15=light15/(.04+dot(base15,vec3(.24,.65,.11)));
        float band15=smoothstep(.57,.73,key15);
        outgoingLight*=mix(vec3(.86,.94,1.13),vec3(1.06,1.025,.97),band15);
        float stroke15=wash15(uv15*vec2(2.8,5.3));
        outgoingLight*=.958+.084*stroke15;
        if(lakePoint.y>.01&&lakePoint.y<.09&&normal.y>0.){
          if(base15.g>base15.r*1.1){
            float leaves15=wash15(vec2(uv15.x+uv15.y*.5,uv15.y)*vec2(14.,29.));
            outgoingLight*=.86+.24*stroke15+.24*smoothstep(.59,.8,leaves15);
          }else if(base15.r>.6){
            vec2 slab=uv15*vec2(1.,1.55);
            slab.x+=.5*mod(floor(slab.y),2.);
            vec2 edge=abs(fract(slab)-.5);
            outgoingLight*=.93+.12*paper15(floor(slab))-.14*smoothstep(.469,.5,max(edge.x,edge.y));
          }
        }
        float rim15=1.-abs(dot(normal,normalize(vViewPosition)));
        outgoingLight=mix(outgoingLight,vec3(.032,.045,.061),.52*smoothstep(.74,.97,rim15));
        #include <opaque_fragment>`)
    }
    return pigment
  }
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
