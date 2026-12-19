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
el("ellipse",{cx:160,cy:282,rx:96,ry:8,fill:"#071a73",opacity:".35"});
var scenes=[];
/* ---------- RUN ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,92,116,10,46,26,80],[0,74,156,14,60,30,95],[14,84,196,8,36,24,70]]);
 var fL=limb(zoom,FAR,21,15),fA=limb(zoom,FAR,14,10),tor=line(zoom,LIME,27),head=el("circle",{r:15,fill:LIME},zoom),nL=limb(zoom,LIME,22,16,1),nA=limb(zoom,LIME,15,11);
 var TH=[[0,-38],[.18,-12],[.38,62],[.52,38],[.68,8],[.85,-28]],KF=[[0,8],[.18,128],[.38,112],[.52,26],[.68,30],[.85,10]];
 function leg(H,p){var th=lerpK(TH,p),kf=lerpK(KF,p),k=add(H,th,56),f=add(k,th-kf,58);return[H,k,f,add(f,th-kf+95,14)]}
 function arm(S,p){var a=20-lerpK(TH,p)*1.15,e=add(S,a,38);return[S,e,add(e,a+(a>20?105:70),34)]}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.42,draw:function(p){var bob=-6*Math.abs(Math.sin(2*Math.PI*p)),H=[124,166+bob],S=add(H,180-38,62),Hd=add(H,180-36,90);
  fL(leg(H,p+.5));fA(arm(S,p));tor.setAttribute("points",pts([H,S]));head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]);nL(leg(H,p));nA(arm(S,p+.5))}});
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
 var tor=line(zoom,LIME,26);tor.setAttribute("points",pts([H,S]));el("circle",{cx:Hd[0],cy:Hd[1],r:15,fill:LIME},zoom);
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
 var pole=line(tilt,LIME,4),tor=line(tilt,LIME,26),head=el("circle",{r:15,fill:LIME},tilt),nL=limb(tilt,LIME,21,15,1),nA=limb(tilt,LIME,15,11);
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.3,draw:function(p,ps){var c=3*Math.sin(2*Math.PI*p),F=[150,252],K=[182,212+c*.5],H=[122,192+c],S=[184,152+c],Hd=[212,136+c];
  var arm=function(dx){var s=[S[0]+dx,S[1]];return[s,[s[0]+22,s[1]+26],[s[0]+44,s[1]+14]]};
  fL([[H[0]-10,H[1]],[K[0]-10,K[1]],[F[0]-10,F[1]]]);fA(arm(-8));var hn=arm(0)[2];pole.setAttribute("points",pts([hn,[hn[0]-140,hn[1]+22]]));
  tor.setAttribute("points",pts([H,S]));head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]);nL([H,K,F]);nA(arm(0));
  parts.forEach(function(e,i){var u=(ps*.45+i/parts.length)%1;e.setAttribute("cx",(96-u*(80+i*6)).toFixed(1));e.setAttribute("cy",(252-u*(30+i*4)+u*u*20).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
})();
/* ---------- SWIM ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,70,146,10,44,24,80],[0,46,172,14,58,28,95],[8,60,226,8,32,22,70]]);
 var H=[128,206],S=[202,198],Hd=[226,190];
 var wave2=el("path",{fill:"none",stroke:LIME,"stroke-width":4,"stroke-linecap":"round",opacity:".35"},zoom),wave=el("path",{fill:"none",stroke:LIME,"stroke-width":5,"stroke-linecap":"round",opacity:".6"},zoom);
 var fA=limb(zoom,FAR,15,11),fL=limb(zoom,FAR,19,13),tor=line(zoom,LIME,25),head=el("circle",{r:15,fill:LIME},zoom),nL=limb(zoom,LIME,20,14,1),nA=limb(zoom,LIME,16,12);
 var drops=[];for(var i=0;i<6;i++)drops.push(el("circle",{r:2.5+i%3,fill:LIME},zoom));
 function arm(p){var f=2*Math.PI*p,sn=Math.sin(f),u=[Math.cos(f),sn],e=[S[0]+36*u[0],S[1]+36*u[1]],b=sn>0?-.9*sn:1.3*-sn,v=[Math.cos(f+b),Math.sin(f+b)];return[S,e,[e[0]+32*v[0],e[1]+32*v[1]]]}
 function leg(p){var w=2*Math.PI*p*2,a=Math.PI+.12*Math.sin(w),k=[H[0]+44*Math.cos(a),H[1]+44*Math.sin(a)],b=a-.22*Math.sin(w-1),f=[k[0]+44*Math.cos(b),k[1]+44*Math.sin(b)];return[H,k,f,[f[0]-10*Math.cos(b+1.2),f[1]-10*Math.sin(b+1.2)]]}
 function wv(y,ph,amp){var d="";for(var x=16;x<=290;x+=8){d+=(d?" L":"M")+x+" "+(y+amp*Math.sin(x/20+ph)).toFixed(1)}return d}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.34,draw:function(p,ps){var roll=3*Math.sin(2*Math.PI*p);
  wave.setAttribute("d",wv(188,ps*1.4,4));wave2.setAttribute("d",wv(250,ps*1.1+2,3));
  fA(arm(p+.5));fL(leg(p+.25));tor.setAttribute("points",pts([[H[0],H[1]+roll*.4],S]));head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]+roll*.3);nL(leg(p));nA(arm(p));
  drops.forEach(function(e,i){var u=(ps*.5+i/drops.length)%1,src=i%2?[244,186]:[44,198];e.setAttribute("cx",(src[0]-u*(40+i*6)).toFixed(1));e.setAttribute("cy",(src[1]-u*22+u*u*30).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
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
