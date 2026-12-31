// Royal carpet and lion banners.
Royal.decor=(T,c)=>{const{mesh,gold,floorY}=c,g3=new T.Group();
 const carpet=Royal.tex(T,1024,1024,(g,w)=>{g.fillStyle='#5b0e17';g.fillRect(0,0,w,w);g.strokeStyle='#d4a13f';for(const[m,l]of[[20,9],[42,3],[125,3],[140,7]]){g.lineWidth=l;g.strokeRect(m,m,w-2*m,w-2*m)}for(let i=83;i<w;i+=78)for(const[x,y]of[[i,83],[i,w-83],[83,i],[w-83,i]])Royal.filigree(g,x,y,26)});
 const r=mesh(new T.PlaneGeometry(14.5,14.5),new T.MeshStandardMaterial({map:carpet,roughness:.95}),g3,0,floorY+.012);r.rotation.x=-Math.PI/2;r.castShadow=false;
 const flag=Royal.tex(T,256,512,(g,w,h)=>{g.beginPath();g.moveTo(0,0);g.lineTo(w,0);g.lineTo(w,h*.8);g.lineTo(w/2,h);g.lineTo(0,h*.8);g.closePath();g.fillStyle='#6b101c';g.fill();g.strokeStyle='#d4a13f';g.lineWidth=14;g.stroke();g.fillStyle='#e0b04c';g.textAlign='center';g.font='100px serif';g.fillText('♛',128,115);g.font='bold 210px serif';g.fillText('♞',128,330);Royal.filigree(g,128,400,30)});
 const bm=new T.MeshStandardMaterial({map:flag,transparent:true,alphaTest:.5,roughness:.8,side:T.DoubleSide});
 g3.userData.banner=(wall,x)=>{mesh(new T.PlaneGeometry(1.7,3.4),bm,wall,x,3.5,.45);mesh(new T.BoxGeometry(2,.08,.08),gold,wall,x,5.23,.45)};return g3};
