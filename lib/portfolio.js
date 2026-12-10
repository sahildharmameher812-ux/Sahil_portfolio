import * as THREE from 'three';
import Lenis from 'lenis';

export default function initPortfolio() {
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function $(s){return document.querySelector(s)}
function $$(s){return [].slice.call(document.querySelectorAll(s))}
var lenis=null;
try{if(!reduce){lenis=new Lenis({lerp:.085,smoothWheel:true});document.documentElement.classList.add('lenis');lenis.stop()}}catch(e){lenis=null}

/* preloader: name + counter, then "Call me Sahil", panel shrinks, page scales in */
var pre=$('#pre'),pc=$('#pc'),pt=$('#pt'),n=0;
var tm0=setInterval(function(){n+=Math.ceil(Math.random()*8);if(n>=100){n=100;clearInterval(tm0);setTimeout(s2,350)}pc.textContent=n+'%'},reduce?5:55);
function s2(){pt.style.opacity=0;pc.style.opacity=0;setTimeout(function(){pt.textContent='Call me Sahil';pt.style.opacity=1;setTimeout(function(){pre.classList.add('shrink');setTimeout(function(){document.body.classList.add('go');pre.classList.add('go');document.body.classList.remove('ld');setTimeout(function(){document.body.classList.remove('go');if(lenis)lenis.start();pre.remove()},1700)},1300)},1000)},380)}

function go(h){var el=$(h);if(!el)return;if(lenis)lenis.scrollTo(el,{duration:1.4});else el.scrollIntoView({behavior:reduce?'auto':'smooth'})}
$$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();$('#menu').classList.remove('open');go(a.getAttribute('data-go'))})});
$('#mb').onclick=function(){$('#menu').classList.add('open')};
$('#mc').onclick=function(){$('#menu').classList.remove('open')};

/* hero tiles */
var tl=$('#tiles'),tiles=[];
for(var i=0;i<12;i++){var e=document.createElement('i');tl.appendChild(e);tiles.push(e)}
var hov=false,hx=.5,hy=.5,tAcc=0;
tiles.forEach(function(e,k){if(k!==3&&k!==8&&k!==10)e.classList.add('on')});
function tileTick(dt){
 if(hov){tiles.forEach(function(e,k){var cx=((k%6)+.5)/6,cy=(Math.floor(k/6)+.5)/2,d=Math.hypot(cx-hx,(cy-hy)*.6);
  if(!e.classList.contains('on')&&d<.12+tAcc*.9)e.classList.add('on')});tAcc+=dt*1.2;return}
 tAcc=0;tileTick.c=(tileTick.c||0)-dt;
 if(tileTick.c<=0){tileTick.c=.35+Math.random()*.55;
  var on=tiles.filter(function(e){return e.classList.contains('on')}),off=tiles.filter(function(e){return!e.classList.contains('on')}),t;
  if(on.length>=11)t=on[Math.floor(Math.random()*on.length)];
  else if(on.length<=8)t=off[Math.floor(Math.random()*off.length)];
  else t=Math.random()<.5?on[Math.floor(Math.random()*on.length)]:off[Math.floor(Math.random()*off.length)];
  if(t)t.classList.toggle('on')}}

