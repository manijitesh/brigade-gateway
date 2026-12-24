{
const $=i=>document.getElementById(i),TAU=Math.PI*2,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Where each photograph was taken: position, point looked at, vertical field of view
const PHOTOS=[
 ['entrance','Entrance','entry',[-1.08,1.5,2.8],[-.85,1.35,5.15],66],
 ['living','Living room','living',[2.45,1.45,5.7],[2.4,1.15,0],62],
 ['dining','Dining','dining',[2.45,1.4,4.6],[2.6,1.2,8.6],66],
 ['lounge-cabinet','Family lounge, cabinet','lounge',[5.9,1.4,13],[5.9,1.35,9.5],62],
 ['lounge-shelves','Family lounge, shelves','lounge',[6.5,1.5,14.7],[4.5,1.1,11],58],
 ['study','Study','study',[.5,1.35,10.35],[3.48,1.3,10.35],64],
 ['bedroom1-bed','Master bedroom, bed wall','bed1',[8.75,1.35,15.7],[8.75,1.25,19.2],62],
 ['bedroom1-tv','Master bedroom, TV wall','bed1',[8.75,1.35,16.95],[8.6,1.35,15.2],88],
 ['bedroom2-bed','Bedroom 2, bed wall','bed2',[1.35,1.45,16.2],[1.4,1.2,12],58],
 ['bedroom2-vanity','Bedroom 2, vanity','bed2',[.35,1.35,14.45],[3.48,1.35,14.05],66],
 ['bathroom','Master bathroom','bath',[5.14,1.45,16.98],[5.12,1.1,18.45],88]];
const spot=k=>[...ROOMS,...OUTSIDE].find(r=>r.id===k);
const EYE=1.5,ft=m=>{const i=Math.round(m/.0254);return`${Math.floor(i/12)}′ ${i%12}″`};
const size=r=>{const w=r[2]-r[0],d=r[3]-r[1];return[`${w.toFixed(1)} × ${d.toFixed(1)} m`,`${ft(w)} × ${ft(d)}`]};
let mode='walk',photo=null;const me={x:2.5,z:4.75,yaw:0,pitch:-.05,y:EYE,fov:62},goal={fov:62};

/* ---------- plan, drawn from the same data as the model ---------- */
const plan=big=>{const c={marble:'#efe7dc',wood:'#e9c79f',black:'#b9b5b0',tile:'#e4ded4'},R=(x0,y0,x1,y1,a)=>`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" ${a}/>`;
 let s=`<svg class="plan" viewBox="-3.9 -1.9 16.3 21.6" ${big?'role="img" aria-label="Floor plan"':'aria-hidden="true"'}>`;
 s+=[...ROOMS,...OUTSIDE].map(r=>R(...r.r,`fill="${c[r.f]}" class="${big&&r.at?'fl':''}" data-r="${r.id}"`)).join('')+R(3.6,8.6,4.8,9.5,'fill="#efe7dc"');
 s+=SOLIDS.filter(o=>!['wall','window','slider','rail','leaf','glass'].includes(o.kind)).map(o=>o.kind==='round'?`<ellipse cx="${(o.x0+o.x1)/2}" cy="${(o.z0+o.z1)/2}" rx="${(o.x1-o.x0)/2}" ry="${(o.z1-o.z0)/2}" fill="#fffaf1" stroke="#9c7b5e" stroke-width=".03" pointer-events="none"/>`:R(o.x0,o.z0,o.x1,o.z1,'fill="#fffaf1" stroke="#9c7b5e" stroke-width=".03" pointer-events="none"')).join('');
 s+=SOLIDS.filter(o=>o.kind==='wall').map(o=>R(o.x0,o.z0,o.x1,o.z1,'fill="#4a2817"')).join('')+SOLIDS.filter(o=>['window','slider','glass'].includes(o.kind)).map(o=>R(o.x0,o.z0,o.x1,o.z1,'fill="#9fc4d4" stroke="#4a2817" stroke-width=".03"')).join('')+SOLIDS.filter(o=>o.kind==='rail').map(o=>R(o.x0,o.z0,o.x1,o.z1,'fill="#8b6a50"')).join('');
 s+=SOLIDS.filter(o=>o.kind==='leaf').map(o=>R(o.x0,o.z0,o.x1,o.z1,'fill="#b0632c"')).join('')+R(-.46,5.15,-.41,6.04,'fill="#b0632c"');
 if(big){const at={living:[2.75,1.25],dining:[1.75,8.2],kitchen:[6.2,7.2],lounge:[6,12.6],study:[1.2,10.9],bed2:[1.3,15.5],bath:[4.75,17.35],bath2:[4.75,15.7],bath3:[.75,17.5],bed1:[9,16.5],balcony:[2.4,-.8],balcony2:[11.48,16.4],entry:[-1.24,3.9],foyer:[-.75,7.2],small:[-2.5,6.8]};
  s+=[...ROOMS,...OUTSIDE].map(r=>{const [x,y]=at[r.id],n=r.id==='balcony2'?'':r.name;return`<text x="${x}" y="${y}" text-anchor="middle" font-size=".36" font-weight="650" fill="#2b170c" stroke="#fffaf1" stroke-width=".12" paint-order="stroke" pointer-events="none">${n}</text>`}).join('');
  s+=`<g stroke="#8b6a50" stroke-width=".04" fill="none"><path d="M7.2 1.5H11.2M7.2 1.38V1.62M11.2 1.38V1.62"/></g><text x="9.2" y="1.2" text-anchor="middle" font-size=".34" fill="var(--soft)">About 4 m</text>`}
 return s+`<g class="me"><path d="M0 0-.62-1.25Q0-1.5.62-1.25Z" fill="#c8361f" opacity=".35"/><circle r="${big?.2:.34}" fill="#c8361f" stroke="#fff" stroke-width=".07"/></g></svg>`};

/* ---------- walking: collision, path finding ---------- */
const RAD=.2;let blocks=[];
const bad=(x,z,r=RAD)=>blocks.some(b=>x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r);
const CELL=.12,X0=-3.4,Z0=-.1,NX=121,NZ=163;let grid;
const free=(x,z)=>{const i=Math.round((x-X0)/CELL),j=Math.round((z-Z0)/CELL);return i>=0&&j>=0&&i<NX&&j<NZ&&!grid[j*NX+i]};
const near=(x,z)=>{let b=null,d=9;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)if(!grid[j*NX+i]){const e=Math.hypot(X0+i*CELL-x,Z0+j*CELL-z);if(e<d){d=e;b=j*NX+i}}return b};
const P=c=>[X0+(c%NX)*CELL,Z0+Math.floor(c/NX)*CELL];
const clear=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.05);for(let i=0;i<=n;i++)if(!free(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
const route=(x,z)=>{const s=near(me.x,me.z),t=near(x,z),from=new Int32Array(NX*NZ).fill(-1),cost=new Float32Array(NX*NZ).fill(1e9);cost[s]=0;const open=[[0,s]],[tx,tz]=P(t);
 while(open.length){let m=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[m][0])m=i;const [,c]=open.splice(m,1)[0];if(c===t)break;const i=c%NX,j=(c-i)/NX;
  for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){if(!a&&!b)continue;const p=i+a,q=j+b,n=q*NX+p;if(p<0||q<0||p>=NX||q>=NZ||grid[n]||grid[j*NX+p]||grid[q*NX+i])continue;const g=cost[c]+Math.hypot(a,b);if(g<cost[n]-1e-4){cost[n]=g;from[n]=c;const [nx,nz]=P(n);open.push([g+Math.hypot(nx-tx,nz-tz)/CELL,n])}}}
 if(t!==s&&from[t]<0)return[];const w=[];for(let c=t;c>=0;c=from[c])w.unshift(P(c));const out=[];let a=0;while(a<w.length-1){let b=w.length-1;while(b>a+1&&!clear(w[a],w[b]))b--;out.push(w[b]);a=b}return out};
