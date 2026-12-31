window.Royal={};
Royal.tex=(T,w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
Royal.filigree=(g,x,y,s)=>{g.strokeStyle=g.fillStyle='#d4a13f';g.lineWidth=s/14;for(let i=0;i<4;i++){g.save();g.translate(x,y);g.rotate(i*Math.PI/2);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(s,-s*.2,s*.8,-s,s*.25,-s*.7);g.stroke();g.beginPath();g.arc(0,-s,s*.12,0,7);g.fill();g.restore()}};