/* hero: live sphere physics */
var st=$('#stage'),phys=null,stVis=true;
/* PERF: only simulate/render the hero while it is on screen */
if('IntersectionObserver' in window)new IntersectionObserver(function(es){stVis=es[0].isIntersecting}).observe(st);
try{
 var R=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true,powerPreference:'high-performance'});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setClearColor(0,0);
 var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(12,1,.1,200);C.position.z=10*Math.tan(20*Math.PI/180)/Math.tan(6*Math.PI/180);
 S.add(new THREE.AmbientLight(0xffffff,.45));var d3=new THREE.DirectionalLight(0xffffff,.5);d3.position.set(0,-6,-4);S.add(d3);
 var d1=new THREE.DirectionalLight(0xffffff,1.2);d1.position.set(-4,6,8);S.add(d1);
 var d2=new THREE.DirectionalLight(0xffffff,.6);d2.position.set(6,-3,5);S.add(d2);
 var VH=2*10*Math.tan(20*Math.PI/180),VW=VH*2.5;
 var sg=new THREE.SphereGeometry(1,28,28);
 var mBlack=new THREE.MeshStandardMaterial({color:0x060606,roughness:.3,metalness:.35});
 var KEYS=[0x6a14d6,0xd2691a,0xd4c11e,0xd01218,0xe0145f,0xb21ec4].map(function(c){return new THREE.Color(c)});
 function keyCol(t,out){var n=KEYS.length;t=((t%n)+n)%n;var i=Math.floor(t),f=t-i;f=Math.min(1,Math.max(0,(f-.5)/.5));f=f*f*(3-2*f);out.copy(KEYS[i]).lerp(KEYS[(i+1)%n],f)}
 var colMats=[];
 var mBub=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
  vertexShader:'varying vec3 n;varying vec3 v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 n;varying vec3 v;void main(){vec3 N=normalize(n),V=normalize(v);float d=max(dot(N,V),0.);float f=pow(1.-d,2.4);vec3 ir=.5+.5*cos(6.2831*(vec3(0.,.33,.67)+f*1.2+N.x*.3));float s1=pow(max(dot(N,normalize(vec3(-.42,.38,.82))),0.),90.);float s2=pow(max(dot(N,normalize(vec3(-.02,.42,.9))),0.),160.);float s3=pow(max(dot(N,normalize(vec3(.5,-.5,.7))),0.),30.)*.22;vec3 col=vec3(.02)+ir*f*.5+vec3(f*.6)+vec3(s1*.9+s2+s3);float a=clamp(.4+f*.6+s1+s2,0.,1.);gl_FragColor=vec4(col,a);}'});
 var defs=[[1,0],[.7,0],[.8,0],[.6,0],[.75,0],[1,2],[.85,2],[.65,2],[.95,2],[.7,2],[.6,1],[.65,1],[.5,1],[.6,1],[.7,1],[.8,1]];
 var B=defs.map(function(d,i){var cmat=null;if(d[1]===1){cmat=new THREE.MeshPhysicalMaterial({color:0x6a14d6,roughness:.36,metalness:.05,clearcoat:.5,clearcoatRoughness:.25});cmat.dl=Math.random()*.15;colMats.push(cmat)}var m=new THREE.Mesh(sg,d[1]===0?mBlack:d[1]===1?cmat:mBub);m.scale.setScalar(d[0]);S.add(m);var a=Math.random()*6.283;return{m:m,base:d[0],r:d[0],x:0,y:0,vx:Math.cos(a)*1.1,vy:Math.sin(a)*1.1,mass:d[0]*d[0]}});

 var cx=0,cy=0,tx=0,ty=0,cvx=0,cvy=0,hasM=false,placed=false;
 function size(){var w=st.clientWidth,h=st.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();VW=VH*w/h;var kk=Math.min(1,Math.max(.42,(w/h)/2.2));B.forEach(function(b){b.r=b.base*kk;b.m.scale.setScalar(b.r);b.mass=b.r*b.r})}
 size();addEventListener('resize',size);if(window.ResizeObserver)new ResizeObserver(size).observe(st);
 function place(){B.forEach(function(b,i){var k=0;do{b.x=(Math.random()-.5)*VW*.92;b.y=(Math.random()-.5)*VH*.8;k++}while(k<30&&B.slice(0,i).some(function(o){return Math.hypot(o.x-b.x,o.y-b.y)<o.r+b.r}))});placed=true}
 place();
 $('#fb').style.display='none';
 ['pointermove','pointerdown'].forEach(function(ev){st.addEventListener(ev,function(e){var b=st.getBoundingClientRect();tx=((e.clientX-b.left)/b.width-.5)*VW;ty=-((e.clientY-b.top)/b.height-.5)*VH;if(!hasM){cx=tx;cy=ty}hasM=true;hov=true;hx=(e.clientX-b.left)/b.width;hy=(e.clientY-b.top)/b.height})});
 ['pointerleave','pointercancel'].forEach(function(ev){st.addEventListener(ev,function(){hasM=false;hov=false})});
 st.addEventListener('pointerup',function(e){if(e.pointerType==='touch'){hasM=false;hov=false}});
 phys=function(dt,tm){
  colMats.forEach(function(m){keyCol(tm/3200+m.dl,m.color)});
  var pcx=cx,pcy=cy;
  if(hasM){cx+=(tx-cx)*Math.min(1,dt*16);cy+=(ty-cy)*Math.min(1,dt*16)}
  cvx+=((cx-pcx)/dt-cvx)*.3;cvy+=((cy-pcy)/dt-cvy)*.3;
  var i,j,b,o;
  for(i=0;i<B.length;i++){b=B[i];
   if(hasM){var dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy),mn=b.r+.5;
    if(d<mn&&d>1e-4){var nx=dx/d,ny=dy/d,ov=mn-d;b.vx+=nx*ov*40*dt+cvx*ov*8*dt;b.vy+=ny*ov*40*dt+cvy*ov*8*dt;b.x+=nx*ov*.15;b.y+=ny*ov*.15}}
   b.vx+=Math.sin(tm/900+i*2.1)*.35*dt;b.vy+=Math.cos(tm/1100+i*1.3)*.35*dt;
   var s=Math.hypot(b.vx,b.vy);if(s>9){b.vx*=9/s;b.vy*=9/s;s=9}
   if(s>1.1){var k=Math.max(1.1,s*Math.pow(.5,dt))/s;b.vx*=k;b.vy*=k}else if(s<.9&&s>1e-4){b.vx*=.9/s;b.vy*=.9/s}
   b.x+=b.vx*dt;b.y+=b.vy*dt;
   var lx=VW/2-b.r*.3,ly=VH/2-b.r*.3;
   if(b.x>lx){b.x=lx;b.vx=-Math.abs(b.vx)*.9}if(b.x<-lx){b.x=-lx;b.vx=Math.abs(b.vx)*.9}
   if(b.y>ly){b.y=ly;b.vy=-Math.abs(b.vy)*.9}if(b.y<-ly){b.y=-ly;b.vy=Math.abs(b.vy)*.9}}
  for(i=0;i<B.length;i++)for(j=i+1;j<B.length;j++){b=B[i];o=B[j];
   var ex=o.x-b.x,ey=o.y-b.y,ed=Math.hypot(ex,ey),em=b.r+o.r;
   if(ed<em&&ed>1e-4){var ux=ex/ed,uy=ey/ed,tot=b.mass+o.mass,pen=em-ed;
    b.x-=ux*pen*o.mass/tot;b.y-=uy*pen*o.mass/tot;o.x+=ux*pen*b.mass/tot;o.y+=uy*pen*b.mass/tot;
    var vn=(o.vx-b.vx)*ux+(o.vy-b.vy)*uy;
    if(vn<0){var im=-1.9*vn/(1/b.mass+1/o.mass);b.vx-=im*ux/b.mass;b.vy-=im*uy/b.mass;o.vx+=im*ux/o.mass;o.vy+=im*uy/o.mass}}}
  B.forEach(function(q){q.m.position.set(q.x,q.y,0)});
  R.render(S,C)};
}catch(err){phys=null}

