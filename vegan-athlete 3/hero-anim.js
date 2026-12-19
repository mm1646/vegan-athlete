(function(){
var svg=document.getElementById("speed-athlete");if(!svg)return;
var NS="http://www.w3.org/2000/svg",LIME="#d7ff1a",FAR="#a6c912",BG="#1646e8";
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e}
function D(a){a*=Math.PI/180;return[Math.sin(a),Math.cos(a)]}
function add(p,a,l){var v=D(a);return[p[0]+l*v[0],p[1]+l*v[1]]}
function pts(a){return a.map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")}
function lerpK(k,p){p=((p%1)+1)%1;for(var i=0;i<k.length;i++){var a=k[i],b=k[(i+1)%k.length],bp=b[0]<=a[0]?b[0]+1:b[0];var q=p<a[0]?p+1:p;if(q>=a[0]&&q<=bp){var t=(q-a[0])/(bp-a[0]);t=t*t*(3-2*t);return a[1]+(b[1]-a[1])*t}}return k[0][1]}
function line(g,c,w){return el("polyline",{fill:"none",stroke:c,"stroke-width":w,"stroke-linecap":"round","stroke-linejoin":"round"},g)}
function limb(g,c,w1,w2,outline){var o=null;if(outline)o=line(g,BG,w2+6);var a=line(g,c,w1),b=line(g,c,w2);return function(P){if(o){var k=P[1],f=P[2],m=[k[0]+(f[0]-k[0])*.28,k[1]+(f[1]-k[1])*.28];o.setAttribute("points",pts([m].concat(P.slice(2))))}a.setAttribute("points",pts(P.slice(0,2)));b.setAttribute("points",pts(P.slice(1)))}}
function speed(g,rows){return rows.map(function(r){var l=el("line",{x1:r[0],y1:r[2],x2:r[1],y2:r[2],stroke:LIME,"stroke-width":r[3],"stroke-linecap":"round","stroke-dasharray":r[4]+" "+r[5]},g);return{el:l,len:r[4]+r[5],v:r[6]}})}
function Body(g,c,n,outline){var o=[],cs=[],ps=[];var k=outline?2:1;for(var pass=0;pass<k;pass++){var col=(outline&&pass===0)?BG:c,cc=[],pp=[];for(var i=0;i<n;i++)cc.push(el("circle",{fill:col},g));for(var i=0;i<n-1;i++)pp.push(el("polygon",{fill:col},g));o.push({c:cc,p:pp,extra:(outline&&pass===0)?3.5:0,skip:(outline&&pass===0)?1:0})}
 return function(P,R){o.forEach(function(L){for(var i=0;i<P.length;i++){var r=R[i]+L.extra,ci=L.c[i];if(L.extra&&i<L.skip){ci.setAttribute("r",0);continue}ci.setAttribute("cx",P[i][0].toFixed(1));ci.setAttribute("cy",P[i][1].toFixed(1));ci.setAttribute("r",r.toFixed(1))}
  for(var i=0;i<P.length-1;i++){var a=P[i],b=P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,ra=R[i]+L.extra,rb=R[i+1]+L.extra;if(L.extra&&i<L.skip){var m=[a[0]+dx*.45,a[1]+dy*.45];a=m;ra=(ra+rb)/2}
   L.p[i].setAttribute("points",[[a[0]+nx*ra,a[1]+ny*ra],[b[0]+nx*rb,b[1]+ny*rb],[b[0]-nx*rb,b[1]-ny*rb],[a[0]-nx*ra,a[1]-ny*ra]].map(function(q){return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" "))}})}}
function crK(k,p,wrapAdd){wrapAdd=wrapAdd||0;var n=k.length;p=((p%1)+1)%1;var i=n-1;for(var j=0;j<n;j++){if(p<k[j][0]){i=j-1;break}}if(i<0)i=n-1;
 function at(m){var q=((m%n)+n)%n,cyc=Math.floor(m/n);return[k[q][0]+cyc,k[q][1]+cyc*wrapAdd]}
 var base=i,P0=at(base-1),P1=at(base),P2=at(base+1),P3=at(base+2),pp=p<P1[0]?p+1:p,t=(pp-P1[0])/(P2[0]-P1[0]),t2=t*t,t3=t2*t;
 return .5*((2*P1[1])+(-P0[1]+P2[1])*t+(2*P0[1]-5*P1[1]+4*P2[1]-P3[1])*t2+(-P0[1]+3*P1[1]-3*P2[1]+P3[1])*t3)}
function lerpU(k,p){p=((p%1)+1)%1;var kk=k.concat([[1,k[0][1]+(k[k.length-1][2]||0)]]);for(var i=0;i<k.length;i++){var a=kk[i],b=kk[i+1];if(p>=a[0]&&p<=b[0]){var t=(p-a[0])/(b[0]-a[0]);t=t*t*(3-2*t);return a[1]+(b[1]-a[1])*t}}return k[0][1]}
el("ellipse",{cx:160,cy:282,rx:96,ry:8,fill:"#071a73",opacity:".35"});
var scenes=[];
/* ---------- RUN ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,88,112,10,46,26,80],[0,70,152,14,60,30,95],[14,80,192,8,36,24,70]]);
 var fLeg=Body(zoom,FAR,5),fArm=Body(zoom,FAR,4),torso=Body(zoom,LIME,3),neck=Body(zoom,LIME,2),head=el("ellipse",{rx:13,ry:15,fill:LIME},zoom),nLeg=Body(zoom,LIME,5,1),nArm=Body(zoom,LIME,4,1);
 var HIP=[[0,30],[.15,8],[.3,-20],[.42,-36],[.55,-14],[.7,28],[.82,50],[.94,42]],KNEE=[[0,12],[.15,42],[.3,26],[.42,14],[.55,82],[.66,124],[.8,76],[.92,20]],ANK=[[0,-8],[.15,-2],[.3,16],[.42,40],[.6,16],[.85,-6]];
 var LEAN=22,G=262;
 function leg(H,p){var h=crK(HIP,p),kn=crK(KNEE,p),an=crK(ANK,p),K=add(H,h,56),A=add(K,h-kn,54),T=add(A,h-kn+90-an,17),C=add(K,h-kn,16);return[H,K,C,A,T]}
 function arm(S,p){var a=6+1.4*crK(HIP,p),E=add(S,a,35),W=add(E,a+78+(a<0?18:0),31);return[S,E,W,add(W,a+82,5)]}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.42,draw:function(p){
  var H=[128,G-112-6*Math.cos(4*Math.PI*(p-.12))];
  var Lf=leg(H,p+.5),Ln=leg(H,p),C=add(H,180-LEAN,34),S=add(H,180-LEAN,62),N=add(H,180-LEAN,74),Hd=add(H,180-LEAN-4,90);
  fLeg(Lf,[11,8.5,9,5.5,4]);fArm(arm(S,p),[7,5.5,4,4.5]);torso([H,C,S],[12.5,14,12]);neck([S,N],[6,5.5]);
  head.setAttribute("cx",Hd[0].toFixed(1));head.setAttribute("cy",Hd[1].toFixed(1));head.setAttribute("transform","rotate("+LEAN+" "+Hd[0].toFixed(1)+" "+Hd[1].toFixed(1)+")");
  nLeg(Ln,[11.5,9,9.5,6,4.5]);nArm(arm(S,p+.5),[7.5,6,4.5,5])}});
})();
/* ---------- CYCLE ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,90,122,10,44,24,85],[0,64,172,14,58,28,100],[6,56,212,8,30,22,75]]);
 var C=[150,236],R=17,H=[132,168],TL=54,SL=58,S=[188,124],Hd=[211,110];
 function ik(F){var dx=F[0]-H[0],dy=F[1]-H[1],dd=Math.hypot(dx,dy),a=(TL*TL-SL*SL+dd*dd)/(2*dd),h=Math.sqrt(Math.max(TL*TL-a*a,0)),mx=H[0]+a*dx/dd,my=H[1]+a*dy/dd,k1=[mx+h*dy/dd,my-h*dx/dd],k2=[mx-h*dy/dd,my+h*dx/dd];return k1[0]>k2[0]?k1:k2}
 function leg(p){var a=2*Math.PI*p,F=[C[0]+R*Math.cos(a),C[1]+R*Math.sin(a)];return[H,ik(F),F,[F[0]+12,F[1]+1]]}
 var fL=limb(zoom,FAR,20,14),fc=line(zoom,FAR,5);
 var wheels=[[82,240],[226,240]].map(function(c){var w=el("g",{},zoom);el("circle",{cx:c[0],cy:c[1],r:36,fill:"none",stroke:LIME,"stroke-width":7},w);var sp=el("g",{},w);for(var a=0;a<360;a+=45){var v=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];el("line",{x1:c[0],y1:c[1],x2:c[0]+33*v[0],y2:c[1]+33*v[1],stroke:LIME,"stroke-width":2.5,opacity:".6"},sp)}return{sp:sp,c:c}});
 [["82,240 150,236 128,172 82,240",7],["128,172 204,166 150,236",7],["226,240 206,160 214,154 224,158 222,170 214,168",6],["114,168 140,166",7]].forEach(function(f){var l=line(zoom,LIME,f[1]);l.setAttribute("points",f[0])});
 var tor=line(zoom,LIME,26);tor.setAttribute("points",pts([H,S]));el("ellipse",{cx:Hd[0],cy:Hd[1],rx:13,ry:15,fill:LIME,transform:"rotate(40 "+Hd[0]+" "+Hd[1]+")"},zoom);
 var ar=line(zoom,LIME,13);ar.setAttribute("points",pts([S,[205,146],[216,160]]));
 var nL=limb(zoom,LIME,21,15,1),nc=line(zoom,LIME,5);el("circle",{cx:C[0],cy:C[1],r:6,fill:LIME},zoom);
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.45,draw:function(p){var q=p+.5,a1=2*Math.PI*p,a2=2*Math.PI*q;fL(leg(q));fc.setAttribute("points",pts([C,[C[0]+R*Math.cos(a2),C[1]+R*Math.sin(a2)]]));nL(leg(p));nc.setAttribute("points",pts([C,[C[0]+R*Math.cos(a1),C[1]+R*Math.sin(a1)]]));
  wheels.forEach(function(w){w.sp.setAttribute("transform","rotate("+(p*360*2.2%360).toFixed(1)+" "+w.c[0]+" "+w.c[1]+")")})}});
})();
/* ---------- SKI ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),tilt=el("g",{transform:"rotate(12 150 200)"},zoom),lines=speed(tilt,[[0,92,126,10,44,24,85],[0,76,174,14,58,28,100],[8,68,214,8,32,22,75]]);
 var parts=[];for(var i=0;i<7;i++)parts.push(el("circle",{r:3+i%3*1.5,fill:LIME},tilt));
 var fL=limb(tilt,FAR,20,14),fA=limb(tilt,FAR,14,10);
 var skis=line(tilt,LIME,7);skis.setAttribute("d","");var sk=el("path",{d:"M58 258 L238 258 Q252 258 257 245",fill:"none",stroke:LIME,"stroke-width":7,"stroke-linecap":"round"},tilt);svg.removeChild?null:null;tilt.removeChild(skis);
 var pole=line(tilt,LIME,4),tor=line(tilt,LIME,26),head=el("ellipse",{rx:13,ry:15,fill:LIME},tilt),nL=limb(tilt,LIME,21,15,1),nA=limb(tilt,LIME,15,11);
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.3,draw:function(p,ps){var c=3*Math.sin(2*Math.PI*p),F=[150,252],K=[182,212+c*.5],H=[122,192+c],S=[184,152+c],Hd=[212,136+c];
  var arm=function(dx){var s=[S[0]+dx,S[1]];return[s,[s[0]+22,s[1]+26],[s[0]+44,s[1]+14]]};
  fL([[H[0]-10,H[1]],[K[0]-10,K[1]],[F[0]-10,F[1]]]);fA(arm(-8));var hn=arm(0)[2];pole.setAttribute("points",pts([hn,[hn[0]-140,hn[1]+22]]));
  tor.setAttribute("points",pts([H,S]));head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]);head.setAttribute("transform","rotate(45 "+Hd[0]+" "+Hd[1]+")");nL([H,K,F]);nA(arm(0));
  parts.forEach(function(e,i){var u=(ps*.45+i/parts.length)%1;e.setAttribute("cx",(96-u*(80+i*6)).toFixed(1));e.setAttribute("cy",(252-u*(30+i*4)+u*u*20).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
})();
/* ---------- SWIM ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,64,150,10,44,24,80],[0,46,176,14,58,28,95],[8,56,222,8,32,22,70]]);
 var SURF=197;
 var fArm=Body(zoom,FAR,4),fLeg=Body(zoom,FAR,4),torso=Body(zoom,LIME,3),head=el("ellipse",{rx:15,ry:13,fill:LIME},zoom),nLeg=Body(zoom,LIME,4),nArm=Body(zoom,LIME,4,1);
 var water=el("path",{fill:BG,opacity:".38"},zoom),wave=el("path",{fill:"none",stroke:LIME,"stroke-width":4,"stroke-linecap":"round"},zoom);
 var drops=[];for(var i=0;i<6;i++)drops.push(el("circle",{r:2+i%3,fill:LIME},zoom));
 var UA=[[0,8],[.15,42],[.3,82],[.45,150],[.53,182],[.66,238],[.8,300],[.92,344]],FA=[[0,12],[.15,82],[.3,112],[.45,168],[.53,184],[.66,118],[.8,70],[.92,26]];
 function arm(S,p){var u=crK(UA,p,360)*Math.PI/180,f=crK(FA,p)*Math.PI/180,E=[S[0]+33*Math.cos(u),S[1]+33*Math.sin(u)],W=[E[0]+31*Math.cos(f),E[1]+31*Math.sin(f)];return[S,E,W,[W[0]+6*Math.cos(f),W[1]+6*Math.sin(f)]]}
 function leg(H,q){var w=2*Math.PI*q,a=Math.PI-.08+.13*Math.sin(w),K=[H[0]+52*Math.cos(a),H[1]+52*Math.sin(a)],b=a-.05-.2*Math.max(0,Math.sin(w+.9)),A=[K[0]+50*Math.cos(b),K[1]+50*Math.sin(b)],c=b+.25;return[H,K,A,[A[0]+15*Math.cos(c),A[1]+15*Math.sin(c)]]}
 function wv(ph){var d="";for(var x=10;x<=292;x+=7){d+=(d?" L":"M")+x+" "+(SURF+3.5*Math.sin(x/22+ph)).toFixed(1)}return d}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.3,draw:function(p,ps){var roll=2*Math.sin(2*Math.PI*p),H=[132,198+roll*.5],C=[170,196],S=[204,193-roll*.4],Hd=[228,191];
  fArm(arm(S,p+.5),[7,5.5,4.5,5]);fLeg(leg(H,p*3+.5),[10.5,8,5,3.5]);torso([H,C,S],[12,13,12.5]);
  head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]);nLeg(leg(H,p*3),[11,8.5,5.5,4]);nArm(arm(S,p),[7.5,6,5,5.5]);
  var w=wv(ps*1.3);wave.setAttribute("d",w);water.setAttribute("d",w+" L292 300 L10 300 Z");
  drops.forEach(function(e,i){var u=(ps*.45+i/drops.length)%1,src=i%2?[246,SURF]:[52,SURF+4];e.setAttribute("cx",(src[0]-u*(36+i*6)).toFixed(1));e.setAttribute("cy",(src[1]-u*20+u*u*26).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
})();
/* ---------- timeline: everything in slow motion ---------- */
var SCENE=4.6,SLOW=.14;
function ease(x){return x<0?0:x>1?1:x*x*(3-2*x)}
function rate(t){return 1}
var state=scenes.map(function(){return{p:0,ps:0}}),last=null,reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,clock=0;
function frame(now){var dt=last==null?0:Math.min((now-last)/1000,.05);last=now;clock+=dt;var T=window.__T!=null?window.__T:clock;
 var idx=Math.floor(T/SCENE)%scenes.length,t=T%SCENE;
 scenes.forEach(function(s,i){var on=i===idx;var st=state[i];
  if(window.__T!=null){st.p=0;st.ps=0;var n=Math.round(t/.01);for(var j=0;j<n;j++){var r=rate(j*.01);st.p+=s.rate*r*.01;st.ps+=r*.01}}
  else if(on){var r=rate(t);st.p+=s.rate*r*dt;st.ps+=r*dt}
  if(on&&t<.05&&window.__T==null){st.p=0;st.ps=0}
  var op=on?Math.min(1,t/.25,(SCENE-t)/.3):0;s.g.setAttribute("opacity",op.toFixed(2));
  if(!on)return;
  var z=1+.06*ease(t/SCENE);s.zoom.setAttribute("transform","translate(150 200) scale("+z.toFixed(4)+") translate(-150 -200)");
  s.draw(st.p,st.ps);
  s.lines.forEach(function(l){l.el.setAttribute("stroke-dashoffset",(-(T*l.v)%l.len).toFixed(1))})});
 if(!reduce&&window.__T==null)requestAnimationFrame(frame)}
if(reduce){window.__T=1.5;frame(0);window.__T=null}else requestAnimationFrame(frame);
window.__speedAthlete=frame;
})();
