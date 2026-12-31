// Royal piece set: lathe bodies with antique gold trim.
Royal.pieces=(T,mesh,gold)=>{
 const lathe=p=>new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),36),foot=[[0,0],[.39,0],[.39,.08],[.34,.12],[.34,.17],[.27,.22]];
 const body=(neck,h)=>lathe([...foot,[.2,.32],[neck,h-.08],[neck+.09,h],[0,h]]);
 const G={p:body(.11,.5),r:lathe([...foot,[.21,.35],[.19,.66],[.29,.73],[.29,.86],[0,.86]]),n:body(.22,.34),b:body(.11,.68),q:body(.13,.86),k:body(.15,.96),
  ball:new T.SphereGeometry(1,24,16),box:new T.BoxGeometry(1,1,1),cup:lathe([[0,0],[.15,0],[.27,.17],[.23,.18],[0,.14]]),mitre:lathe([[0,0],[.13,0],[.2,.13],[.17,.27],[.06,.4],[0,.43]]),ring:new T.TorusGeometry(1,.09,10,36)};
 const h=new T.Shape();h.moveTo(-.22,0);h.lineTo(.22,0);h.bezierCurveTo(.25,.2,.02,.25,.1,.36);h.lineTo(.34,.31);h.quadraticCurveTo(.42,.38,.34,.47);h.lineTo(.13,.65);h.lineTo(.08,.82);h.lineTo(-.02,.68);h.bezierCurveTo(-.3,.6,-.34,.25,-.22,0);
 G.head=new T.ExtrudeGeometry(h,{depth:.14,bevelThickness:.07,bevelSize:.04,bevelSegments:5,curveSegments:16});G.head.translate(0,0,-.07);
 return(t,m,white)=>{const g=new T.Group(),ball=(r,x,y,z,mt=m)=>mesh(G.ball,mt,g,x,y,z).scale.setScalar(r),ring=(r,y)=>{const o=mesh(G.ring,gold,g,0,y);o.scale.set(r,r,r);o.rotation.x=Math.PI/2};
  mesh(G[t],m,g);ring(.37,.07);ring(.29,.2);
  const crown=(y,n)=>{mesh(G.cup,m,g,0,y);ring(.25,y+.16);for(let i=0;i<n;i++){const a=i*2*Math.PI/n;ball(.045,Math.cos(a)*.24,y+.23,Math.sin(a)*.24,gold)}};
  if(t==='p'){ring(.19,.5);ball(.19,0,.68,0)}
  if(t==='r'){ring(.29,.74);for(let i=0;i<6;i++){const a=i*Math.PI/3,o=mesh(G.box,m,g,Math.cos(a)*.23,.93,Math.sin(a)*.23);o.scale.set(.1,.14,.14);o.rotation.y=-a}}
  if(t==='n'){ring(.25,.34);const o=mesh(G.head,m,g,0,.33);o.rotation.y=white?Math.PI/2:-Math.PI/2;for(const[x,y]of[[-.07,.67],[-.16,.62],[-.23,.54],[-.27,.45],[-.29,.35],[-.29,.25],[-.27,.15]]){const k=mesh(G.box,gold,o,x,y,0);k.scale.set(.11,.055,.13);k.rotation.z=.5}for(const s of[-1,1])mesh(G.ball,gold,o,.17,.55,s*.13).scale.setScalar(.03)}
  if(t==='b'){ring(.2,.68);mesh(G.mitre,m,g,0,.7);const s=mesh(G.box,gold,g,0,.9,0);s.scale.set(.025,.2,.37);s.rotation.x=.6;ball(.065,0,1.18,0,gold)}
  if(t==='q'){ring(.22,.86);crown(.88,8);ball(.11,0,1.12,0);ball(.06,0,1.27,0,gold)}
  if(t==='k'){ring(.24,.96);crown(.98,6);ball(.14,0,1.17,0);mesh(G.box,gold,g,0,1.45).scale.set(.065,.3,.065);mesh(G.box,gold,g,0,1.49).scale.set(.21,.065,.065)}
  return g}};