/* scatter quote */
var q=$('#q'),words=q.textContent.split(' ');q.textContent='';
var sp=words.map(function(w,k){var s=document.createElement('span');s.textContent=w;
 s.dx=(Math.random()-.5)*700;s.dy=(Math.random()-.5)*500;s.r=(Math.random()-.5)*40;s.o=.2+Math.random()*.4;
 if(k%5===3)s.style.fontStyle='italic';q.appendChild(s);q.appendChild(document.createTextNode(' '));return s});

/* reveal on scroll */
if(!reduce&&'IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
 $$('h2.big').forEach(function(h){var tx=h.textContent,c=0;h.textContent='';tx.split(' ').forEach(function(w){var o=document.createElement('span');o.className='w';w.split('').forEach(function(ch){var s=document.createElement('span');s.textContent=ch;s.style.setProperty('--d',(c++*.035)+'s');o.appendChild(s)});h.appendChild(o);h.appendChild(document.createTextNode(' '));c+=2});io.observe(h)});
 $$('.ab h2,.q,.ph,.pj,.pi,.gl,.it,.sc,.ach>div,.cta h2,.cta p,.cta .pill,.cols>div').forEach(function(e,i){e.classList.add('rv');e.style.setProperty('--d',(i%3)*.09+'s');io.observe(e)});
}

/* swinging lanyard cards (spring pendulum driven by scroll position + cursor) */
var cards=$$('.pj').map(function(el){var o={el:el,lan:el.querySelector('.lan'),bg:el.querySelector('.bg'),a:0,w:0,tg:0,near:false};
 ['pointermove','pointerdown'].forEach(function(ev){el.addEventListener(ev,function(e){var b=el.getBoundingClientRect();o.tg=((e.clientX-b.left)/b.width-.5)*18})});
 ['pointerleave','pointercancel','pointerup'].forEach(function(ev){el.addEventListener(ev,function(){o.tg=0})});return o});

/* floating chips in CTA */
var cta=$('#contact'),chips=$$('#fl span').map(function(el,i){return{el:el,x:Math.random()*600,y:Math.random()*400,vx:(Math.random()-.5)*1.2,vy:(Math.random()-.5)*1.2}});
var px=-999,py=-999;addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY},{passive:true});

