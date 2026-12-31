// Sandstone walls with arches, pillars, balustrades and the distant fort.
Royal.architecture=(T,c)=>{const{mesh,gold,stone,floorY}=c,all=new T.Group();
 const sky=Royal.tex(T,1024,384,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#6f6691');s.addColorStop(.55,'#f0b477');s.addColorStop(1,'#8a5a4c');g.fillStyle=s;g.fillRect(0,0,w,h);
  g.fillStyle='#8b6a72';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=32)g.lineTo(x,250+Math.sin(x/90)*30);g.lineTo(w,h);g.fill();
  for(const cx of[230,790]){g.fillStyle='#6e4a55';g.fillRect(cx-110,200,220,90);for(const[dx,top]of[[-120,160],[-50,125],[20,95],[90,150]]){g.fillRect(cx+dx,top,40,290-top);for(let m=0;m<3;m++)g.fillRect(cx+dx+m*16,top-12,9,12);g.fillStyle='#ffd58a';g.fillRect(cx+dx+16,top+25,7,14);g.fillStyle='#6e4a55'}}});
 const wall=(width,holes,dist,angle)=>{const w=new T.Group(),s=new T.Shape();s.moveTo(-width/2,0);s.lineTo(width/2,0);s.lineTo(width/2,8);s.lineTo(-width/2,8);
  for(const x of holes){const p=new T.Path();p.moveTo(x-2.4,.2);p.lineTo(x+2.4,.2);p.lineTo(x+2.4,3.1);p.quadraticCurveTo(x+2.3,4.6,x,5.3);p.quadraticCurveTo(x-2.3,4.6,x-2.4,3.1);s.holes.push(p)}
  mesh(new T.ExtrudeGeometry(s,{depth:.6,bevelSize:.08,bevelThickness:.08}),stone,w,0,0,-.6);
  const view=new T.Mesh(new T.PlaneGeometry(width,7),new T.MeshBasicMaterial({map:sky,toneMapped:false}));view.position.set(0,3,-2);w.add(view);
  for(const x of holes){for(const side of[-2.75,2.75]){mesh(new T.CylinderGeometry(.28,.34,3.6,16),stone,w,x+side,1.9,.25);for(const y of[.2,3.7])mesh(new T.BoxGeometry(.85,.3,.85),stone,w,x+side,y,.25);mesh(new T.TorusGeometry(.33,.05,8,24),gold,w,x+side,3.45,.25).rotation.x=Math.PI/2}
   mesh(new T.BoxGeometry(5,.22,.4),stone,w,x,1.35,0);for(let i=-7;i<=7;i++)mesh(new T.SphereGeometry(.15,10,8),stone,w,x+i*.32,.75,0).scale.y=3.4}
  w.position.set(-Math.sin(angle)*dist,floorY,-Math.cos(angle)*dist);w.rotation.y=angle;w.userData={angle,dist};all.add(w);return w};
 all.userData.walls=[wall(30,[-7,7],12,0),wall(28,[-4,6],15,Math.PI/2),wall(28,[-6,4],15,-Math.PI/2),wall(30,[-7,7],14,Math.PI)];return all};