let path=[],look=null,done=null;
const aim=(x,y,z)=>({yaw:Math.atan2(me.x-x,me.z-z),pitch:Math.atan2(y-me.y,Math.hypot(x-me.x,z-me.z))});
const turnTo=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const stop=()=>{path=[];look=null;done=null;photo=null;goal.fov=62};
const go=(x,z,l,f)=>{path=route(x,z);look=l||null;done=f||null;photo=null;goal.fov=62};
const place=(p,l,f=62)=>{stop();me.x=p[0];me.z=p.length>2?p[2]:p[1];me.y=p.length>2?p[1]:EYE;const a=aim(...l);me.yaw=a.yaw;me.pitch=a.pitch;me.fov=goal.fov=f};

/* ---------- tour ---------- */
const STOPS=['small','living','dining','kitchen','study','bed2','lounge','bed1','bath'];let touring=0,timer;
const tour=on=>{clearTimeout(timer);touring=on;$('tour').textContent=on?'Stop tour':'Guided tour';$('tour').setAttribute('aria-pressed',!!on);if(!on)return;show('walk');place([-.95,2.95],[-.88,1.4,5]);let i=0;const next=()=>{if(!touring)return;if(i>=STOPS.length)return tour(0);const r=spot(STOPS[i++]);go(...r.at,r.look,()=>timer=setTimeout(next,2600))};timer=setTimeout(next,1600)};
const halt=()=>{if(touring)tour(0)};

