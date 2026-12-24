// The flat as data and geometry. Units are metres. x runs east, z runs south, y is up.
// All sizes are estimates read from photographs: change ROOMS, WALLS and the furniture below to match a survey.
const H = 2.85;
const ROOMS = [
  {id:'living',  name:'Living room',  r:[0,0,4.8,5],        f:'marble', at:[2.5,4.75], look:[2.3,1.2,0],  l:[[2.4,2.3,1.6],[.5,2.4,3.4],[4.3,2.3,2.6],[2.4,2.3,5.4]]},
  {id:'dining',  name:'Dining',       r:[0,5,4.8,8.6],      f:'marble', at:[2.6,5.2],  look:[2.1,1.2,8.6], l:[[2,1.9,7.1],[.6,2.4,7.9],[3.4,2.4,7.6],[4.2,2.4,9.4]]},
  {id:'foyer',   name:'Foyer',        r:[-1.5,5.15,0,7.5],  f:'marble', at:[-.95,6.4], look:[2.5,1.2,6.6], l:[[-.8,2.4,6.2],[1.6,2.3,6.6],[-.8,2.3,7],[2,2.4,4.6]]},
  {id:'small',   name:'Small room',   r:[-3.4,5.15,-1.6,7.5],f:'marble',at:[-3,7.1], look:[-1.7,1.05,5.6],l:[[-2.5,2.4,6.3],[-2.9,2.2,7],[-2.1,2.2,6.9],[-1,2.3,6]], guess:2},
  {id:'kitchen', name:'Kitchen',      r:[4.8,5.1,8,9.4],    f:'marble', at:[5.9,8.2],  look:[6.8,1.1,5],  l:[[6.2,2.3,6.3],[6.2,2.3,8],[4.4,2.4,7],[7,2,7]], guess:1},
  {id:'lounge',  name:'Family lounge',r:[3.6,9.5,8,15.1],   f:'marble', at:[6.3,14.2], look:[5.4,1.2,9.5],l:[[6,2.4,11.6],[4.5,2.4,14],[4.3,2.4,9.6],[7,2.3,13.6]]},
  {id:'study',   name:'Study',        r:[-.5,8.72,3.48,11.9],f:'wood',  at:[.7,10.4],  look:[3.5,1.2,10.4],l:[[1.5,2.4,9.6],[1.5,2.4,11.2],[2.8,1.5,10.8],[4.3,2.4,9.3]]},
  {id:'bed2',    name:'Bedroom 2',    r:[-.5,12,3.48,16.6], f:'wood',   at:[1.4,15.9], look:[1.3,1,12],   l:[[1.4,2.4,14.8],[.1,1.7,12.5],[2.5,1.8,12.6],[2.8,2.2,14.8]]},
  {id:'bath',    name:'Master bathroom',r:[3.5,16.75,6.3,18.45],f:'black',at:[5.35,17.2], look:[5.1,1.05,18.45],l:[[5.52,2.4,17.55],[4.22,2.4,17.55],[5.02,1.4,17.35],[4.82,2.2,17.75]]},
  {id:'bath2',   name:'Bathroom 2',   r:[3.6,15.2,6.3,16.65],f:'tile',  at:[5.15,15.6], look:[4.9,.9,16.65],l:[[4.4,2.4,15.9],[5.7,2.4,15.9],[5,2.2,15.7],[5,2.3,14.4]], guess:3},
  {id:'bath3',   name:'Bathroom 3',   r:[-.5,16.75,2,18.3],  f:'tile',  at:[1.25,17.15],look:[.95,.9,18.3],l:[[.1,2.4,17.5],[1.3,2.4,17.5],[.7,2.2,17.2],[1.2,2.3,15.9]], guess:3},
  {id:'bed1',    name:'Master bedroom',    r:[6.4,15.2,10.7,19.2],f:'wood',  at:[8.9,16],   look:[8.8,1.1,19.2],l:[[8.6,2.4,16.4],[7.7,1.7,18.5],[10.1,1.7,18.5],[9.8,2,16.4]]},
];
const OUTSIDE = [
  {id:'balcony',name:'Balcony', r:[.3,-1.55,4.5,-.15], f:'tile'},
  {id:'balcony2',name:'Balcony',r:[10.85,15.3,12.1,17.5],f:'tile'},
  {id:'entry',  name:'Entrance',r:[-2.33,2.55,-.15,5], f:'tile', at:[-.95,3.05], look:[-.88,1.4,5]},
];
// Wall footprints: x0,z0,x1,z1, then openings [from,to,bottom,top,kind] along the long side
const D='door',G='slider',N='window',O='open';
const WALLS = [
  [-.15,-.15,4.95,0,[[1,3.9,0,2.2,G]]],
  [-.15,0,0,8.6,[[6.1,7.4,0,2.45,O]]],
  // front door, foyer and the small room beside it
  [-3.55,5,-.15,5.15,[[-1.38,-.38,0,2.2,'main']]], [-3.55,5.15,-3.4,7.6], [-3.4,7.5,-.15,7.6], [-1.6,5.15,-1.5,7.5,[[5.36,6.14,0,2.15,D]]],
  [4.8,0,4.95,9.5,[[5.25,9.35,0,2.45,O]]],
  [4.95,5,8,5.1], [8,5,8.15,15.1,[[6.4,7.6,1.1,2.1,N],[10.8,12.3,.85,2.15,N]]],
  [-.65,8.6,3.6,8.72], [-.65,8.72,-.5,16.75,[[9.8,10.9,.95,2.1,N],[13,14.4,.8,2.05,N]]],
  [3.48,8.72,3.6,16.75,[[8.86,9.74,0,2.15,D],[12.14,13.02,0,2.15,D]]],
  [-.5,11.9,3.48,12], [-.5,16.6,3.48,16.75,[[.9,1.65,0,2.1,D]]],
  [-.65,16.75,-.5,18.42], [-.5,18.3,2.12,18.42], [2,16.75,2.12,18.3],
  [4.95,9.4,8,9.5], [3.6,15.1,10.85,15.2,[[4.75,5.55,0,2.15,D],[7.1,7.98,0,2.15,D]]],
  [6.3,15.2,6.4,19.35,[[16.95,17.63,0,2.1,D]]], [3.6,16.65,6.3,16.75], [3.38,16.75,3.5,18.57], [3.5,18.45,6.3,18.57],
  [6.4,19.2,10.85,19.35,[[7.12,8.15,.95,2.1,N]]], [10.7,15.2,10.85,19.2,[[15.6,17.2,0,2.2,G]]],
];
const SOLIDS=[];           // what you bump into; furniture is also drawn on the plan
let HOUSE;

