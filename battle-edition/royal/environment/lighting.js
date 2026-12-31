// Torch stands with flickering flames and two warm point lights.
Royal.torches=(T,c)=>{const{mesh,gold,floorY}=c,all=new T.Group(),fire=new T.MeshBasicMaterial({color:0xffa533,toneMapped:false}),flames=[],lights=[];
 for(const[x,z]of[[-12,-10],[-3.5,-11.5],[3.5,-11.5],[12,-10],[-13,2],[13,-2]]){const g=new T.Group();g.position.set(x,floorY,z);all.add(g);mesh(new T.CylinderGeometry(.1,.3,3,12),gold,g,0,1.5);mesh(new T.CylinderGeometry(.42,.15,.35,16),gold,g,0,3.15);const f=mesh(new T.ConeGeometry(.25,.75,10),fire,g,0,3.65);f.castShadow=false;flames.push(f)}
 for(const x of[-9,9]){const l=new T.PointLight(0xff9a3c,40,20,2);l.position.set(x,3.5,-8);all.add(l);lights.push(l)}
 all.userData.tick=t=>{flames.forEach((f,i)=>f.scale.y=1+.18*Math.sin(t*.011+i*2));lights.forEach((l,i)=>l.intensity=40+5*Math.sin(t*.009+i))};return all};
