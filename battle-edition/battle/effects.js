// Battle effects: pooled ribbons and sparks, driven by the game's existing render loop.
window.Battle=(T,scene)=>{
 const COL={p:[0x19e6c4,0x19e6c4],n:[0x35d8ff,0x9b5cff],r:[0xffc233,0xff9500],b:[0xff7a1a,0xffb52e],q:[0x4f9dff,0xcfeaff],k:[0xe0102a,0x8d0018]};
 // flat ribbon; f(u) returns [x, y, z, halfWidth]
 const band=f=>{const g=new T.PlaneGeometry(1,1,48,1),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const[x,y,z,w]=f(u.getX(i));p.setXYZ(i,x,y,z+(u.getY(i)-.5)*w*2)}return g};
 const crescent=span=>{const g=band(u=>[0,0,0,0]),p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){const u=uv.getX(i),a=u*span,r=1+(uv.getY(i)-.5)*.85*Math.sin(Math.PI*u);p.setXYZ(i,Math.cos(a)*r,Math.sin(u*Math.PI)*.12,Math.sin(a)*r)}return g};
 const G={arc:crescent(4.4),ring:crescent(6.6),line:band(u=>[u,Math.sin(u*Math.PI)*.25,0,.24*Math.sin(u*Math.PI)])};
 const vs='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const fs=`uniform vec3 color;uniform float head,tail,alpha;varying vec2 v;void main(){float c=1.-abs(v.y-.5)*2.;float a=alpha*smoothstep(head-tail,head,v.x)*step(v.x,head)*smoothstep(0.,.2,c);if(a<.01)discard;gl_FragColor=vec4(mix(color,vec3(1.),pow(c,5.)*.85),a);
 #include <colorspace_fragment>
 }`;
 const pool=Array.from({length:40},()=>{const m=new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{color:{value:new T.Color()},head:{value:0},tail:{value:1},alpha:{value:1}}}),o=new T.Mesh(G.arc,m);o.visible=false;o.frustumCulled=false;scene.add(o);return{o,t:0,d:0}});
 const N=360,pos=new Float32Array(N*3),col=new Float32Array(N*3),vel=new Float32Array(N*3),life=new Float32Array(N),geo=new T.BufferGeometry();pos.fill(-99);
 geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('color',new T.BufferAttribute(col,3));
 const dot=document.createElement('canvas');dot.width=dot.height=32;const c=dot.getContext('2d'),gr=c.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#fffd');gr.addColorStop(1,'#fff0');c.fillStyle=gr;c.fillRect(0,0,32,32);
 const pts=new T.Points(geo,new T.PointsMaterial({size:.17,map:new T.CanvasTexture(dot),vertexColors:true,transparent:true,depthWrite:false}));pts.frustumCulled=false;pts.visible=false;scene.add(pts);
 const tmp=new T.Color();let next=0,spark=0,busy=false;
 const fx={level:2,
  ribbon(shape,color,at,o={}){const it=pool[next++%pool.length],m=it.o;m.geometry=G[shape];it.t=-(o.delay||0);it.d=o.dur||.6;it.s0=o.s0??.6;it.s1=o.s1??1;it.spin=o.spin||0;m.position.copy(at);m.position.y+=o.y??.4;m.rotation.set(o.rx||0,o.ry||0,o.rz||0,'YXZ');it.sy=o.len||0;m.material.uniforms.color.value.set(color);m.material.uniforms.tail.value=o.tail||.8;m.visible=false;busy=true},
  sparks(at,color,n,speed=2.4,up=1.6){n=Math.ceil(n*[0,.3,.65,1][fx.level]);tmp.set(color);for(let k=0;k<n;k++){const i=spark++%N,a=Math.random()*6.28,s=speed*(.3+Math.random());pos.set([at.x,at.y+.5,at.z],i*3);vel.set([Math.cos(a)*s,up*Math.random()*2,Math.sin(a)*s],i*3);col.set([tmp.r,tmp.g,tmp.b],i*3);life[i]=.35+Math.random()*.4}geo.attributes.color.needsUpdate=true;geo.attributes.position.needsUpdate=true;busy=pts.visible=true},
  // short trail from source to destination; bigger when the move captures
  travel(type,from,to,strong){const d=to.clone().sub(from),len=d.length(),ry=Math.atan2(-d.z,d.x),[a,b]=COL[type],n=strong?fx.level:1;
   for(let i=0;i<n;i++)fx.ribbon('line',i%2?b:a,from,{ry,len,s0:1,s1:1,dur:strong?.85:.5,y:.3+i*.22,rx:(i-1)*(type==='n'?.7:.25),tail:.6});
   if(strong)fx.sparks(from,a,14,1)},
  impact(type,at,from){const[a,b]=COL[type],ry=Math.atan2(at.x-from.x,at.z-from.z),hi=fx.level>1,max=fx.level>2,R=(s,col,o)=>fx.ribbon(s,col,at,o);
   if(type==='p'){R('ring',a,{s0:.2,s1:.7,y:.06,dur:.45,tail:1.4});fx.sparks(at,a,24,1.6)}
   if(type==='n'){R('arc',a,{s0:.8,s1:1.15,rz:.9,ry,spin:7,dur:.55});if(hi)R('arc',b,{s0:.7,s1:1.25,rz:-.9,ry:ry+3,spin:-7,dur:.6,delay:.08});if(max)R('arc',b,{s0:1,s1:1.5,y:.15,spin:5,dur:.6,delay:.14});fx.sparks(at,a,30,3);fx.sparks(at,b,20,2)}
   if(type==='r'){R('ring',a,{s0:.2,s1:2.3,y:.07,dur:.65,tail:1.6});if(hi)R('ring',b,{s0:.1,s1:1.5,y:.1,dur:.6,tail:1.6,delay:.12});R('ring',0xfff0b0,{s0:.1,s1:.8,y:.5,dur:.3,tail:1.6});fx.sparks(at,a,70,3.2,1)}
   if(type==='b'){R('arc',a,{s0:.9,s1:1.25,rx:1.35,ry,y:.6,spin:6,dur:.7});if(hi)R('arc',b,{s0:.7,s1:1,rx:-1.1,ry:ry+1.6,y:.7,spin:-5,dur:.7,delay:.1});R('ring',b,{s0:.2,s1:1,y:.06,dur:.5,tail:1.4});fx.sparks(at,a,40,1.2,2.6)}
   if(type==='q'){for(let i=0;i<fx.level+1;i++)R('arc',i%2?b:a,{s0:.5,s1:1.5,rx:(i-1.5)*.55,ry:i*1.6,spin:i%2?-8:8,dur:.8,delay:i*.07});const s=fx.level*3;for(let i=0;i<s;i++){const g=i*6.28/s;R('line',i%2?b:a,{ry:g,len:1.7,s0:.5,s1:1.1,y:.6,rz:.15+(i%3)*.3,dur:.55,delay:.1})}fx.sparks(at,b,80,3.4);R('ring',a,{s0:.2,s1:2,y:.07,dur:.7,tail:1.6})}
   if(type==='k'){for(let i=0;i<fx.level+1;i++)R('arc',i%2?b:a,{s0:1.7-i*.2,s1:.7+i*.2,y:.15+i*.3,rz:(i%2?-.3:.3),spin:9-i,dur:.95,delay:i*.08});R('ring',0xffd0d0,{s0:.2,s1:1.2,y:.5,dur:.35,tail:1.6});R('ring',a,{s0:.3,s1:2.2,y:.07,dur:.8,tail:1.6});fx.sparks(at,a,70,2.6,2)}},
  check(at){fx.ribbon('ring',0xff1f2f,at,{s0:.35,s1:1,y:.07,dur:.9,tail:1.6});fx.ribbon('ring',0xff1f2f,at,{s0:.35,s1:1,y:.07,dur:.9,tail:1.6,delay:.35})},
  mate(at){fx.impact('k',at,at);for(let i=0;i<fx.level*3;i++){const g=i*6.28/(fx.level*3);fx.ribbon('line',i%2?0xffc233:0xe0102a,at,{ry:g,rz:1.2,len:2.6,s0:.3,s1:1,y:.2,dur:.9,delay:.25})}},
  promote(at){for(let i=0;i<fx.level+1;i++)fx.ribbon('ring',i%2?0xffffff:0xffc233,at,{s0:.75-i*.1,s1:.35,y:.1+i*.35,spin:i%2?-9:9,dur:.9,delay:i*.09});fx.sparks(at,0xffd966,50,.8,2.4)},
  clear(){for(const it of pool){it.d=0;it.o.visible=false}life.fill(0);pos.fill(-99);geo.attributes.position.needsUpdate=true;pts.visible=busy=false},
  update(dt){if(!busy)return;let alive=false;
   for(const it of pool){if(!it.d)continue;alive=true;it.t+=dt;if(it.t<0)continue;const k=it.t/it.d,m=it.o,u=m.material.uniforms;if(k>=1){it.d=0;m.visible=false;continue}
    const e=1-(1-k)**3,s=it.s0+(it.s1-it.s0)*e;m.visible=true;m.scale.set(it.sy?it.sy*s:s,s,s);m.rotation.y+=it.spin*dt;u.head.value=e*(1+u.tail.value*.6);u.alpha.value=Math.min(1,(1-k)*2.2)}
   let live=false;for(let i=0;i<N;i++){if(life[i]<=0)continue;life[i]-=dt;const j=i*3;if(life[i]<=0){pos[j+1]=-99;continue}live=true;vel[j+1]-=5*dt;for(let a=0;a<3;a++)pos[j+a]+=vel[j+a]*dt}
   geo.attributes.position.needsUpdate=true;pts.visible=live;busy=alive||live}};
 return fx};