var scat=$('#scat'),ph=$('#phi'),clk=$('#clk'),phBox=$('.ph'),lastP=-1,cursorStep=null;
function tick(){clk.textContent=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'})}
tick();setInterval(tick,30000);
var last=0;
function frame(tm,dt){
 var vh=innerHeight;
 /* PERF: read all layout first, then write (no layout thrashing) */
 var r=scat.getBoundingClientRect(),pb=phBox.getBoundingClientRect(),cb=cta.getBoundingClientRect(),cr=null;
 if(!reduce){cr=cards.map(function(o){return o.el.getBoundingClientRect()})}
 if(stVis)tileTick(dt);
 var p=reduce?1:Math.min(1,Math.max(0,-r.top/(r.height-vh)*1.8));
 if(p!==lastP){lastP=p;sp.forEach(function(s){var k=1-p;s.style.transform='translate('+s.dx*k+'px,'+s.dy*k+'px) rotate('+s.r*k+'deg)';s.style.opacity=s.o+(1-s.o)*p})}
 if(!reduce){
  if(pb.bottom>-120&&pb.top<vh+120)ph.style.transform='translateY('+((pb.top+pb.height/2-vh/2)/vh*-60)+'px)';
  cards.forEach(function(o,i){var b=cr[i];if(b.bottom<-300||b.top>vh+300)return;var d=(b.top+b.height/2-vh/2)/vh;
   o.bg.style.transform='translateY('+(d*-40)+'px)';
   var target=Math.max(-32,Math.min(32,d*36))+o.tg+Math.sin(tm/1300+i*1.7)*2;
   o.w+=((target-o.a)*14-o.w*2.2)*dt;o.a+=o.w*dt;o.lan.style.transform='rotate('+o.a+'deg)'});
  if(cb.bottom>0&&cb.top<vh){var W=cb.width,H=cb.height;
   chips.forEach(function(c){var w=c.el.offsetWidth,h=c.el.offsetHeight,dx=c.x+w/2-(px-cb.left),dy=c.y+h/2-(py-cb.top),d=Math.hypot(dx,dy);
    if(d<150&&d>1){c.vx+=dx/d*.35;c.vy+=dy/d*.35}
    var s=Math.hypot(c.vx,c.vy);if(s>5){c.vx*=5/s;c.vy*=5/s}if(s>.5){c.vx*=.985;c.vy*=.985}
    c.x+=c.vx;c.y+=c.vy;
    if(c.x<0){c.x=0;c.vx=Math.abs(c.vx)}if(c.x>W-w){c.x=W-w;c.vx=-Math.abs(c.vx)}
    if(c.y<0){c.y=0;c.vy=Math.abs(c.vy)}if(c.y>H-h){c.y=H-h;c.vy=-Math.abs(c.vy)}
    c.el.style.transform='translate('+c.x+'px,'+c.y+'px)'})}
 }
 if(phys&&stVis)phys(dt,tm);
}
/* PERF: ONE requestAnimationFrame loop drives everything, cursor included */
function loop(tm){var dt=Math.min(.05,(tm-last)/1000||.016);last=tm;if(lenis)lenis.raf(tm);frame(tm,dt);if(cursorStep)cursorStep(tm,dt);requestAnimationFrame(loop)}
requestAnimationFrame(loop);

/* ink cursor: compact drop + short bendy tail, mix-blend-mode:difference.
   PERF fixes: small 360px canvas that is MOVED with a GPU transform (instead of a full-screen blended canvas),
   no shadowBlur, no full-screen clearRect, frame-rate independent smoothing, runs inside the single main loop. */
if(reduce||!matchMedia('(pointer:fine)').matches)return;
var CS=360,HC=CS/2,dpr=Math.min(devicePixelRatio,2);
var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.width=CS*dpr;cv.height=CS*dpr;
cv.style.cssText='position:fixed;left:0;top:0;width:'+CS+'px;height:'+CS+'px;pointer-events:none;z-index:45;mix-blend-mode:difference;opacity:0;will-change:transform';
document.body.appendChild(cv);
var x=cv.getContext('2d');
var NN=12,SEG=10,R0=22,mx=0,my=0,kx=0,ky=0,seen=false,ch=[],hist=[],ang=0,str=0,vis=0,lastMove=-1e9,shown=false;
for(var qi=0;qi<NN;qi++)ch.push({x:0,y:0});
addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;lastMove=performance.now();
 if(!seen){seen=true;kx=mx;ky=my;ch.forEach(function(c){c.x=mx;c.y=my});hist=[]}},{passive:true});