/* ---------- views ---------- */
const show=m=>{mode=m;for(const k of ['walk','model','plan','photos'])$('t-'+k).setAttribute('aria-selected',k===m);$('plan').hidden=m!=='plan';$('photos').hidden=m!=='photos';$('cmp').hidden=true;const w=m==='walk';for(const k of ['side','pad','eve','where'])$(k).hidden=!w;$('tags').hidden=m!=='model';$('hint').textContent=w?'Drag to look. Click the floor to walk there, or use W A S D and the arrow keys.':'Drag to turn, scroll or pinch to zoom. Click a room to stand in it.';if(world)world.mode(m)};
for(const k of ['walk','model','plan','photos'])$('t-'+k).onclick=()=>{halt();show(k)};
document.querySelector('[role=tablist]').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const t=[...e.currentTarget.children],n=t[(t.indexOf(document.activeElement)+d+4)%4];n.focus();n.click()});
const enter=id=>{const r=spot(id);if(!r||!r.at)return;halt();show('walk');place(r.at,r.look);$('view').focus({preventScroll:true})};
const stand=i=>{const [,,,p,l,f]=PHOTOS[i];halt();show('walk');place(p,l,f);photo=i;$('view').focus({preventScroll:true})};
$('list').innerHTML=ROOMS.map(r=>{const [m,f]=size(r.r);return`<li><button data-r="${r.id}"><b>${r.name}</b><span>${m}</span><small>${f}${r.guess?['',', mostly assumed',', size assumed',', position and size assumed'][r.guess]:''}</small></button></li>`}).join('');
$('list').onclick=e=>{const b=e.target.closest('[data-r]');if(b)enter(b.dataset.r)};
$('big').onclick=e=>{const b=e.target.closest('.fl');if(b)enter(b.dataset.r)};
$('pics').innerHTML=PHOTOS.map(([f,n],i)=>`<button data-i="${i}"><img src="photos/${f}.jpg" alt="Photograph: ${n}" loading="lazy">${n}</button>`).join('');
$('pics').onclick=e=>{const b=e.target.closest('[data-i]');if(b)stand(+b.dataset.i)};
$('mini').onclick=()=>{halt();show('plan')};$('tour').onclick=()=>tour(touring?0:1);
let shotI=1;$('shot').onclick=()=>{const i=shotI;stand(i);$('cmpimg').src=$('shotimg').src;$('cmpimg').alt='Photograph: '+PHOTOS[i][1];$('cmp').hidden=false;$('cmpx').focus()};
$('cmpx').onclick=()=>{$('cmp').hidden=true;$('view').focus()};addEventListener('keydown',e=>{if(e.key==='Escape')$('cmp').hidden=true});

