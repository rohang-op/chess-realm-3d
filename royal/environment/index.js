// Assembles the chamber. Walls hide when the camera moves behind them.
Royal.chamber=(T,c)=>{const root=new T.Group(),floorY=-.73;
 const stone=new T.MeshStandardMaterial({roughness:.85,map:Royal.tex(T,256,256,(g,w)=>{g.fillStyle='#b89872';g.fillRect(0,0,w,w);for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#a8865f22':'#d8bc9433';g.fillRect(Math.random()*w,Math.random()*w,6,4)}g.strokeStyle='#7d634666';g.lineWidth=3;for(let y=0;y<w;y+=64){g.strokeRect(-2,y,w+4,64);for(let x=(y/64%2)*48;x<w;x+=96)g.strokeRect(x,y,1,64)}})});
 stone.map.wrapS=stone.map.wrapT=T.RepeatWrapping;stone.map.repeat.set(.3,.3);
 const tiles=Royal.tex(T,512,512,(g,w)=>{g.fillStyle='#35302f';g.fillRect(0,0,w,w);for(let i=0;i<60;i++){g.strokeStyle='#b8987230';g.beginPath();let x=Math.random()*w,y=Math.random()*w;g.moveTo(x,y);g.bezierCurveTo(x+40,y+20,x+50,y+70,x+110,y+80);g.stroke()}g.strokeStyle='#8a6a3f';g.lineWidth=3;g.strokeRect(0,0,w,w);g.strokeRect(w/2,0,1,w);g.strokeRect(0,w/2,w,1)});
 tiles.wrapS=tiles.wrapT=T.RepeatWrapping;tiles.repeat.set(6,6);
 const ctx={...c,stone,floorY},floor=c.mesh(new T.PlaneGeometry(40,40),new T.MeshStandardMaterial({map:tiles,roughness:.32,metalness:.2,envMapIntensity:.45}),root,0,floorY);floor.rotation.x=-Math.PI/2;floor.castShadow=false;
 const arch=Royal.architecture(T,ctx),decor=Royal.decor(T,ctx),torches=Royal.torches(T,ctx),[back,left,right,front]=arch.userData.walls;
 decor.userData.banner(back,0);decor.userData.banner(back,-12.5);decor.userData.banner(back,12.5);decor.userData.banner(left,1);decor.userData.banner(right,-1);for(const x of[-12.5,0,12.5])decor.userData.banner(front,x);
 root.add(arch,decor,Royal.furniture(T,ctx),torches);
 const v=new T.Vector3();root.userData.tick=(t,camera)=>{torches.userData.tick(t);root.worldToLocal(v.copy(camera.position));for(const w of arch.userData.walls){const{angle,dist}=w.userData;w.visible=-v.x*Math.sin(angle)-v.z*Math.cos(angle)<dist-1}};
 return root};