function buildHouse(scene){
  let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, T=THREE;
  let ROT=null,RX=0,RZ=0; // quarter turn used for the entrance lobby and the master bathroom
  const turn=(x,z)=>{RX=x;RZ=z;ROT=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(x,0,z)};
  let OX=0; // sideways shift used while furnishing bedroom 1 and the bathroom
  const hit=(x0,z0,x1,z1,kind)=>ROT?SOLIDS.push({x0:RX-z1,z0:RZ+x0,x1:RX-z0,z1:RZ+x1,kind}):SOLIDS.push({x0:x0+OX,z0,x1:x1+OX,z1,kind});

  /* ---------- painted textures ---------- */
  const tex=(px,py,metres,metresY,paint,rot)=>{const c=document.createElement('canvas');c.width=px;c.height=py;paint(c.getContext('2d'),px,py);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/metres,1/metresY);t.anisotropy=8;if(rot)t.rotation=rot;return t};
  const fill=(g,c,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h)};
  const veins=(g,w,h,n,col,wd,ang=.5)=>{g.strokeStyle=col;for(let i=0;i<n;i++){let x=rnd()*w,y=rnd()*h,a=ang+(rnd()-.5)*1.5;g.lineWidth=wd*(.3+rnd());for(const [ox,oy] of [[0,0],[w,0],[-w,0],[0,h],[0,-h]]){const s=seed;g.beginPath();let px=x+ox,py=y+oy,b=a;g.moveTo(px,py);for(let k=0;k<14;k++){b+=(rnd()-.5)*.7;px+=Math.cos(b)*w/22;py+=Math.sin(b)*w/22;g.lineTo(px,py)}g.stroke();if(ox!==0||oy!==-h)seed=s}}};
  const cloud=(g,w,h,n,cols,r)=>{for(let i=0;i<n;i++){const x=rnd()*w,y=rnd()*h,q=r*(.4+rnd());for(const ox of [-w,0,w])for(const oy of [-h,0,h]){const k=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,q);k.addColorStop(0,cols[i%cols.length]);k.addColorStop(1,'transparent');g.fillStyle=k;g.fillRect(x+ox-q,y+oy-q,2*q,2*q)}}};
  const grain=(base,dark,light)=>(g,w,h)=>{fill(g,base,w,h);for(let i=0;i<420;i++){g.fillStyle=rnd()<.5?dark:light;g.globalAlpha=.05+rnd()*.13;g.fillRect(rnd()*w,0,.6+rnd()*3,h)}g.globalAlpha=1};
  const flutes=(a,b,c,n)=>(g,w,h)=>{const s=w/n;for(let i=0;i<n;i++){const k=g.createLinearGradient(i*s,0,i*s+s,0);k.addColorStop(0,b);k.addColorStop(.12,b);k.addColorStop(.3,c);k.addColorStop(.75,a);k.addColorStop(1,b);g.fillStyle=k;g.fillRect(i*s,0,s+1,h)}};
  const std=(o,rough=.8,metal=0,ei=.55)=>new T.MeshStandardMaterial({roughness:rough,metalness:metal,envMapIntensity:ei,...(typeof o==='string'?{color:o}:o)});

  const M={
    paint:std('#f3e9db',.95), white:std('#f4efe6',.7), ceil:std('#f6f0e6',1),
    lacquer:std('#e2d8c9',.42), line:std('#3a322b',.8),
    marble:std({map:tex(1024,1024,2.4,2.4,(g,w,h)=>{fill(g,'#b3aba1',w,h);cloud(g,w,h,60,['rgba(204,197,188,.35)','rgba(158,150,142,.3)'],230);veins(g,w,h,42,'rgba(226,220,212,.42)',2.4,.6);veins(g,w,h,24,'rgba(122,113,106,.25)',1.6,.6);g.strokeStyle='rgba(90,82,76,.45)';g.lineWidth=1.5;g.strokeRect(0,0,w,h)})},.16,0,.9),
    wood:std({map:tex(1200,1200,1.32,1.32,(g,w)=>{const n=6,u=w/12,tones=['#a5764e','#9d6f48','#ad7f57','#966843','#a87950'];const P=(x,y,a,b)=>{const c=tones[Math.floor(rnd()*5)],s=seed;for(const ox of [-w,0])for(const oy of [-w,0]){seed=s;g.save();g.translate(x*u+ox,y*u+oy);g.beginPath();g.rect(0,0,a*u,b*u);g.clip();g.fillStyle=c;g.fillRect(0,0,a*u,b*u);for(let i=0;i<16;i++){g.fillStyle=rnd()<.5?'rgba(80,38,14,.13)':'rgba(255,205,150,.1)';a>b?g.fillRect(0,rnd()*u,a*u,1+rnd()*4):g.fillRect(rnd()*u,0,1+rnd()*4,b*u)}g.strokeStyle='rgba(74,36,14,.55)';g.lineWidth=2;g.strokeRect(0,0,a*u,b*u);g.restore()}};
      for(let k=0;k<12;k++){P(k%12,k,n,1);P((k+11)%12,k,1,n)}},Math.PI/4)},.42,0,.6),
    black:std({map:tex(1024,1024,1.7,1.7,(g,w,h)=>{fill(g,'#17181a',w,h);cloud(g,w,h,40,['rgba(52,54,58,.5)','rgba(6,6,8,.5)'],150);veins(g,w,h,13,'rgba(200,198,196,.3)',1.2,.7);veins(g,w,h,4,'rgba(236,230,226,.85)',7,.7);veins(g,w,h,5,'rgba(170,122,98,.6)',3,1)})},.5,0,.5),
    stone:std({map:tex(512,512,1.2,1.2,(g,w,h)=>{fill(g,'#3d352d',w,h);cloud(g,w,h,30,['rgba(70,60,50,.4)','rgba(35,30,26,.4)'],90)})},.4),
    tile:std({map:tex(512,512,.6,.6,(g,w,h)=>{fill(g,'#cfc3b3',w,h);cloud(g,w,h,14,['rgba(226,216,202,.5)'],120);g.strokeStyle='#a89c8d';g.lineWidth=4;g.strokeRect(0,0,w,h)})},.5),
    teak:std({map:tex(512,512,.9,1.8,grain('#86552f','#462610','#ad7b4c'))},.5),
    walnut:std({map:tex(512,512,.8,1.8,grain('#5f3b25','#2b170c','#83573a'))},.5),
    oak:std({map:tex(512,512,.7,1.8,grain('#b98f66','#86603c','#d5b18a'))},.6),
    teakF:std({map:tex(512,8,.32,1,flutes('#8f5c34','#3f210d','#a87447',8))},.55),
    oakF:std({map:tex(512,8,.24,1,flutes('#ab7d54','#613e22','#c39a70',12))},.6),
    whiteF:std({map:tex(512,8,.32,1,flutes('#efe6d8','#b9ab98','#fbf5ea',10))},.8),
    greyF:std({map:tex(512,8,.4,1,flutes('#cdc0b0','#87796a','#dccfbf',10))},.8),
    blackF:std({map:tex(512,8,.24,1,flutes('#1b1b1d','#050506','#34343a',14))},.6,0,.22),
    grass:std({map:tex(1024,512,1.15,.5,(g,w,h)=>{fill(g,'#a8967e',w,h);for(let i=0;i<1500;i++){g.fillStyle=rnd()<.5?'rgba(120,96,68,.16)':'rgba(236,220,194,.17)';g.fillRect(rnd()*w-100,rnd()*h,60+rnd()*420,1+rnd()*2)}g.fillStyle='#d5c5ac';g.fillRect(0,0,w,7);g.fillRect(0,h/2,w,7);g.fillRect(0,0,7,h)})},.85),
    travertine:std({map:tex(512,512,1.3,2.6,grain('#cbbda9','#9f8d76','#e9dfce'))},.75),
    fabric:std({map:tex(256,256,.25,.25,(g,w,h)=>{fill(g,'#dccbb4',w,h);for(let i=0;i<3800;i++){g.fillStyle=rnd()<.5?'rgba(130,108,82,.17)':'rgba(255,248,234,.24)';g.fillRect(rnd()*w,rnd()*h,3,3)}})},1,0,.4),
    linen:std('#f0e6d8',1,0,.4), taupe:std('#a69079',1,0,.4), sage:std('#76794f',1,0,.4), drape:std({map:tex(256,8,.5,1,flutes('#c0aa92','#816c58','#d5c2ab',4))},1,0,.4),
    rug:std({map:tex(512,512,1.4,1.4,(g,w,h)=>{fill(g,'#cdb99d',w,h);cloud(g,w,h,50,['rgba(224,208,182,.35)','rgba(182,160,130,.25)'],60);for(let i=0;i<4500;i++){g.fillStyle=rnd()<.5?'rgba(110,86,60,.16)':'rgba(255,244,222,.2)';g.fillRect(rnd()*w,rnd()*h,5,2)}})},1,0,.3),
    brass:std('#b98a45',.28,1,1.3), metal:std('#17181a',.45,.4), steel:std('#9b9b9a',.25,1,1.1), screen:std('#070809',.55,0,.45), ink:std('#1c1c1f',.4,0,.8),
    leaf:std({color:'#3f6b2d',side:T.DoubleSide},.7), leaf2:std({color:'#6f7d4b',side:T.DoubleSide},.7), pot:std('#e8ddcd',.7), petal:std({color:'#fdf7ec',side:T.DoubleSide,emissive:'#4a3a28'},.9), pink:std('#e0509a',.7), red:std('#c22a22',.5), book:std('#5c5148',.9), book2:std('#ddd0bd',.9), book3:std('#33475a',.9),
    mint:std('#cddfcf',.12,0,.9), mirror:std('#cfc9c0',.04,1,1.25), sheer:new T.MeshStandardMaterial({color:'#fffaf2',transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false}),
    glass:new T.MeshStandardMaterial({color:'#cfe2ea',transparent:true,opacity:.14,roughness:.05,depthWrite:false}),
    smoke:new T.MeshStandardMaterial({color:'#1d252c',transparent:true,opacity:.86,roughness:.18,envMapIntensity:1.2}),
    lamp:new T.MeshBasicMaterial({color:'#fff0d2'}), cap:new T.MeshBasicMaterial({color:'#4a2817'}),
  };

  /* ---------- merge everything that shares a material ---------- */
  const bins=new Map(), m4=new T.Matrix4(), q=new T.Quaternion(), e=new T.Euler();
  const put=(mat,geo,x=0,y=0,z=0,rx=0,ry=0,rz=0,keep)=>{const g=geo.index?geo.toNonIndexed():geo.clone();m4.compose(new T.Vector3(x+OX,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(1,1,1));g.applyMatrix4(m4);if(ROT)g.applyMatrix4(ROT);
    if(!keep){const p=g.attributes.position.array,n=g.attributes.normal.array,u=g.attributes.uv.array;for(let i=0;i<p.length/3;i+=3){const a=[0,1,2].map(k=>Math.abs(n[i*3+k]+n[i*3+3+k]+n[i*3+6+k]));const ax=a[1]>=a[0]&&a[1]>=a[2]?1:a[0]>a[2]?0:2;for(let k=i;k<i+3;k++){u[k*2]=ax===0?p[k*3+2]:p[k*3];u[k*2+1]=ax===1?p[k*3+2]:p[k*3+1]}}}
    (bins.get(mat)||bins.set(mat,[]).get(mat)).push(g)};
  const B=(mat,x0,y0,z0,x1,y1,z1)=>put(mat,new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0)),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
  const F=(mat,x0,y0,z0,x1,y1,z1,k='item')=>{B(mat,x0,y0,z0,x1,y1,z1);hit(Math.min(x0,x1),Math.min(z0,z1),Math.max(x0,x1),Math.max(z0,z1),k)};
  const soft=(w,h,d,r,puff=0)=>{const n=8,g=new T.BoxGeometry(w,h,d,n,n,n),p=g.attributes.position,nr=g.attributes.normal,half=[w/2,h/2,d/2];r=Math.min(r,...half);const v=[0,0,0],o=[0,0,0];
    for(let i=0;i<p.count;i++){for(let k=0;k<3;k++){const c=p.array[i*3+k]/half[k],ix=Math.round((c+1)*n/2),I=half[k]-r;v[k]=ix<=3?-I-r*(1-ix/3):ix>=5?I+r*((ix-5)/3):0;o[k]=Math.max(-I,Math.min(I,v[k]))}
      let d0=v.map((a,k)=>a-o[k]),L=Math.hypot(...d0)||1;const u=v.map((a,k)=>a/half[k]);const bulge=puff?puff*(1-u[0]*u[0])*(1-u[1]*u[1])*Math.sign(d0[2]):0;for(let k=0;k<3;k++){p.array[i*3+k]=o[k]+d0[k]/L*r;nr.array[i*3+k]=d0[k]/L}p.array[i*3+2]+=bulge}if(puff)g.computeVertexNormals();return g};
  const S=(mat,x0,y0,z0,x1,y1,z1,r=.05)=>put(mat,soft(x1-x0,y1-y0,z1-z0,r),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
  const C=(mat,x,y0,z,y1,r,r2=r,seg=28)=>put(mat,new T.CylinderGeometry(r2,r,y1-y0,seg),x,(y0+y1)/2,z);
  const rod=(mat,a,b,r)=>{const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A),g=new T.CylinderGeometry(r,r,D.length(),8);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),D.clone().normalize()));put(mat,g,...A.addScaledVector(D,.5).toArray())};
  const ball=(mat,x,y,z,r,sy=1)=>{const g=new T.SphereGeometry(r,16,12);g.scale(1,sy,1);put(mat,g,x,y,z)};

  /* ---------- light spill, drawn as soft gradients ---------- */
  const glowT=(paint)=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');paint(g);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
  const lin=glowT(g=>{const k=g.createLinearGradient(0,0,0,128);k.addColorStop(0,'#ffdcae');k.addColorStop(.15,'#b99468');k.addColorStop(.5,'#443322');k.addColorStop(1,'#000');g.fillStyle=k;g.fillRect(0,0,128,128)});
  const rad=glowT(g=>{g.fillStyle='#000';g.fillRect(0,0,128,128);const k=g.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'#ffdcae');k.addColorStop(.3,'#806445');k.addColorStop(1,'#000');g.fillStyle=k;g.fillRect(0,0,128,128)});
  const add=(map,o)=>new T.MeshBasicMaterial({map,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:o});
  M.lin=add(lin,.55);M.rad=add(rad,.6);
  // face: n = looks north (-z), s, e (+x), w, u = up
  const FACE={s:[0,0],n:[0,Math.PI],e:[0,Math.PI/2],w:[0,-Math.PI/2],u:[-Math.PI/2,0]};
  const glow=(face,x,y,z,w,h,up,m=M.lin)=>{const g=new T.PlaneGeometry(w,h);if(up)g.rotateZ(Math.PI);put(m,g,x,y,z,FACE[face][0],FACE[face][1],0,1)};
  const shadeT=glowT(g=>{g.clearRect(0,0,128,128);g.filter='blur(9px)';g.fillStyle='#1a0f08';g.fillRect(22,22,84,84)});
  M.shade=new T.MeshBasicMaterial({map:shadeT,transparent:true,depthWrite:false,opacity:.5,polygonOffset:true,polygonOffsetFactor:-2});
  const shade=(x0,z0,x1,z1,y=.004)=>{const w=x1-x0,d=z1-z0;put(M.shade,new T.PlaneGeometry(w*1.52+.05,d*1.52+.05),(x0+x1)/2,y,(z0+z1)/2,-Math.PI/2,0,0,1)};

  /* ---------- shell ---------- */
  for(const r of [...ROOMS,...OUTSIDE]){const [a,b,c,d]=r.r;B(M[r.f],a-.13,-.12,b-.13,c+.01,r.f==='marble'?-.002:0,d+.01)}
  B(M.marble,3.47,-.12,8.5,4.95,-.002,9.6);
  const ceil=(x0,z0,x1,z1)=>B(M.ceil,x0,H,z0,x1,H+.12,z1);
  ceil(-.15,-1.6,4.95,8.6);ceil(4.95,5,8.15,15.1);ceil(-.65,8.6,4.95,15.1);ceil(-.65,15.1,12.1,19.35);ceil(-2.5,2.4,-.15,5);ceil(-3.55,5,-.15,7.6);
  const skirt=(r,o)=>{ // skirting on both sides of a wall run
    const [x0,z0,x1,z1]=r,h=.09,t=.012;for(const s of [0,1]){const vert=z1-z0>x1-x0,x=vert?(s?x1:x0-t):x0,z=vert?z0:(s?z1:z0-t),cx=vert?(s?x1+.2:x0-.2):(x0+x1)/2,cz=vert?(z0+z1)/2:(s?z1+.2:z0-.2);
      const room=ROOMS.find(q=>cx>q.r[0]&&cx<q.r[2]&&cz>q.r[1]&&cz<q.r[3]);if(!room||room.f==='black')continue;B(room.f==='wood'?M.oak:M.stoneG,x,0,z,vert?x+t:x1,h,vert?z1:z+t)}};
  M.stoneG=std('#a39b92',.35);
  for(const [x0,z0,x1,z1,ops=[]] of WALLS){const v=z1-z0>x1-x0,lo=v?z0:x0,hi=v?z1:x1;
    const seg=(a,b,y0,y1)=>{if(b-a<.005||y1-y0<.005)return;v?B(M.paint,x0,y0,a,x1,y1,b):B(M.paint,a,y0,z0,b,y1,z1)};
    const foot=(a,b)=>v?[x0,a,x1,b]:[a,z0,b,z1];
    let p=lo;for(const [a,b,y0,y1,k] of [...ops,[hi,hi,0,0]]){
      if(a>p+.001){seg(p,a,0,H);hit(...foot(p,a),'wall');const f=foot(p,a);
        const cuts=[f];ROOMS.forEach(r=>{for(const i of v?[1,3]:[0,2])for(const c of cuts.slice()){const q=r.r[i],j=v?1:0;if(q>c[j]+.02&&q<c[j+2]-.02){const d=c.slice();d[j]=q;c[j+2]=q;cuts.push(d)}}});cuts.forEach(c=>skirt(c));
        B(M.cap,f[0],2.27,f[1],f[2],2.279,f[3])}
      if(k){seg(a,b,0,y0);seg(a,b,y1,H);if(k===N||k===G)hit(...foot(a,b),k===G?'slider':'window');opening(v,x0,z0,x1,z1,a,b,y0,y1,k)}p=b}}
  function opening(v,x0,z0,x1,z1,a,b,y0,y1,k){
    // box in wall coordinates: along the wall, up, and across it
    const Q=(m,s0,h0,c0,s1,h1,c1)=>v?B(m,x0+c0,h0,s0,x0+c1,h1,s1):B(m,s0,h0,z0+c0,s1,h1,z0+c1);const t=v?x1-x0:z1-z0,mid=t/2;
    if(k===D||k==='main'){const f=.06,m=k===D?M.walnut:M.teak;Q(m,a,0,-.03,a+f,y1,t+.03);Q(m,b-f,0,-.03,b,y1,t+.03);Q(m,a,y1-f,-.03,b,y1,t+.03)}
    if(k===G){for(const s of [a,(a+b)/2-.03,b-.06])Q(M.metal,s,0,mid-.03,s+.06,y1,mid+.03);Q(M.metal,a,y1-.06,mid-.03,b,y1,mid+.03);Q(M.metal,a,0,mid-.03,b,.05,mid+.03);Q(M.glass,a,.05,mid-.004,b,y1,mid+.004)}
    if(k===N){const w=.05;for(const s of [a,(a+b)/2-.03,b-.05])Q(M.white,s,y0,mid-.03,s+.05,y1,mid+.03);Q(M.white,a,y1-w,mid-.03,b,y1,mid+.03);Q(M.white,a-.04,y0-.03,-.03,b+.04,y0+.03,t+.03);Q(M.glass,a,y0,mid-.004,b,y1,mid+.004);
      const o=mid+.045,s=b-a,h=y1-y0;for(const f of [.22,.7])Q(M.metal,a+s*f,y0,o,a+s*f+.012,y1,o+.012);for(const f of [.07,.46,.56,.92])Q(M.metal,a,y0+h*f,o,b,y0+h*f+.012,o+.012);Q(M.metal,a+s*.38,y0+h*.56,o,a+s*.38+.012,y0+h*.92,o+.012)}}

  // Open door leaf. hinge x,z; dir = which way the leaf points
  const leaf=(x,z,dir,w,m=M.teak,mf=M.teakF)=>{const g=.04,h=2.08;const L=(mt,a,b,y0,y1,o=0)=>{const [dx,dz]=dir;dx?B(mt,x+dx*a,y0,z-g/2-o,x+dx*b,y1,z+g/2+o):B(mt,x-g/2-o,y0,z+dz*a,x+g/2+o,y1,z+dz*b)};
    L(m,.0,w,.01,h);L(mf,.1,.32,.01,h,.003);for(const y of [.55,1.5])L(M.line,.32,w,y,y+.006,.002);L(M.metal,w-.1,w-.06,.95,1.2,.012);L(M.metal,w-.2,w-.06,1.1,1.122,.05);const [dx,dz]=dir;hit(Math.min(x,x+dx*w)-(dz?.03:0),Math.min(z,z+dz*w)-(dx?.03:0),Math.max(x,x+dx*w)+(dz?.03:0),Math.max(z,z+dz*w)+(dx?.03:0),'leaf')};
  leaf(3.44,8.84,[-1,0],.84); leaf(3.44,12.08,[-1,0],.84,M.walnut,M.walnut); OX=1; leaf(6.09,15.25,[0,1],.82); leaf(3.72,15.25,[0,1],.74,M.walnut,M.walnut); OX=0;

  /* ---------- pieces used more than once ---------- */
  const spots=(x,z)=>{C(M.white,x,H-.012,z,H,.055);C(M.lamp,x,H-.018,z,H-.008,.036)};
  const fan=(x,z,y=2.42)=>{C(M.white,x,y,z,H,.014);C(M.white,x,H-.06,z,H,.06);C(M.brass,x,y-.03,z,y+.08,.1);C(M.white,x,y-.09,z,y-.02,.085,.1);for(let i=0;i<3;i++){const a=i*2.094+.4,g=new T.BoxGeometry(.56,.008,.12);g.translate(.38,0,0);put(M.white,g,x,y+.02,z,.12,a,0)}};
  const plate=(face,x,y,z,w=.24)=>{const d=.012;face==='x'?B(M.metal,x-d,y-.045,z-w/2,x+d,y+.045,z+w/2):B(M.metal,x-w/2,y-.045,z-d,x+w/2,y+.045,z+d)};
  const sconce=(x,z,out,face)=>{C(M.metal,x,1.28,z+out*.07,1.95,.008);const g=new T.CylinderGeometry(.045,.045,.07,20);g.rotateX(Math.PI/2);put(M.metal,g,x,1.53,z+out*.035);B(M.lamp,x-.004,1.3,z+out*.05,x+.004,1.93,z+out*.06);glow(face,x,1.6,z+out*.012,.55,1,0,M.rad)};
  const mushroom=(x,y,z,m=M.brass)=>{C(m,x,y,z,y+.14,.05,.045);C(m,x,y+.14,z,y+.17,.012);const g=new T.SphereGeometry(.11,20,10,0,7,0,1.6);g.scale(1,.75,1);put(M.lamp,g,x,y+.17,z)};
  const books=(x,y,z,n=3,al='x')=>{let h=y;for(let i=0;i<n;i++){const t=.022+rnd()*.012,w=.22-i*.012;al==='x'?B([M.book2,M.book,M.book3][i%3],x-w/2,h,z-.07,x+w/2,h+t,z+.07):B([M.book3,M.book2,M.book][i%3],x-.07,h,z-w/2,x+.07,h+t,z+w/2);h+=t+.002}};
  const upright=(x,y,z,n,ax)=>{let p=0;for(let i=0;i<n;i++){const t=.022+rnd()*.018,h=.18+rnd()*.07,m=[M.book,M.book2,M.book2,M.book3][i%4];ax==='z'?B(m,x-.07,y,z+p,x+.07,y+h,z+p+t):B(m,x+p,y,z-.07,x+p+t,y+h,z+.07);p+=t+.003}};
  const leafG=(l,w)=>{const s=new T.Shape();s.moveTo(0,0);s.quadraticCurveTo(w,l*.45,0,l);s.quadraticCurveTo(-w,l*.45,0,0);return new T.ShapeGeometry(s,4)};
  const bush=(x,y,z,r,n,m=M.leaf,l=.09,w=.04)=>{for(let i=0;i<n;i++){const a=rnd()*6.28,t=rnd()*1.3,d=r*(.3+rnd()*.7);put(m,leafG(l,w),x+Math.cos(a)*Math.sin(t)*d,y+Math.cos(t)*d,z+Math.sin(a)*Math.sin(t)*d,rnd()*1.6,rnd()*6.28,rnd()-.5)}};
  const trail=(x,y,z,len,n=16)=>{for(let k=0;k<3;k++)for(let i=0;i<n;i++)put(M.leaf,leafG(.07,.04),x+(rnd()-.5)*.08,y-len*i/n*(1-k*.2),z+(k-1)*.06+(rnd()-.5)*.07,rnd()*.8,rnd()*6.28,rnd()*2)};
  const pillow=(m,x,y,z,s,ry,tilt=-.28,h=s)=>put(m,soft(s,h,.1,.05,.05),x,y,z,tilt*Math.cos(ry),ry,tilt*Math.sin(ry));
  const mirrorLed=(z0,z1,x)=>{glassy('x',x-.016,z0,z1,.12,2.75,'bed2');const L=(a,b,c,d)=>B(M.lamp,x-.02,a,b,x-.012,c,d);L(.2,z0+.05,.225,z1-.05);L(2.64,z0+.05,2.665,z1-.05);L(.2,z0+.05,2.665,z0+.075);L(.2,z1-.075,2.665,z1-.05)};
  const ac=(x0,y,z0,x1,z1)=>S(M.white,x0,y,z0,x1,y+.28,z1,.05);

  // Mirrors stay separate so the page can render a true reflection in the nearest one
  const mirrors=[];function glassy(ax,at,a,b,y0,y1,room,g,cy,cz){g=g||new T.PlaneGeometry(b-a,y1-y0);const m=new T.Mesh(g,M.mirror),c=(a+b)/2,y=cy||(y0+y1)/2;if(ax==='x'){m.position.set(at+OX,y,cz||c);m.rotation.y=-Math.PI/2}else if(ax==='n'){m.position.set(a,y,at);m.rotation.y=Math.PI}else m.position.set(c+OX,y,at);const n=ax==='x'?new T.Vector3(-1,0,0):ax==='n'?new T.Vector3(0,0,-1):new T.Vector3(0,0,1);mirrors.push({mesh:m,room,plane:new T.Plane().setFromNormalAndCoplanarPoint(n,m.position)});scene.add(m)}

  /* ---------- living ---------- */
  B(M.teakF,0,0,3.75,.03,H-.12,4.35);B(M.white,0,H-.12,0,.25,H,5);glow('e',.012,2.36,2.4,4.7,.75);
  for(const z of [2.55,3.25]){B(M.walnut,0,1.15,z-.3,.035,2.1,z+.3);const g=new T.PlaneGeometry(.55,.9);if(!M.art)M.art=std({map:(()=>{const t=tex(256,420,1,1,(g,w,h)=>{const k=g.createLinearGradient(0,0,0,h);[[0,'#e7d8c1'],[.42,'#dcc7a6'],[.56,'#a77a4d'],[.62,'#6d4d33'],[.7,'#b9966c'],[1,'#ddcbb0']].forEach(s=>k.addColorStop(...s));g.fillStyle=k;g.fillRect(0,0,w,h);cloud(g,w,h,34,['rgba(240,228,206,.5)','rgba(140,96,58,.35)'],40)});return t})()},1);put(M.art,g,.038,1.625,z,0,Math.PI/2,0,1)}
  B(M.drape,.12,0,.08,.85,2.65,.2);B(M.drape,4,0,.08,4.72,2.65,.2);B(M.sheer,.85,0,.12,1.3,2.65,.13);B(M.sheer,3.65,0,.12,4,2.65,.13);B(M.white,0,2.6,0,4.8,H,.25);
  ac(1.75,2.3,.25,3.05,.48);
  // L-shaped sofa along the west wall
  shade(.08,.75,1.1,4.05);shade(1,.75,2.35,1.8);
  S(M.fabric,.1,.08,.8,1.05,.4,4,.05);S(M.fabric,1,.08,.8,2.3,.4,1.75,.05);S(M.fabric,.08,.3,.8,.34,.82,4,.09);S(M.fabric,.1,.1,3.78,1.05,.64,4.02,.06);
  for(let i=0;i<3;i++){S(M.fabric,.3,.38,1.74+i*.68,1.06,.53,2.41+i*.68,.06);S(M.fabric,.3,.5,1.76+i*.68,.52,.88,2.4+i*.68,.09)}S(M.fabric,.3,.38,.8,2.3,.53,1.74,.06);S(M.fabric,.3,.38,.68,1.7,.82,.92,.08);
  hit(.05,.68,1.08,4.05,'item');hit(1,.68,2.32,1.78,'item');
  pillow(M.fabric,.68,.74,1.08,.44,.5);pillow(M.sage,1.05,.74,1.08,.42,.1);pillow(M.linen,1.42,.72,1.08,.4,-.1);pillow(M.fabric,.64,.74,3.45,.46,1.5);pillow(M.sage,.66,.73,3.05,.42,1.3);
  // rug, tables, ottomans
  B(M.rug,.75,0,1.4,4.05,.014,4.35);shade(1.75,2,3,3.05,.02);C(M.black,2.35,.03,2.55,.36,.55);C(M.black,2.35,.36,2.55,.39,.57);hit(1.8,2,2.9,3.1,'round');
  C(M.brass,3.1,.4,2,.44,.32);C(M.metal,3.1,.02,2,.4,.05);C(M.metal,3.1,.014,2,.03,.24);hit(2.85,1.75,3.38,2.28,'round');C(M.brass,3.1,.44,2,.48,.16,.18);
  books(2.15,.39,2.75,2);C(M.glass,2.5,.39,2.5,.55,.05,.07);bush(2.5,.56,2.5,.17,40);for(const [a,b,c] of [[-.07,.68,.04],[.07,.69,.05],[0,.73,-.05],[.02,.66,.1]])ball(M.linen,2.5+a,b,2.5+c,.075);
  for(const [x,z] of [[2.35,3.85],[3,3.85]]){shade(x-.28,z-.28,x+.28,z+.28,.02);C(M.brass,x,.014,z,.07,.27);put(M.fabric,soft(.6,.38,.6,.17),x,.25,z);C(M.fabric,x,.1,z,.38,.295);hit(x-.29,z-.29,x+.29,z+.29,'round')}
  // side table and lamp
  C(M.brass,.42,0,4.45,.52,.2);C(M.tile,.42,.52,4.45,.55,.29);hit(.14,4.17,.7,4.73,'round');C(M.brass,.35,.55,4.4,.78,.075,.06);C(M.brass,.35,.78,4.4,.92,.02);{const g=new T.SphereGeometry(.2,24,12,0,7,0,1.57);g.scale(1,.8,1);put(M.brass,g,.35,.9,4.4)}C(M.pot,.55,.55,4.55,.64,.05,.06);bush(.55,.64,4.55,.1,36,M.leaf,.06,.035);
  // palm
  C(M.pot,.55,0,.45,.35,.17,.2);hit(.35,.25,.75,.65,'round');for(let i=0;i<11;i++){const a=i*2.4,r=.45+rnd()*.25,top=1.25+rnd()*.45;for(let k=2;k<13;k++){const t=k/12,x=.6+Math.cos(a)*r*t*t,z=.55+Math.sin(a)*r*t*t*.6,y=.35+(top-.35)*Math.sin(t*1.75);for(const s of [-1,1])put(M.leaf,leafG(.26*(1.2-t*.6),.022),x,y,z,.7,-a+s*1.1,s*.9)}rod(M.leaf,[.6,.3,.5],[.6+Math.cos(a)*r*.3,.35+(top-.35)*.8,.55+Math.sin(a)*r*.18],.008)}
  // TV wall, lit shelves and the rounded cabinet
  B(M.whiteF,4.77,0,.3,4.8,H,5.24);B(M.white,4.66,.5,1,4.74,2.2,4.05);glow('w',4.76,2.45,2.5,3.1,.55,1);glow('w',4.76,.26,2.5,3.1,.48);hit(4.62,1,4.8,4.05,'item');
  B(M.screen,4.61,.9,1.75,4.65,1.72,3.2);for(const y of [1.2,1.58,1.95])B(M.white,4.5,y,4.05,4.78,y+.03,4.6);F(M.white,4.45,0,4.05,4.8,.8,4.6);glow('w',4.765,1.6,4.32,.5,1.5,0,M.rad);B(M.lamp,4.755,.85,4.05,4.765,2.2,4.075);
  put(M.white,soft(.4,1.75,.62,.12),4.62,1.32,4.92);hit(4.42,4.6,4.82,5.24,'item');C(M.pot,4.62,1.98,4.3,2.1,.055,.07);bush(4.62,2.1,4.3,.11,34,M.leaf,.07,.04);trail(4.5,2.1,4.25,.75);ball(M.brass,4.63,1.68,4.3,.055,1.3);C(M.brass,4.63,1.74,4.3,1.82,.02);books(4.62,.8,4.32,2,'z');put(M.walnut,new T.TorusGeometry(.055,.022,10,20),4.62,.94,4.32,0,1.57,0);
  // ceiling track
  {const p=[[4,1.2],[4,3.4]],q=[[.9,1.2],[.9,3.9]];const y=H-.006;B(M.ink,1.2,y,1.1,3.6,H,1.125);B(M.ink,.9,y,1.4,.925,H,3.6);B(M.ink,3.875,y,1.4,3.9,H,3.2);B(M.ink,1.2,y,3.875,3.9,H,3.9);const arc=(cx,cz,a)=>{for(let i=0;i<6;i++){const t=a+i*.262,x=cx+Math.cos(t+.13)*.288,z=cz+Math.sin(t+.13)*.288;put(M.ink,new T.BoxGeometry(.08,.006,.025),x,H-.003,z,0,-(t+.13)+Math.PI/2,0)}};arc(1.2,1.4,Math.PI);arc(3.6,1.4,-Math.PI/2);arc(1.2,3.6,Math.PI/2)}
  fan(2.4,2.5);
  // balcony rail
  const rail=(x0,z0,x1,z1)=>{const n=Math.round(Math.hypot(x1-x0,z1-z0)/.13);rod(M.metal,[x0,1.05,z0],[x1,1.05,z1],.022);rod(M.metal,[x0,.12,z0],[x1,.12,z1],.012);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n;C(M.metal,x,.1,z,1.05,.008,.008,6)}hit(Math.min(x0,x1)-.03,Math.min(z0,z1)-.03,Math.max(x0,x1)+.03,Math.max(z0,z1)+.03,'rail')};
  rail(.3,-1.5,4.5,-1.5);rail(.3,-1.5,.3,-.15);rail(4.5,-1.5,4.5,-.15);rail(12.05,15.3,12.05,17.5);rail(10.85,15.33,12.05,15.33);rail(10.85,17.47,12.05,17.47);

  /* ---------- dining ---------- */
  const z8=8.6;B(M.blackF,.02,0,z8-.03,.68,2.62,z8);B(M.blackF,2.92,0,z8-.03,3.6,2.62,z8);B(M.white,0,2.62,z8-.28,3.7,H,z8);
  {const t=tex(8,512,1,1,(g,w,h)=>{const k=g.createLinearGradient(0,0,0,h);[[0,'#f2b444'],[.12,'#cf9336'],[.5,'#b07b31'],[.66,'#6d5132'],[1,'#41332a']].forEach(s=>k.addColorStop(...s));g.fillStyle=k;g.fillRect(0,0,w,h)});M.gold=std({map:t},.36,.45,1);put(M.gold,new T.PlaneGeometry(2.24,2.62),1.8,1.31,z8-.03,0,Math.PI,0,1)}
  for(const x of [1.02,2.58])B(M.line,x,0,z8-.034,x+.006,2.62,z8-.03);glow('n',1.8,2.3,z8-.04,3.5,.65);glow('e',.012,2.4,8,1.2,.7);
  shade(.75,6.7,2.85,7.65);B(M.black,.75,.72,6.68,2.85,.76,7.66);for(const x of [1.05,2.55]){C(M.ink,x,0,7.17,.72,.17);for(const s of [-1,1])B(M.brass,x-.012,0,7.17+s*.17-.004,x+.012,.72,7.17+s*.17+.004)}hit(.75,6.68,2.85,7.66,'item');
  const chair=(x,z,ry)=>{const P=(m,g,a,b,c,rx=0,r=0)=>{const s=Math.sin(ry),k=Math.cos(ry);put(m,g,x+a*k+c*s,b,z-a*s+c*k,rx,ry+r,0)};P(M.linen,soft(.5,.12,.5,.05),0,.45,0);P(M.linen,soft(.5,.46,.09,.045),0,.72,.24);for(const s of [-1,1])P(M.linen,soft(.08,.3,.4,.04),s*.24,.62,.08);for(const a of [-.2,.2])for(const c of [-.18,.2]){const k=Math.cos(ry),s=Math.sin(ry),X=(p,o)=>[x+p*k+o*s,z-p*s+o*k],t=X(a,c),b=X(a*1.15,c*1.2);rod(M.metal,[t[0],.42,t[1]],[b[0],0,b[1]],.014)}shade(x-.24,z-.24,x+.24,z+.24);hit(x-.25,z-.25,x+.25,z+.25,'round')};
  chair(1.45,6.4,Math.PI);chair(2.15,6.4,Math.PI);chair(1.45,7.95,0);chair(2.15,7.95,0);chair(.5,7.17,-Math.PI/2);chair(3.12,7.17,Math.PI/2);
  C(M.brass,1.8,.76,7.17,.81,.1,.17);C(M.glass,1.72,.8,7.17,1,.05,.06);bush(1.72,.95,7.17,.24,90,M.leaf2,.085,.025);ball(M.brass,2.1,.82,7.17,.06);
  B(M.brass,1.4,H-.04,7.14,2.2,H,7.2);for(const x of [1.42,1.95,2.12])C(M.brass,x,1.9,7.17,H-.04,.003,.003,5);
  {const n=60,g=new T.PlaneGeometry(1.7,.34,n,8);for(const f of [0,1.9,3.7]){const h=g.clone(),p=h.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),v=p.getY(i),a=x*4+f,w=.55+.45*Math.cos(x*1.7+f);p.setXYZ(i,x+Math.sin(a*1.3)*.05,Math.cos(a)*v*w+.05*Math.sin(x*6+f),Math.sin(a)*v*w+.05*Math.cos(x*5+f))}h.computeVertexNormals();put(M.petal,h,1.8,1.82,7.17)}for(const x of [1.25,1.6,2,2.35])ball(M.lamp,x,1.8,7.17,.028);glow('n',1.8,1.8,7.3,1.6,.8,0,M.rad)}
  fan(2.4,5.5);for(const [x,z] of [[1,6.2],[1.2,6.2],[2.7,6.2],[2.9,6.2],[4.2,5.6],[4.2,7.4],[.7,5],[4.2,9.2]])spots(x,z);

  /* ---------- kitchen: only glimpsed in the photographs ---------- */
  B(M.black,4.78,0,5.24,4.97,2.45,5.27);
  F(M.ink,5,0,5.1,7.4,.86,5.7);F(M.ink,7.4,0,5.1,8,.86,8.6);B(M.black,5,.86,5.1,8,.9,5.72);B(M.black,7.38,.86,5.7,8,.9,8.6);B(M.black,5,.9,5.1,8,1.5,5.115);
  B(M.ink,5,1.5,5.1,8,2.45,5.45);for(let x=5.6;x<8;x+=.6)B(M.line,x,1.5,5.45,x+.004,2.45,5.453);for(let x=5.6;x<7.4;x+=.6)B(M.line,x,0,5.7,x+.004,.86,5.703);glow('s',6.5,1.2,5.12,3,.6);
  B(M.screen,5.6,.9,5.2,6.3,.91,5.62);B(M.steel,7.5,.895,6.75,7.9,.905,7.3);rod(M.steel,[7.92,.9,7],[7.92,1.2,7],.012);rod(M.steel,[7.92,1.2,7],[7.72,1.2,7],.012);
  shade(4.98,8.68,5.9,9.38);S(M.screen,4.98,.03,8.68,5.9,1.8,9.38,.012);hit(4.98,8.68,5.9,9.38,'item');B(M.line,5.35,.03,8.675,5.356,1.8,8.682);B(M.ink,4.98,1.95,8.75,8,2.45,9.38);F(M.ink,5.95,0,8.8,8,2.4,9.38);for(let x=6.45;x<8;x+=.5)B(M.line,x,0,8.795,x+.004,2.4,8.8);
  for(const [x,z] of [[5.8,6.4],[6.8,6.4],[5.8,7.9],[6.8,7.9]])spots(x,z);B(M.lamp,5.2,H-.006,7.1,7.2,H,7.13);

  /* ---------- family lounge ---------- */
  F(M.stone,4.85,0,9.5,8,.2,10.02);B(M.stone,4.98,.2,9.5,8,2.75,9.53);B(M.stone,7.97,.2,9.5,8,2.75,9.98);
  for(let i=0;i<4;i++){const x=4.8+i*.58;if(i<3)B(M.lacquer,x,.52,9.53,x+.574,2.8,9.95);else{B(M.lacquer,x,1.02,9.53,x+.574,2.8,9.95);B(M.lacquer,x,.52,9.53,x+.574,.93,9.95)}}B(M.line,4.8,.525,9.53,7.1,2.79,9.945);B(M.stone,6.54,.93,9.53,8,1.01,9.97);plate('z',7.5,1.18,9.54);
  glow('s',6.2,.36,9.54,2.6,.34);glow('u',6.2,.204,9.82,2.8,.36);glow('s',7.55,2.4,9.54,.85,.7);B(M.white,7.55,2.5,9.98,8,H,15.1);glow('w',7.99,2.2,12.4,5,.65);
  // lit shelves on the bedroom wall
  B(M.lacquer,3.6,.12,13.12,3.625,2.8,14.98);for(const z of [13.35,14.15,14.85])B(M.line,3.625,.12,z,3.628,2.8,z+.005);
  [[.42,13.15,14.98],[.8,13.6,14.98],[1.2,13.15,14.98],[1.56,13.15,14.98],[1.95,13.15,14.98]].forEach(([y,a,b])=>{B(M.metal,3.625,y,a,3.86,y+.012,b);B(M.metal,3.625,y,a,3.64,y+.04,b);B(M.lamp,3.632,y+.036,a,3.642,y+.044,b);glow('e',3.63,y+.17,(a+b)/2,b-a,.26,1)});hit(3.6,13.12,3.84,14.98,'item');
  books(3.75,.812,14.2,3,'z');upright(3.75,1.212,14.4,8,'z');books(3.75,1.212,13.5,2,'z');books(3.75,1.572,14.5,3,'z');C(M.ink,3.75,1.962,13.45,2.06,.06,.08);bush(3.75,2.07,13.45,.14,44,M.leaf,.09,.05);trail(3.87,2.05,13.4,.8,20);
  plate('x',3.61,1.35,10.9,.18);plate('x',3.61,1.22,10.9,.18);B(M.ink,3.9,H-.006,9.7,3.925,H,14.6);for(const [x,z] of [[5.2,11.5],[6.8,11.5],[5.2,13.4],[6.8,13.4]])spots(x,z);

  /* ---------- study ---------- */
  mirrorLedZ(2.0,2.6,8.722);
  function mirrorLedZ(x0,x1,z){glassy('z',z+.013,x0,x1,.12,2.7,OX?'bed1':'study');for(const [a,b,c,d] of [[x0+.04,.2,x1-.04,.22],[x0+.04,2.6,x1-.04,2.62],[x0+.04,.2,x0+.06,2.62],[x1-.06,.2,x1-.04,2.62]])B(M.lamp,a,b,z+.01,c,d,z+.018)}
  const dx=3.48;B(M.white,dx-.55,.74,9.8,dx,.78,11.88);B(M.white,dx-.55,0,9.8,dx,.74,9.84);B(M.oak,dx-.5,0,11.36,dx,.74,11.4);B(M.oak,dx-.5,.5,11.4,dx,.52,11.88);B(M.white,dx-.51,.04,11.42,dx-.49,.26,11.88);B(M.white,dx-.51,.27,11.42,dx-.49,.5,11.88);B(M.oak,dx-.05,.04,11.4,dx,.74,11.88);hit(dx-.55,9.8,dx,11.88,'item');shade(dx-.5,9.85,dx,11.88);
  B(M.mint,dx-.012,.8,9.84,dx,1.5,11.78);glow('w',dx-.02,1.33,10.8,1.95,.36);
  const op=(a,b)=>{B(M.teak,dx-.02,1.52,a,dx,2.5,b);for(const y of [1.52,1.99,2.47])B(M.teak,dx-.34,y,a,dx,y+.03,b);for(const z of [a,b-.025])B(M.teak,dx-.34,1.52,z,dx,2.5,z+.025)};op(9.8,10.35);for(let i=0;i<3;i++)B(M.white,dx-.35,1.52,10.355+i*.51,dx,2.5,10.86+i*.51);B(M.line,dx-.34,1.525,10.35,dx,2.495,11.88);upright(dx-.2,1.55,9.84,5,'z');upright(dx-.2,2.02,9.84,5,'z');books(dx-.2,1.55,10.2,2,'z');B(M.white,dx-.35,2.5,8.72,dx,H,11.9);
  for(const [y,z] of [[1.28,10.3],[1.34,10.45]]){const g=new T.CylinderGeometry(.02,.02,.015,16);g.rotateZ(1.571);put(M.red,g,dx-.02,y,z)}put(M.steel,new T.BoxGeometry(.02,.16,.06),dx-.02,1.32,10.15,.35,0,0);
  B(M.steel,dx-.4,.78,10.85,dx-.18,.79,11.17);put(M.screen,new T.BoxGeometry(.01,.21,.32),dx-.15,.89,11.01,0,0,-.2);{const g=new T.PlaneGeometry(.3,.19);M.lap=new T.MeshBasicMaterial({map:tex(64,64,1,1,(c,w,h)=>{const k=c.createLinearGradient(0,0,0,h);k.addColorStop(0,'#5c6474');k.addColorStop(.5,'#e59a62');k.addColorStop(.7,'#5d4444');k.addColorStop(1,'#241f26');c.fillStyle=k;c.fillRect(0,0,w,h)})});put(M.lap,g,dx-.157,.89,11.01,0,-Math.PI/2,.0,1)}
  {const x=2.62,z=10.72;put(M.linen,soft(.5,.1,.5,.05),x,.47,z);put(M.linen,soft(.08,.6,.48,.04),x-.26,.82,z,0,0,.12);for(const s of [-1,1]){S(M.linen,x-.2,.68,z+s*.27-.03,x+.12,.72,z+s*.27+.03,.02);rod(M.brass,[x+.08,.68,z+s*.27],[x,.45,z+s*.24],.01);rod(M.brass,[x-.18,.68,z+s*.27],[x-.2,.45,z+s*.24],.01)}C(M.brass,x,.1,z,.44,.025);for(let i=0;i<5;i++){const a=i*1.257;rod(M.brass,[x,.12,z],[x+Math.cos(a)*.28,.07,z+Math.sin(a)*.28],.014);ball(M.ink,x+Math.cos(a)*.28,.035,z+Math.sin(a)*.28,.034)}shade(x-.25,z-.25,x+.25,z+.25);hit(x-.28,z-.28,x+.25,z+.28,'round')}
  for(const [x,z] of [[.4,9.6],[2,9.6],[.4,11.1],[2,11.1]])spots(x,z);

  /* ---------- beds ---------- */
  // head: z of the head wall, d: +1 when the bed runs south from it
  const bed=(cx,head,d,accent,round,tm)=>{const Z=o=>head+d*o,bx=(m,x0,y0,o0,x1,y1,o1,r)=>S(m,cx+x0,y0,Math.min(Z(o0),Z(o1)),cx+x1,y1,Math.max(Z(o0),Z(o1)),r);
    B(M.rug,cx-1.45,0,Math.min(Z(.75),Z(2.5)),cx+1.45,.012,Math.max(Z(.75),Z(2.5)));shade(cx-.95,Math.min(Z(.1),Z(2.15)),cx+.95,Math.max(Z(.1),Z(2.15)),.016);
    for(let i=0;i<10;i++)bx(M.fabric,-.98+i*.196,.1,.03,-.98+i*.196+.2,round&&(i===0||i===9)?1.1:1.17,.15,.035);
    bx(M.fabric,-.92,.05,.12,.92,.32,2.12,.04);bx(M.linen,-.9,.3,.14,.9,.56,2.1,.09);bx(M.fabric,-.94,.24,.75,.94,.6,2.14,.09);bx(accent,-.955,.26,1.35,.955,.612,1.75,.09);
    const ry=d>0?0:Math.PI;for(const s of [-1,1]){pillow(M.linen,cx+s*.46,.77,Z(.29),.72,ry,-.3,.46);pillow(accent,cx+s*.34,.76,Z(.44),.44,ry,-.35)}pillow(M.fabric,cx,.7,Z(.56),.5,ry,-.4,.27);
    hit(cx-.98,Math.min(Z(.02),Z(2.14)),cx+.98,Math.max(Z(.02),Z(2.14)),'bed');
    for(const s of [-1,1]){const w=s<0?tm[1]:tm[2],x0=s<0?cx-1.02-w:cx+1.02;B(tm[0],x0,.28,Math.min(Z(0),Z(.38)),x0+w,.56,Math.max(Z(0),Z(.38)));B(M.white,x0,.56,Math.min(Z(0),Z(.39)),x0+w,.58,Math.max(Z(0),Z(.39)));B(M.line,x0,.42,Math.min(Z(.38),Z(.383)),x0+w,.424,Math.max(Z(.38),Z(.383)));hit(x0,Math.min(Z(0),Z(.4)),x0+w,Math.max(Z(0),Z(.4)),'item');sconce(cx+s*1.14,Z(.03),d,d>0?'s':'n');plate('z',cx+s*1.2,.85,Z(.03),.22)}};

  /* bedroom 2 */
  B(M.grass,-.5,.1,12,3.48,2.5,12.02);B(M.white,-.5,2.5,12,3.48,H,12.3);glow('s',1.45,2.2,12.03,3.9,.7);B(M.white,-.5,2.4,12,-.2,H,16.6);glow('e',-.49,2.15,14.3,4.5,.55);
  bed(1,12.02,1,M.sage,0,[M.walnut,.45,.55]);mushroom(2.35,.58,12.22,M.ink);C(M.pot,-.2,.58,12.2,.72,.05,.06);bush(-.2,.78,12.2,.2,60,M.leaf,.07,.03);books(.0,.58,12.27,2);
  B(M.drape,-.47,.8,13,-.46,2.1,14.4);ac(-.2,2.42,14.6,.03,15.55);fan(1.4,14.7);
  const bx=3.48;mirrorLed(13.12,13.75,bx);B(M.oakF,bx-.025,.1,13.75,bx,2.75,14.5);B(M.white,bx-.45,.72,13.45,bx,.755,14.5);B(M.oakF,bx-.44,.54,13.47,bx,.72,14.5);hit(bx-.45,13.45,bx,14.5,'item');plate('x',bx-.03,.98,14.1,.26);
  B(M.oak,bx-.5,0,14.5,bx,2.8,14.56);
  { // arched niche
    const z0=14.62,z1=15.42,s=new T.Shape();s.moveTo(0,.0);s.lineTo(.8,0);s.lineTo(.8,1.9);s.lineTo(0,1.9);const h=new T.Path();h.moveTo(.06,0);h.lineTo(.06,1.3);h.absarc(.4,1.3,.34,Math.PI,0,true);h.lineTo(.74,0);s.holes.push(h);const g=new T.ExtrudeGeometry(s,{depth:.4,bevelEnabled:false,curveSegments:20});put(M.oak,g,bx-.02,.9,z0,0,-Math.PI/2,0);
    B(M.travertine,bx-.03,.9,z0,bx-.02,2.8,z1);glow('w',bx-.04,2.05,15.02,.68,1);B(M.white,bx-.44,.87,z0,bx,.9,z1);B(M.oak,bx-.43,.75,z0,bx,.87,z1);ball(M.ink,bx-.45,.81,15.02,.013);B(M.oak,bx-.43,.6,z0,bx,.63,z1);B(M.oak,bx-.03,0,z0,bx,.75,z1);B(M.oak,bx-.43,0,z0,bx,.06,z1);for(const z of [z0,z1-.04])B(M.oak,bx-.43,0,z,bx,.8,z+.04);
    const a=new T.TorusGeometry(.335,.007,6,30,Math.PI);put(M.lamp,a,bx-.07,2.2,15.02,0,-Math.PI/2,0);for(const z of [14.685,15.355])B(M.lamp,bx-.077,.9,z-.007,bx-.063,2.2,z+.007);hit(bx-.45,14.5,bx,15.46,'item')}
  B(M.smoke,bx-.5,.08,15.5,bx-.49,2.72,16.58);for(const z of [15.46,16,16.54])B(M.metal,bx-.53,0,z,bx-.47,2.8,z+.05);B(M.metal,bx-.53,2.72,15.46,bx-.47,2.8,16.6);B(M.metal,bx-.53,0,15.46,bx-.47,.08,16.6);for(const y of [.7,1.3,1.9])B(M.walnut,bx-.45,y,15.5,bx,y+.025,16.58);hit(bx-.53,15.46,bx,16.6,'item');for(const [x,z] of [[.4,14.2],[2.4,14.2],[2.4,16],[.4,16]])spots(x,z);

  /* bedroom 1 */
  OX=1;
  B(M.grass,5.4,.1,19.18,6.09,2.62,19.2);B(M.grass,7.18,.1,19.18,9.7,2.62,19.2);B(M.grass,6.09,.1,19.18,7.18,.91,19.2);B(M.grass,6.09,2.12,19.18,7.18,2.62,19.2);glow('n',7.85,2.3,19.17,3.7,.6);
  bed(8.3,19.18,-1,M.taupe,1,[M.lacquer,.5,.33]);mushroom(7.08,.58,18.98);books(6.88,.58,18.95,2);
  for(const i of [0,2,3]){const z=16.16+i*.756;B(M.lacquer,5.4,.09,z,6,2.1,z+.75);B(M.lacquer,5.4,2.106,z,6,2.84,z+.75);if(i%2===0||1)B(M.metal,6,.35,z+(i%2?.04:.68),6.012,1.3,z+(i%2?.06:.7))}for(const [a,b] of [[16.16,16.916],[17.666,19.18]]){B(M.line,5.4,0,a+.002,5.99,2.83,b-.002);B(M.oak,5.4,0,a,6.01,.09,b);hit(5.4,a,6.01,b,'item')}
  B(M.lacquer,5.4,2.1,16.916,6,2.84,17.666);B(M.lacquer,5.4,0,16.916,6,2.1,16.95);B(M.lacquer,5.4,0,17.632,6,2.1,17.666);
  const zN=15.2;B(M.travertine,6.98,.09,zN,8.35,H,zN+.02);B(M.travertine,5.4,2.15,zN,6.98,H,zN+.02);B(M.greyF,8.35,.09,zN,8.95,H,zN+.022);for(const x of [7.7])B(M.line,x,.09,zN+.02,x+.005,H,zN+.022);
  mirrorLedZ(8.98,9.6,zN);B(M.screen,7.4,1.05,zN+.02,8.75,1.82,zN+.06);glow('s',8.07,1.43,zN+.026,1.9,1.2,0,M.rad);plate('z',7.2,.98,zN+.02);
  B(M.white,9.45,2.45,17.3,9.7,H,19.2);fan(8,17.2);B(M.ink,6.4,H-.006,16,6.42,H,18.6);for(const [x,z] of [[7,16.2],[9,16.2],[7,18.3],[9,18.3]])spots(x,z);

  /* master bathroom: laid out facing east, then turned so the basin wall faces the way in */
  OX=0;leaf(6.255,17.66,[0,1],.66);
  for(const [a,b,y] of [[16.75,16.95,0],[17.63,18.45,0],[16.95,17.63,2.1]])B(M.black,6.285,y,a,6.3,2.5,b);
  turn(21.42,13.15);
  const wallB=(x0,z0,x1,z1)=>B(M.black,x0,0,z0,x1,2.5,z1);wallB(5.285,15.12,5.3,17.92);wallB(3.6,17.905,5.3,17.92);wallB(3.6,15.12,3.615,17.92);B(M.blackF,3.6,2.5,15.12,5.3,2.52,17.92);
  shade(4.8,15.25,5.28,16.15);B(M.black,4.8,.25,15.22,5.29,.8,16.15);B(M.black,4.78,.8,15.22,5.29,.84,16.17);B(M.line,4.795,.52,15.22,4.8,.53,16.15);hit(4.78,15.22,5.3,16.17,'item');for(const y of [.42,.68])rod(M.brass,[4.76,y,15.48],[4.76,y,15.9],.009);B(M.ink,4.86,.841,15.42,5.14,.843,15.95);glow('u',4.75,.006,15.7,1,.5,0,M.rad);
  C(M.brass,5.2,.84,15.68,1.02,.02);rod(M.brass,[5.2,.99,15.68],[5.08,.99,15.68],.012);{const f=soft(.03,.86,.62,.015);const s=new T.Shape(),w=.31,h=.43,r=.1;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);const g=new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false});put(M.brass,g,5.28,1.58,15.68,0,-Math.PI/2,0);const g2=new T.ShapeGeometry(s,8);g2.scale(.97,.98,1);glassy('n',RZ+5.257,RX-15.68,0,0,0,'bath',g2,1.58)}
  B(M.black,5.12,0,16.17,5.29,1.18,16.92);B(M.brass,5.105,.92,16.46,5.12,1.1,16.64);put(M.ink,soft(.52,.32,.36,.14),4.86,.32,16.56);put(M.ink,soft(.5,.045,.37,.02),4.86,.49,16.56);hit(4.6,16.17,5.3,16.92,'item');ball(M.brass,5.08,.85,16.27,.03);for(let i=0;i<10;i++){const p=t=>[5.07,.84-.55*Math.sin(t*3.14)*1.0,16.27+.1*t*2-.05];rod(M.brass,p(i/10),p((i+1)/10),.006)}
  B(M.glass,4.4,.03,16.95,5.29,2.1,16.96);B(M.brass,4.39,0,16.94,4.41,2.1,16.97);B(M.brass,4.39,2.1,16.94,5.29,2.13,16.97);hit(4.39,16.93,5.3,16.98,'glass');{const g=new T.CylinderGeometry(.075,.075,.03,24);g.rotateZ(1.571);put(M.brass,g,5.27,1.25,17.45);rod(M.brass,[5.22,1.25,17.45],[5.22,.85,17.45],.01);ball(M.brass,5.22,.82,17.45,.05,.6);rod(M.brass,[5.28,2.1,17.45],[4.95,2.1,17.45],.012);C(M.brass,4.95,2.07,17.45,2.09,.12)}
  for(const [x,z] of [[4.4,15.8],[4.4,17.3]])C(M.lamp,x,2.49,z,2.5,.04);

  ROT=null;
  /* bathrooms 2 and 3: no photographs, so only plain fittings against the south wall */
  const wash=(basin,wc,s0,s1,gx,zs)=>{F(M.white,basin-.32,.5,zs-.45,basin+.32,.84,zs);B(M.marble,basin-.33,.84,zs-.46,basin+.33,.87,zs);S(M.white,basin-.2,.86,zs-.38,basin+.2,.94,zs-.1,.03);C(M.steel,basin,.87,zs-.05,1.1,.015);B(M.white,basin-.27,1.2,zs-.03,basin+.27,1.95,zs);
    put(M.white,soft(.36,.34,.52,.13),wc,.3,zs-.27);put(M.white,soft(.37,.04,.5,.02),wc,.48,zs-.27);B(M.steel,wc-.1,.95,zs-.012,wc+.1,1.08,zs);hit(wc-.19,zs-.55,wc+.19,zs,'item');
    B(M.glass,gx-.005,0,zs-.8,gx+.005,2.05,zs);B(M.steel,gx-.012,0,zs-.82,gx+.012,2.05,zs-.8);hit(gx-.02,zs-.82,gx+.02,zs,'glass');const m=(s0+s1)/2;rod(M.steel,[m,2.1,zs],[m,2.1,zs-.3],.012);C(M.steel,m,2.07,zs-.3,2.09,.11);C(M.steel,m,1,zs-.03,1.06,.03)};
  wash(4.35,5.1,5.5,6.3,5.5,16.65);wash(1.45,.75,-.5,.35,.35,18.3);leaf(1.68,16.8,[0,1],.7,M.walnut,M.walnut);
  for(const [x,z] of [[4.4,15.9],[5.7,15.9],[.1,17.5],[1.3,17.5]])spots(x,z);

  /* foyer and small room: the small room has no photograph, so it stays empty */
  OX=0;leaf(-1.64,5.32,[-1,0],.76);spots(-.8,5.8);spots(-.8,6.9);spots(-2.5,5.9);spots(-2.5,6.9);

  /* entrance lobby, laid out facing east and then turned to face south */
  turn(4.87,5.15);
  B(M.paint,-2.75,0,4.9,-2.6,H,7.3);hit(-2.75,4.8,-2.6,7.3,'wall');B(M.paint,-2.7,0,7.2,-.15,H,7.35);hit(-2.7,7.2,-.15,7.35,'wall');B(M.teak,-1.4,0,4.95,-.15,H,5.05);B(M.paint,-2.7,0,4.85,-.15,H,4.95);hit(-2.7,4.85,-.15,5.05,'wall');B(M.teakF,-1.4,0,5.05,-1.1,H,5.06);
  B(M.teak,-.17,0,5.05,-.15,H,5.25);B(M.teak,-.17,0,6.25,-.15,H,6.45);B(M.teak,-.17,2.2,5.05,-.15,H,6.45);F(M.black,-1.4,.92,5.05,-.17,1,5.24,'shelf');C(M.pot,-.45,1,5.15,1.09,.045,.055);bush(-.45,1.09,5.15,.06,8,M.leaf,.09,.04);rod(M.leaf,[-.45,1.08,5.15],[-.38,1.38,5.17],.004);for(let i=0;i<9;i++)ball(M.pink,-.42+rnd()*.09,1.27+rnd()*.14,5.13+rnd()*.07,.02,.7);S(M.ink,-.98,1.2,5.05,-.9,1.4,5.09,.02);spots(-.9,5.7);glow('s',-.8,2.2,5.065,1,1.2,0,M.rad);

  ROT=null;
  /* ---------- turn the bins into meshes ---------- */
  const root=new T.Group();
  for(const [mat,list] of bins){const n=list.reduce((s,g)=>s+g.attributes.position.count,0),P=new Float32Array(n*3),Nn=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;for(const g of list){P.set(g.attributes.position.array,o*3);Nn.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose()}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(U,2));const mesh=new T.Mesh(g,mat);mesh.renderOrder=mat===M.shade?1:mat===M.lin||mat===M.rad?2:mat.transparent?3:0;if(mat===M.cap)mesh.name='cap';root.add(mesh)}
  scene.add(root);

  // Front door swings, so it stays a separate object
  const door=new T.Group(),part=(m,x,y,z,w,h,d)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getZ(i)+z,p.getY(i)+y);const a=new T.Mesh(g,m);a.position.set(x,y,z);door.add(a)};
  part(M.teak,0,1.07,.445,.05,2.13,.89);part(M.teakF,-.004,1.07,.24,.05,2.13,.24);part(M.metal,-.03,1.05,.8,.03,.32,.075);part(M.metal,-.07,1.05,.73,.016,.02,.16);part(M.metal,.03,1.05,.8,.03,.32,.075);door.position.set(-.435,0,5.075);door.rotation.y=-Math.PI/2;scene.add(door);

  // The city outside
  const town=new T.Group(),fac=(a,b)=>new T.MeshBasicMaterial({map:tex(256,256,3.4,3,(g,w,h)=>{fill(g,a,w,h);g.fillStyle=b;g.fillRect(150,0,106,h);g.fillStyle='#8fb0bb';g.fillRect(28,60,72,100);g.fillStyle='#5f7f8c';g.fillRect(172,40,62,150);g.fillStyle='#fff';g.fillRect(20,50,88,10);g.fillRect(20,160,88,8);g.fillRect(62,60,5,100);g.fillRect(150,190,106,14);g.fillStyle='#59656c';for(let x=152;x<256;x+=9)g.fillRect(x,140,2,50);g.fillRect(150,138,106,4)})});
  const f1=fac('#dfe5ea','#bccbdc'),f2=fac('#efeae1','#d4d6d6'),tower=(x,z,w,d,h,m)=>{const g=new T.BoxGeometry(w,h,d),u=g.attributes.uv,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<u.count;i++)u.setXY(i,(Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i)),p.getY(i));const a=new T.Mesh(g,m);a.position.set(x,h/2-22,z);town.add(a)};
  tower(-8,-26,16,10,48,f1);tower(9,-30,17,10,56,f2);tower(28,-24,14,12,40,f1);tower(38,4,12,22,46,f2);tower(36,26,12,16,52,f1);tower(4,48,18,10,48,f1);tower(24,50,14,10,40,f2);tower(-32,10,12,20,50,f2);tower(-30,34,12,14,44,f1);
  const ground=new T.Mesh(new T.CircleGeometry(150,32),new T.MeshBasicMaterial({color:'#7d9468'}));ground.rotation.x=-Math.PI/2;ground.position.y=-22;town.add(ground);scene.add(town);
  HOUSE={M,mirrors,root,door,town,cap:root.children.find(c=>c.name==='cap')};
  return HOUSE;
}