document.documentElement.addEventListener('mouseleave',function(){seen=false;vis=0});
function smooth(P,cont){if(cont)x.lineTo(P[0][0],P[0][1]);else x.moveTo(P[0][0],P[0][1]);for(var i=1;i<P.length-1;i++){x.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2)}x.lineTo(P[P.length-1][0],P[P.length-1][1])}
function hide(){if(shown){cv.style.opacity=0;shown=false;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height)}}
cursorStep=function(tm,dt){
 if(!seen){hide();return}
 var ox=kx,oy=ky,f=1-Math.pow(.45,dt*60);kx+=(mx-kx)*f;ky+=(my-ky)*f;
 var vx=kx-ox,vy=ky-oy,sp2=Math.hypot(vx,vy)/(dt*60);
 if(sp2>.6){var ta=Math.atan2(vy,vx),da=((ta-ang+Math.PI*3)%(Math.PI*2))-Math.PI;ang+=da*.35}
 str+=(Math.min(sp2/26,1)-str)*.25;
 var moving=(tm-lastMove)<90;
 vis=moving?Math.min(1,vis+dt*10):Math.max(0,vis-dt*2.6);
 ch[0].x=kx;ch[0].y=ky;
 for(var i=1;i<NN;i++){var p=ch[i-1],c=ch[i];c.x+=(p.x-c.x)*.42;c.y+=(p.y-c.y)*.42;var dx=c.x-p.x,dy=c.y-p.y,d=Math.hypot(dx,dy),m=SEG*(1-i/NN*.35);if(d>m){c.x=p.x+dx/d*m;c.y=p.y+dy/d*m}}
 hist.push({x:kx,y:ky,t:tm});while(hist.length&&tm-hist[0].t>240)hist.shift();
 if(vis<=.01){hide();return}
 if(!shown){cv.style.opacity=1;shown=true}
 cv.style.transform='translate3d('+(kx-HC)+'px,'+(ky-HC)+'px,0)';
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
 /* draw in page coordinates, shifted so the head sits in the middle of the small canvas */
 x.setTransform(dpr,0,0,dpr,(HC-kx)*dpr,(HC-ky)*dpr);
 var vs=vis*vis*(3-2*vis),k=.4+.6*vs,R=R0*k,al=vs;
 x.fillStyle='#fff';x.strokeStyle='#fff';x.lineCap='round';x.lineJoin='round';
 /* faint wispy streak behind the drop */
 for(var j=1;j<hist.length;j++){var ff=(j/hist.length);x.globalAlpha=.16*ff*al*Math.min(1,str*2.2);x.lineWidth=Math.max(1,R*.9*ff);x.beginPath();x.moveTo(hist[j-1].x,hist[j-1].y);x.lineTo(hist[j].x,hist[j].y);x.stroke()}
 /* body: tapered ribbon along the chain */
 x.globalAlpha=al;
 var Lp=[],Rp=[];
 for(var i2=0;i2<NN;i2++){var a0=ch[Math.max(0,i2-1)],a1=ch[Math.min(NN-1,i2+1)],ax=a1.x-a0.x,ay=a1.y-a0.y,al2=Math.hypot(ax,ay)||1,nx=-ay/al2,ny=ax/al2,t=i2/(NN-1),w=Math.max(1,R*(.12+.78*Math.pow(1-t,.75))*(.6+.4*Math.min(1,str*3+.2)));Lp.push([ch[i2].x+nx*w,ch[i2].y+ny*w]);Rp.push([ch[i2].x-nx*w,ch[i2].y-ny*w])}
 x.beginPath();smooth(Lp);var rr=Rp.slice().reverse();smooth(rr,true);x.closePath();x.fill();
 /* head drop: organic blob, squashed/stretched along motion */
 x.save();x.translate(kx,ky);x.rotate(ang);
 var sx=R*(1+str*.55),sy=R*(1-str*.22),nn=9,P=[];
 for(var i3=0;i3<nn;i3++){var a=i3/nn*6.2832,rd=1+.07*Math.sin(a*3+tm/380)+.05*Math.sin(a*2-tm/290);P.push([Math.cos(a)*rd*sx,Math.sin(a)*rd*sy])}
 x.beginPath();x.moveTo((P[nn-1][0]+P[0][0])/2,(P[nn-1][1]+P[0][1])/2);
 for(var i4=0;i4<nn;i4++){var q1=P[i4],q2=P[(i4+1)%nn];x.quadraticCurveTo(q1[0],q1[1],(q1[0]+q2[0])/2,(q1[1]+q2[1])/2)}
 x.closePath();x.fill();x.restore();
 x.globalAlpha=1};
}