/* ---------- input ---------- */
const keys={},K={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',KeyD:'r',ArrowLeft:'tl',ArrowRight:'tr',KeyQ:'tl',KeyE:'tr'};
const press=(k,on)=>{if(on){halt();stop();me.y=EYE}keys[k]=on;const b=document.querySelector(`[data-k=${k}]`);b&&b.classList.toggle('on',!!on)};
addEventListener('keydown',e=>{const k=K[e.code];if(!k||mode!=='walk'||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('[role=tab]'))return;e.preventDefault();if(!keys[k])press(k,1)});
addEventListener('keyup',e=>{const k=K[e.code];if(k&&keys[k])press(k,0)});addEventListener('blur',()=>{for(const k in keys)if(keys[k])press(k,0)});
for(const b of document.querySelectorAll('[data-k]')){const k=b.dataset.k;b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);press(k,1)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys[k]&&press(k,0);b.oncontextmenu=e=>e.preventDefault();b.onclick=e=>{if(e.detail===0){press(k,1);setTimeout(()=>press(k,0),260)}}}

/* ---------- 3D ---------- */
let world=null;
const start=()=>{const T=THREE,cv=$('view'),gl=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
 gl.toneMapping=T.ACESFilmicToneMapping;const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.04,260);cam.rotation.order='YXZ';
 // Soft interior reflections
 {const s=new T.Scene(),b=(c,i,x,y,z,w,h,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);s.add(m)};b('#d8c4a9',.75,0,0,0,10,6,10);b('#ffffff',6,0,.4,-4.9,3.4,2.6,.1);b('#ffe2b4',9,-2,2.9,1,.5,.1,.5);b('#ffe2b4',9,2,2.9,1,.5,.1,.5);b('#ffe2b4',9,0,2.9,-2,.5,.1,.5);b('#ffcf90',2.4,-4.9,2,0,.1,.5,8);b('#8a6440',.7,0,-2.9,0,10,.1,10);const g=new T.PMREMGenerator(gl);scene.environment=g.fromScene(s,.03).texture;g.dispose()}
 const h=buildHouse(scene);blocks=SOLIDS;const hemi=new T.HemisphereLight('#fff6e8','#c7a27e',1.05);scene.add(hemi);
 const sun=new T.DirectionalLight('#fff1dc',0);sun.position.set(-6,14,-5);scene.add(sun);
 const bulbs=[0,1,2,3].map(()=>{const l=new T.PointLight('#ffe3c0',0,7.5,1.7);scene.add(l);return l});
 grid=new Uint8Array(NX*NZ);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const x=X0+i*CELL,z=Z0+j*CELL,ins=[...ROOMS,...OUTSIDE.filter(o=>o.id==='entry')].some(r=>x>r.r[0]-.2&&x<r.r[2]+.2&&z>r.r[1]-.2&&z<r.r[3]+.2)||(x>3.5&&x<4.95&&z>8.5&&z<9.6);grid[j*NX+i]=!ins||bad(x,z,.22)?1:0}
 // keep only what can be reached from the living room
 {const seen=new Uint8Array(NX*NZ),q=[near(2.5,4.9)];seen[q[0]]=1;while(q.length){const c=q.pop();for(const n of [c+1,c-1,c+NX,c-NX])if(n>=0&&n<NX*NZ&&!seen[n]&&!grid[n]){seen[n]=1;q.push(n)}}for(let i=0;i<grid.length;i++)if(!seen[i])grid[i]=1}
 $('mini').innerHTML=plan(0);$('big').innerHTML=plan(1);const marks=document.querySelectorAll('.me');

 const day=new T.Color('#bcd9ec'),night=new T.Color('#16213d'),paper=new T.Color('#e6d3bb');let eve=0,eveGoal=0,room=null,lit=0;
 $('eve').onclick=()=>{eveGoal=eveGoal?0:1;$('eve').setAttribute('aria-pressed',!!eveGoal)};
 const orb={a:-.55,e:.95,d:29,x:4.2,z:9.2};const clip=[new T.Plane(new T.Vector3(0,-1,0),2.28)];
 const modeSet=m=>{const o=m==='model';gl.clippingPlanes=o?clip:[];h.cap.visible=o;h.town.visible=!o;scene.background=o?paper:day.clone().lerp(night,eve);sun.intensity=o?1.7:0;h.M.lin.opacity=o?.3:.55;h.M.rad.opacity=o?.25:.6;for(const b of bulbs)if(o)b.intensity=0;room=null;lit=0};
 const pickRoom=(x,z)=>ROOMS.find(r=>x>=r.r[0]-.1&&x<=r.r[2]+.1&&z>=r.r[1]-.1&&z<=r.r[3]+.1)||(x<0?spot('entry'):spot(z>8.5?'lounge':'living'));

 /* pointer: drag to look, tap to walk */
 const ptr=new Map();let moved=0,pinch=0;const ray=new T.Raycaster(),v2=new T.Vector2(),flat=new T.Plane(new T.Vector3(0,1,0),0),v3=new T.Vector3();
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===1)moved=0;cv.focus({preventScroll:true})};
 cv.onpointermove=e=>{const p=ptr.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];ptr.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;moved=99;return}
  if(moved<5)return;if(mode==='model'){orb.a-=dx*.006;orb.e=Math.max(.25,Math.min(1.5,orb.e+dy*.005))}else{halt();look=null;const k=.0042*me.fov/62;me.yaw+=dx*k;me.pitch=Math.max(-1.2,Math.min(1.2,me.pitch+dy*k))}};
 cv.onpointerup=cv.onpointercancel=e=>{const had=ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(!had||moved>=5||e.type==='pointercancel')return;const b=cv.getBoundingClientRect();v2.set((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);ray.setFromCamera(v2,cam);
  const hits=ray.intersectObject(h.root,true).filter(i=>mode!=='model'||i.point.y<2.28).filter(i=>i.object.material.opacity===1);const q=hits[0]?hits[0].point:ray.ray.intersectPlane(flat,v3);if(!q)return;
  if(mode==='model'){const r=ROOMS.find(r=>q.x>r.r[0]&&q.x<r.r[2]&&q.z>r.r[1]&&q.z<r.r[3])||(q.x<-.2&&q.z<5.2?spot('entry'):null);if(r)enter(r.id)}else{halt();me.y=EYE;go(q.x,q.z)}};
 const zoom=k=>{if(mode==='model')orb.d=Math.max(9,Math.min(48,orb.d*k));else{goal.fov=Math.max(34,Math.min(88,goal.fov*k))}};
 cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0011))},{passive:false});

 let W=0,HH=0,ratio=Math.min(devicePixelRatio||1,1.75);const fit=()=>{const w=$('stage').clientWidth,k=$('stage').clientHeight;if(!w||!k)return;W=w;HH=k;gl.setPixelRatio(ratio);gl.setSize(w,k,false);cam.aspect=w/k;dirty=1};let dirty=1;const ro=new ResizeObserver(fit);ro.observe($('stage'));fit();
 let last=0,slow=0,bob=0;
 const step=dt=>{ // move the visitor
  let vx=0,vz=0;const s=Math.sin(me.yaw),c=Math.cos(me.yaw);const f=(keys.f?1:0)-(keys.b?1:0),r=(keys.r?1:0)-(keys.l?1:0);me.yaw+=((keys.tl?1:0)-(keys.tr?1:0))*1.7*dt;
  if(f||r){const n=1.9*dt/Math.hypot(f,r);vx=(-s*f+c*r)*n;vz=(-c*f-s*r)*n;const stuck=bad(me.x,me.z);if(stuck){const [x,z]=P(near(me.x,me.z));me.x+=(x-me.x)*Math.min(1,dt*8);me.z+=(z-me.z)*Math.min(1,dt*8)}else{if(!bad(me.x+vx,me.z))me.x+=vx;if(!bad(me.x,me.z+vz))me.z+=vz}me.pitch*=1-dt*.8}
  else if(path.length){const [x,z]=path[0],dx=x-me.x,dz=z-me.z,d=Math.hypot(dx,dz),sp=1.75*dt;const t=turnTo(me.yaw,Math.atan2(-dx,-dz));if(d>.15){me.yaw+=t*Math.min(1,dt*3.4);me.pitch+=(-.04-me.pitch)*Math.min(1,dt*2)}const k=Math.max(.12,1-Math.abs(t)/1.5);if(d<=sp*k){me.x=x;me.z=z;path.shift()}else{me.x+=dx/d*sp*k;me.z+=dz/d*sp*k}me.y+=(EYE-me.y)*Math.min(1,dt*4)}
  else if(look){const a=aim(...look),t=turnTo(me.yaw,a.yaw);me.yaw+=t*Math.min(1,dt*2.4);me.pitch+=(a.pitch-me.pitch)*Math.min(1,dt*2.4);if(Math.abs(t)<.02){look=null}}
  else if(done){const g=done;done=null;g()}
  me.fov+=(goal.fov-me.fov)*Math.min(1,dt*6);
  const near=Math.hypot(me.x+.88,me.z-5.08),open=near<1.9&&!(photo===0)&&!(touring&&me.z<3),y=(open?1.5:0)-Math.PI/2;h.door.rotation.y+=(y-h.door.rotation.y)*Math.min(1,dt*(calm?60:3.5));
 };
 const hud=()=>{for(const m of marks)m.setAttribute('transform',`translate(${me.x.toFixed(2)} ${me.z.toFixed(2)}) rotate(${(-me.yaw*180/Math.PI).toFixed(1)})`)};
 const lights=dt=>{const r=photo!==null?spot(PHOTOS[photo][2]):pickRoom(me.x,me.z);if(r!==room){room=r;$('room').textContent=r.name;$('sub').textContent=r.id==='entry'?'':size(r.r).map(t=>t).join(', about ').replace(/^/,'About ').replace(', about ',' (')+')'+(r.guess?['','. Mostly assumed: no photo yet','. Size assumed: no photo yet','. Position assumed: no photo yet'][r.guess]:'')}
  // nearest photograph taken in this room that matches the direction faced
  let best=-1,bs=1e9;PHOTOS.forEach((p,i)=>{if(p[2]!==r.id&&!(r.id==='kitchen'&&p[2]==='dining'))return;const y=Math.atan2(p[3][0]-p[4][0],p[3][2]-p[4][2]),e=Math.abs(turnTo(me.yaw,y))+.2*Math.hypot(p[3][0]-me.x,p[3][2]-me.z);if(e<bs){bs=e;best=i}});if(photo!==null)best=photo;$('shot').hidden=best<0;if(best>=0&&best!==shotI||!$('shotimg').src){shotI=best<0?1:best;$('shotimg').src=`photos/${PHOTOS[shotI][0]}.jpg`;$('shotimg').alt=PHOTOS[shotI][1]}
  const L=r.l||[[-.9,2.3,4.1],[-1.7,2.3,3.4],[-.8,2.4,6.2],[-1.2,2.2,2.9]];lit=Math.min(1,lit+dt*2.5);bulbs.forEach((b,i)=>{if(b.r!==r.id){b.r=r.id;b.position.set(...L[i]);if(lit===1)lit=.55}b.intensity=lit*(1.75+eve*1.1)*(r.id==='bath'?1.5:r.id==='small'||r.guess===3?.4:r.id==='foyer'?.65:1)});
  eve+=(eveGoal-eve)*Math.min(1,dt*3);hemi.intensity=1.05-eve*.7;gl.toneMappingExposure=1-eve*.06;h.M.lin.opacity=.4+eve*.3;h.M.rad.opacity=.45+eve*.3;scene.background.copy(day).lerp(night,eve);h.town.children.forEach(o=>{o.material.color.set(o.material.map?'#ffffff':'#7d9468').multiplyScalar(1-eve*.8)});
  if(Math.abs(eve-lastE)>.002){lastE=eve;for(const k in h.M){const m=h.M[k];if(m.isMeshStandardMaterial){m.userData.e??=m.envMapIntensity;m.envMapIntensity=m.userData.e*(1-eve*.55)}}}};let lastE=0;
 const frame=t=>{requestAnimationFrame(frame);const raw=(t-last)/1000,dt=Math.min(.05,raw||0);last=t;if(mode==='plan'||mode==='photos'||document.hidden){hud();return}
  if(raw>.045&&raw<.5){if(++slow>40&&ratio>.8){ratio*=.8;slow=0;fit()}}else slow=Math.max(0,slow-.5);
  if(mode==='walk'){step(dt);lights(dt);hud();const portrait=Math.min(1,cam.aspect/1.25),v=2*Math.atan(Math.tan(me.fov*Math.PI/360)/Math.max(.62,portrait))*180/Math.PI;cam.fov=Math.min(98,v);cam.position.set(me.x,me.y,me.z);cam.rotation.set(me.pitch,me.yaw,0)}
  else{hemi.intensity=1.25;gl.toneMappingExposure=.95;cam.fov=40;const d=orb.d/Math.min(1,cam.aspect/1.3),e=orb.e;cam.position.set(orb.x+Math.sin(orb.a)*Math.cos(e)*d,Math.sin(e)*d,orb.z+Math.cos(orb.a)*Math.cos(e)*d);cam.lookAt(orb.x,0,orb.z)}
  cam.updateProjectionMatrix();if(mode==='model'){cam.updateMatrixWorld();label()}reflect();gl.render(scene,cam)};
 // Reflection: render from the mirrored eye, flipped left to right, and look it up by screen position
 const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:2}),mc=new T.PerspectiveCamera(),refl=new T.Matrix4(),flip=new T.Matrix4().makeScale(-1,1,1),res=new T.Vector2(),live=new T.MeshBasicMaterial({color:'#e9e2d6'});mc.matrixAutoUpdate=mc.matrixWorldAutoUpdate=false;
 live.onBeforeCompile=s=>{s.uniforms.rt={value:rt.texture};s.uniforms.res={value:res};s.fragmentShader='uniform sampler2D rt;uniform vec2 res;\n'+s.fragmentShader.replace('#include <map_fragment>','vec2 q=gl_FragCoord.xy/res;diffuseColor.rgb*=texture2D(rt,vec2(1.-q.x,q.y)).rgb;')};
 const reflect=()=>{let on=null;for(const m of h.mirrors){m.mesh.material=h.M.mirror;if(mode==='walk'&&room&&m.room===room.id&&m.plane.distanceToPoint(cam.position)>.02)on=m}if(!on)return;cam.updateMatrixWorld();const n=on.plane.normal,d=on.plane.constant;refl.set(1-2*n.x*n.x,0,-2*n.x*n.z,-2*d*n.x,0,1,0,0,-2*n.z*n.x,0,1-2*n.z*n.z,-2*d*n.z,0,0,0,1);
  mc.matrixWorld.multiplyMatrices(refl,cam.matrixWorld).multiply(flip);mc.matrixWorldInverse.copy(mc.matrixWorld).invert();mc.projectionMatrix.copy(cam.projectionMatrix);mc.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  gl.getDrawingBufferSize(res);const w=Math.round(res.x*.6),k=Math.round(res.y*.6);if(rt.width!==w||rt.height!==k)rt.setSize(w,k);on.mesh.visible=false;gl.clippingPlanes=[on.plane];gl.setRenderTarget(rt);gl.render(scene,mc);gl.setRenderTarget(null);gl.clippingPlanes=[];on.mesh.visible=true;on.mesh.material=live};
 // Room names over the model
 const tags=ROOMS.map(r=>{const e=document.createElement('button');e.className='tag';e.textContent=r.name;e.onclick=()=>enter(r.id);$('tags').append(e);return[e,new T.Vector3((r.r[0]+r.r[2])/2,1.2,(r.r[1]+r.r[3])/2)]});
 const label=()=>{for(const [e,p] of tags){v3.copy(p).project(cam);e.style.transform=`translate(-50%,-50%) translate(${((v3.x+1)/2*W).toFixed(1)}px,${((1-v3.y)/2*HH).toFixed(1)}px)`}};
 world={mode:modeSet,me,route,tick:step};window.__walk=world;show(mode);place(PHOTOS[1][3],PHOTOS[1][4]);photo=1;requestAnimationFrame(frame);$('wait').hidden=true};
const fail=()=>{$('bar').parentNode.hidden=true;$('msg').textContent='The 3D view could not start on this device. The Photos tab still works.'};
const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js';s.onerror=fail;
s.onload=()=>{$('bar').style.width='70%';$('msg').textContent='Placing the furniture';setTimeout(()=>{try{start()}catch(e){console.error(e);fail()}},60)};document.head.append(s);
window.__stand=stand;window.__path=()=>path.length;
}
