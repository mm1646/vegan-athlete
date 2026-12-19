(function(){
var svg=document.getElementById("speed-athlete");if(!svg)return;
var NS="http://www.w3.org/2000/svg",LIME="#d7ff1a",FAR="#a6c912",BG="#1646e8",NAVY="#0a2491",NAVY2="#071a6b",BLK="#14161f",BLK2="#2a2e3d",WH="#ffffff",WH2="#cfd6f2";
function at(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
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
/* ---------- RUN (easy 5k/10k jog) ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,84,112,10,46,26,70],[0,66,152,14,60,30,80],[14,76,192,8,36,24,60]]);
 var fLeg=Body(zoom,"#3e2416",5),fShort=Body(zoom,BLK2,2),fShoe=Body(zoom,WH2,2),fArm=Body(zoom,"#3e2416",4),torso=Body(zoom,"#5c3620",3),vest=Body(zoom,WH,3),bib=el("rect",{width:14,height:11,rx:2,fill:NAVY},zoom),neck=Body(zoom,"#5c3620",2),head=el("ellipse",{rx:13,ry:15,fill:"#5c3620"},zoom),cap=el("path",{fill:NAVY},zoom),pelvis=Body(zoom,BLK,2),nLeg=Body(zoom,"#5c3620",5),nShort=Body(zoom,BLK,2),nShoe=Body(zoom,WH,2),nArm=Body(zoom,"#5c3620",4);
 /* hip and knee angles through one stride (contact at 0, toe-off at .38) */
 var HIP=[[0,28],[.1,22],[.2,12],[.3,0],[.38,-12],[.48,-8],[.6,10],[.7,24],[.8,32],[.9,31]],
     KNEE=[[0,16],[.1,36],[.2,38],[.3,28],[.38,20],[.48,52],[.6,88],[.7,96],[.8,70],[.9,32]],
     ANK=[[0,-10],[.1,0],[.2,2],[.3,10],[.38,26],[.5,16],[.7,4],[.9,-8]];
 var LEAN=8,G=262,TL=52,SL=52;
 function legRel(p){var h=crK(HIP,p),kn=crK(KNEE,p),an=crK(ANK,p),K=add([0,0],h,TL),A=add(K,h-kn,SL);return{h:h,kn:kn,an:an,K:K,A:A}}
 /* hip height: keep the planted foot on the ground, smoothed */
 var HY=[],M=200;for(var i=0;i<M;i++){var q=i/M,l1=legRel(q),l2=legRel(q+.5),f=Math.max(l1.A[1]+5,l2.A[1]+5);HY.push(G-f)}
 for(var pass=0;pass<4;pass++){var nh=[];for(var i=0;i<M;i++){var s=0;for(var j=-6;j<=6;j++)s+=HY[(i+j+M)%M];nh.push(s/13)}HY=nh}
 function hy(p){p=((p%1)+1)%1;var x=p*M,i=Math.floor(x),t=x-i;return HY[i%M]*(1-t)+HY[(i+1)%M]*t}
 function leg(H,p){var l=legRel(p),K=[H[0]+l.K[0],H[1]+l.K[1]],A=[H[0]+l.A[0],H[1]+l.A[1]],C=add(K,l.h-l.kn,15),T=add(A,l.h-l.kn+90-l.an,16);return[H,K,C,A,T]}
 function arm(S,p){var a=2+.8*(crK(HIP,p)-10),E=add(S,a,34),W=add(E,a+92,29);return[S,E,W,add(W,a+92,5)]}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.34,draw:function(p){
  var H=[132,hy(p)],Lf=leg(H,p+.5),Ln=leg(H,p),C=add(H,180-LEAN,34),S=add(H,180-LEAN,62),N=add(H,180-LEAN,74),Hd=add(H,180-LEAN-3,90);
  fLeg(Lf,[11,8.5,9,5.5,4]);fShort([H,at(H,Lf[1],.42)],[12.5,10.5]);fShoe([Lf[3],Lf[4]],[6.5,5.5]);fArm(arm(S,p),[7,5.5,4,4.5]);torso([H,C,S],[12.5,14,12]);vest([at(H,S,.06),C,at(H,S,.92)],[13.5,15,12.5]);
  var bc=at(H,S,.45);bib.setAttribute("x",(bc[0]-4).toFixed(1));bib.setAttribute("y",(bc[1]-6).toFixed(1));bib.setAttribute("transform","rotate("+LEAN+" "+bc[0].toFixed(1)+" "+bc[1].toFixed(1)+")");neck([S,N],[6,5.5]);
  head.setAttribute("cx",Hd[0].toFixed(1));head.setAttribute("cy",Hd[1].toFixed(1));head.setAttribute("transform","rotate("+LEAN+" "+Hd[0].toFixed(1)+" "+Hd[1].toFixed(1)+")");
  cap.setAttribute("d","M"+(Hd[0]-14).toFixed(1)+" "+(Hd[1]-2).toFixed(1)+" a14 14 0 0 1 28 0 l8 1 q-2 3 -8 3 h-28 z");cap.setAttribute("transform","rotate("+LEAN+" "+Hd[0].toFixed(1)+" "+Hd[1].toFixed(1)+")");
  pelvis([at(H,S,.1),H],[13.4,12.8]);nLeg(Ln,[11.5,9,9.5,6,4.5]);nShort([H,at(H,Ln[1],.42)],[12.8,11]);nShoe([Ln[3],Ln[4]],[7,6]);nArm(arm(S,p+.5),[7.5,6,4.5,5])}});
})();
/* ---------- CYCLE ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,90,122,10,44,24,85],[0,64,172,14,58,28,100],[6,56,212,8,30,22,75]]);
 var C=[150,236],R=17,H=[132,168],TL=54,SL=58,S=[188,124],Hd=[211,110];
 function ik(F){var dx=F[0]-H[0],dy=F[1]-H[1],dd=Math.hypot(dx,dy),a=(TL*TL-SL*SL+dd*dd)/(2*dd),h=Math.sqrt(Math.max(TL*TL-a*a,0)),mx=H[0]+a*dx/dd,my=H[1]+a*dy/dd,k1=[mx+h*dy/dd,my-h*dx/dd],k2=[mx-h*dy/dd,my+h*dx/dd];return k1[0]>k2[0]?k1:k2}
 function leg(p){var a=2*Math.PI*p,F=[C[0]+R*Math.cos(a),C[1]+R*Math.sin(a)];return[H,ik(F),F,[F[0]+12,F[1]+1]]}
 var fL=limb(zoom,"#7a4a2c",20,14),fSh=line(zoom,BLK2,21),fShoe=line(zoom,WH2,10),fc=line(zoom,FAR,5);
 var wheels=[[82,240],[226,240]].map(function(c){var w=el("g",{},zoom);el("circle",{cx:c[0],cy:c[1],r:36,fill:"none",stroke:BLK,"stroke-width":8},w);el("circle",{cx:c[0],cy:c[1],r:31,fill:"none",stroke:LIME,"stroke-width":2.5},w);var sp=el("g",{},w);for(var a=0;a<360;a+=45){var v=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];el("line",{x1:c[0],y1:c[1],x2:c[0]+33*v[0],y2:c[1]+33*v[1],stroke:LIME,"stroke-width":2.5,opacity:".6"},sp)}return{sp:sp,c:c}});
 [["82,240 150,236 128,172 82,240",7],["128,172 204,166 150,236",7],["226,240 206,160 214,154 224,158 222,170 214,168",6],["114,168 140,166",7]].forEach(function(f){var l=line(zoom,LIME,f[1]);l.setAttribute("points",f[0])});
 var tor=line(zoom,NAVY,30);tor.setAttribute("points",pts([[H[0],H[1]-2],S]));var st=line(zoom,LIME,4);st.setAttribute("points",pts([at(H,S,.15),at(H,S,.85)]));var st2=line(zoom,WH,4);st2.setAttribute("points",pts([at([H[0],H[1]+7],[S[0],S[1]+7],.15),at([H[0],H[1]+7],[S[0],S[1]+7],.85)]));
 el("ellipse",{cx:Hd[0],cy:Hd[1],rx:13,ry:15,fill:"#9a6440",transform:"rotate(40 "+Hd[0]+" "+Hd[1]+")"},zoom);el("path",{d:"M"+(Hd[0]-16)+" "+(Hd[1]+2)+" a16 18 0 0 1 32 0 q4 3 -2 6 h-30 z",fill:WH,transform:"rotate(40 "+Hd[0]+" "+Hd[1]+")"},zoom);el("rect",{x:Hd[0]+4,y:Hd[1]+1,width:12,height:5,rx:2,fill:BLK,transform:"rotate(40 "+Hd[0]+" "+Hd[1]+")"},zoom);
 var ar=line(zoom,"#9a6440",13);ar.setAttribute("points",pts([S,[205,146],[216,160]]));var sl=line(zoom,NAVY,17);sl.setAttribute("points",pts([S,at(S,[205,146],.6)]));var gl=el("circle",{cx:216,cy:160,r:6,fill:BLK},zoom);
 var nL=limb(zoom,"#9a6440",21,15),nSh=line(zoom,BLK,22),nShoe=line(zoom,WH,11),nc=line(zoom,LIME,5);el("circle",{cx:C[0],cy:C[1],r:6,fill:LIME},zoom);
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.45,draw:function(p){var q=p+.5,a1=2*Math.PI*p,a2=2*Math.PI*q;var lq=leg(q),lp=leg(p);fL(lq);fSh.setAttribute("points",pts([[H[0]-3,H[1]],at(H,lq[1],.6)]));fShoe.setAttribute("points",pts([lq[2],lq[3]]));fc.setAttribute("points",pts([C,[C[0]+R*Math.cos(a2),C[1]+R*Math.sin(a2)]]));nL(lp);nSh.setAttribute("points",pts([[H[0]-3,H[1]],at(H,lp[1],.6)]));nShoe.setAttribute("points",pts([lp[2],lp[3]]));nc.setAttribute("points",pts([C,[C[0]+R*Math.cos(a1),C[1]+R*Math.sin(a1)]]));
  wheels.forEach(function(w){w.sp.setAttribute("transform","rotate("+(p*360*2.2%360).toFixed(1)+" "+w.c[0]+" "+w.c[1]+")")})}});
})();
/* ---------- SKI ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),tilt=el("g",{transform:"rotate(12 150 200)"},zoom),lines=speed(tilt,[[0,92,126,10,44,24,85],[0,76,174,14,58,28,100],[8,68,214,8,32,22,75]]);
 var parts=[];for(var i=0;i<7;i++)parts.push(el("circle",{r:3+i%3*1.5,fill:WH},tilt));
 var fL=limb(tilt,BLK2,22,17),fA=limb(tilt,NAVY2,16,13);
 var skis=line(tilt,LIME,7);skis.setAttribute("d","");var sk=el("path",{d:"M58 258 L238 258 Q252 258 257 245",fill:"none",stroke:LIME,"stroke-width":7,"stroke-linecap":"round"},tilt);svg.removeChild?null:null;tilt.removeChild(skis);
 var pole=line(tilt,WH,4),binds=[el("rect",{width:40,height:5,rx:2,fill:BLK2},tilt),el("rect",{width:40,height:5,rx:2,fill:BLK},tilt)],shaftF=line(tilt,WH2,22),footF=el("path",{fill:WH2},tilt),seat=Body(tilt,BLK,5),tor=Body(tilt,NAVY,3),zip=line(tilt,LIME,3),head=el("ellipse",{rx:13,ry:15,fill:"#d19a6e"},tilt),helm=el("path",{fill:WH},tilt),gog=el("rect",{width:13,height:7,rx:3,fill:BLK},tilt),lens=el("rect",{width:8,height:4,rx:2,fill:LIME},tilt),nL=limb(tilt,BLK,23,18),shaftN=line(tilt,WH,23),footN=el("path",{fill:WH},tilt),buckle=el("line",{stroke:BLK2,"stroke-width":2.5,"stroke-linecap":"round"},tilt),nA=limb(tilt,NAVY,17,13),gloves=el("circle",{r:6.5,fill:BLK},tilt);
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.3,draw:function(p,ps){var c=3*Math.sin(2*Math.PI*p),F=[152,236],K=[182,208+c*.5],H=[122,192+c],S=[184,152+c],Hd=[212,136+c];
  var arm=function(dx){var s=[S[0]+dx,S[1]];return[s,[s[0]+22,s[1]+26],[s[0]+44,s[1]+14]]};
  fL([[H[0]-3,H[1]],[K[0]-10,K[1]],[F[0]-10,F[1]]]);fA(arm(-8));var hn=arm(0)[2];pole.setAttribute("points",pts([hn,[hn[0]-140,hn[1]+22]]));
  function shaft(Kp,A){var dx=Kp[0]-A[0],dy=Kp[1]-A[1],l=Math.hypot(dx,dy);return pts([[A[0]+2,A[1]+6],[A[0]+dx/l*12,A[1]+dy/l*12]])}
  function foot(A){var x=A[0],S=251;return "M"+(x-15)+" "+S+" L"+(x-15)+" "+(S-13)+" Q"+(x-13)+" "+(S-20)+" "+(x-3)+" "+(S-19)+" L"+(x+9)+" "+(S-14)+" Q"+(x+21)+" "+(S-10)+" "+(x+23)+" "+(S-4)+" L"+(x+23)+" "+S+" Z"}
  binds[0].setAttribute("x",F[0]-30);binds[0].setAttribute("y",250);binds[1].setAttribute("x",F[0]-20);binds[1].setAttribute("y",250);
  shaftF.setAttribute("points",shaft([K[0]-10,K[1]],[F[0]-10,F[1]]));footF.setAttribute("d",foot([F[0]-10,F[1]]));seat([at(H,S,.32),at(H,S,.12),H,at(H,K,.45),K],[14,14.2,13.6,12.4,11.5]);tor([at(H,S,.25),at(H,S,.6),S],[14.6,15.5,14]);zip.setAttribute("points",pts([at(H,S,.2),at(H,S,.9)].map(function(q){return[q[0]+2,q[1]+8]})));
  var rt="rotate(45 "+Hd[0]+" "+Hd[1]+")";head.setAttribute("cx",Hd[0]);head.setAttribute("cy",Hd[1]);head.setAttribute("transform",rt);helm.setAttribute("d","M"+(Hd[0]-16)+" "+(Hd[1]+2)+" a16 18 0 0 1 32 0 v3 h-32 z");helm.setAttribute("transform",rt);gog.setAttribute("x",Hd[0]+2);gog.setAttribute("y",Hd[1]+3);gog.setAttribute("transform",rt);lens.setAttribute("x",Hd[0]+5);lens.setAttribute("y",Hd[1]+4.5);lens.setAttribute("transform",rt);
  nL([H,K,F]);shaftN.setAttribute("points",shaft(K,F));footN.setAttribute("d",foot(F));buckle.setAttribute("x1",F[0]-4);buckle.setAttribute("y1",F[1]+2);buckle.setAttribute("x2",F[0]+9);buckle.setAttribute("y2",F[1]+6);nA(arm(0));gloves.setAttribute("cx",hn[0]);gloves.setAttribute("cy",hn[1]);
  parts.forEach(function(e,i){var u=(ps*.45+i/parts.length)%1;e.setAttribute("cx",(96-u*(80+i*6)).toFixed(1));e.setAttribute("cy",(252-u*(30+i*4)+u*u*20).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
})();
/* ---------- SWIM ---------- */
(function(){
 var g=el("g",{}),zoom=el("g",{},g),lines=speed(zoom,[[0,64,148,10,44,24,80],[0,46,172,14,58,28,95],[8,56,240,8,32,22,70]]);
 var SURF=197;
 var fArm=Body(zoom,"#dcae8c",4),fLeg=Body(zoom,"#dcae8c",4),fFoot=el("ellipse",{rx:13,ry:6,fill:"#dcae8c"},zoom),fJam=Body(zoom,NAVY2,2),torso=Body(zoom,"#f3cfb0",3),head=el("ellipse",{rx:14,ry:12.5,fill:"#f3cfb0"},zoom),capS=el("path",{fill:WH},zoom),strap=el("path",{fill:"none",stroke:BLK,"stroke-width":2.6,"stroke-linecap":"round"},zoom),lensS=el("ellipse",{rx:5,ry:4,fill:BLK},zoom),glint=el("ellipse",{rx:2.2,ry:1.4,fill:"#9db8ff"},zoom),nLeg=Body(zoom,"#f3cfb0",4),nFoot=el("ellipse",{rx:13.5,ry:6.5,fill:"#f3cfb0"},zoom),jam=Body(zoom,NAVY,3),nArm=Body(zoom,"#f3cfb0",4);
 var water=el("path",{fill:BG,opacity:".42"},zoom),wave=el("path",{fill:"none",stroke:"#9db8ff","stroke-width":4,"stroke-linecap":"round"},zoom);
 var drops=[];for(var i=0;i<6;i++)drops.push(el("circle",{r:2+i%3,fill:"#b8ccff"},zoom));
 var UA=[[0,8],[.15,42],[.3,82],[.45,150],[.53,182],[.66,238],[.8,300],[.92,344]],FA=[[0,12],[.15,82],[.3,112],[.45,168],[.53,184],[.66,118],[.8,70],[.92,26]];
 function arm(S,p){var u=crK(UA,p,360)*Math.PI/180,f=crK(FA,p)*Math.PI/180,E=[S[0]+33*Math.cos(u),S[1]+33*Math.sin(u)],W=[E[0]+31*Math.cos(f),E[1]+31*Math.sin(f)];return[S,E,W,[W[0]+6*Math.cos(f),W[1]+6*Math.sin(f)]]}
 function leg(H,q){var w=2*Math.PI*q,a=Math.PI-.08+.13*Math.sin(w),K=[H[0]+49*Math.cos(a),H[1]+49*Math.sin(a)],b=a-.05-.2*Math.max(0,Math.sin(w+.9)),A=[K[0]+47*Math.cos(b),K[1]+47*Math.sin(b)],c=b+.18;return[H,K,A,[A[0]+16*Math.cos(c),A[1]+16*Math.sin(c)]]}
 function foot(e,L){var A=L[2],T=L[3],m=at(A,T,.55),ang=Math.atan2(T[1]-A[1],T[0]-A[0])*180/Math.PI;e.setAttribute("cx",m[0].toFixed(1));e.setAttribute("cy",m[1].toFixed(1));e.setAttribute("transform","rotate("+ang.toFixed(1)+" "+m[0].toFixed(1)+" "+m[1].toFixed(1)+")")}
 function wv(ph){var d="";for(var x=10;x<=292;x+=7){d+=(d?" L":"M")+x+" "+(SURF+3.5*Math.sin(x/22+ph)).toFixed(1)}return d}
 scenes.push({g:g,zoom:zoom,lines:lines,rate:.3,draw:function(p,ps){var roll=2*Math.sin(2*Math.PI*p),H=[146,198+roll*.5],C=[182,196],S=[214,193-roll*.4],Hd=[237,194];
  fArm(arm(S,p+.5),[7,5.5,4.5,5]);var lf=leg(H,p*3+.5),ln=leg(H,p*3);fLeg(lf,[10.5,8,5,4]);foot(fFoot,lf);fJam([H,at(H,lf[1],.45)],[12,10.5]);torso([H,C,S],[12,13,12.5]);
  var x=Hd[0],y=Hd[1];head.setAttribute("cx",x);head.setAttribute("cy",y);
  capS.setAttribute("d","M"+(x+12.5)+" "+(y-5.5)+" A14.6 13.2 0 1 0 "+(x-8)+" "+(y+11)+" Q"+(x-1)+" "+(y+2)+" "+(x+3)+" "+(y-3)+" Q"+(x+8)+" "+(y-6.5)+" "+(x+12.5)+" "+(y-5.5)+" Z");
  strap.setAttribute("d","M"+(x+9)+" "+(y-2)+" Q"+(x-2)+" "+(y-4)+" "+(x-13)+" "+(y+3));lensS.setAttribute("cx",x+10.5);lensS.setAttribute("cy",y-.5);glint.setAttribute("cx",x+11.5);glint.setAttribute("cy",y-1.5);var hr="rotate(68 "+x+" "+y+")";[head,capS,strap,lensS,glint].forEach(function(e){e.setAttribute("transform",hr)});
  nLeg(ln,[11,8.5,5.5,4.5]);foot(nFoot,ln);jam([at(H,C,.25),H,at(H,ln[1],.45)],[12.5,13,11]);nArm(arm(S,p),[7.5,6,5,5.5]);
  var w=wv(ps*1.3);wave.setAttribute("d",w);water.setAttribute("d",w+" L292 300 L10 300 Z");
  drops.forEach(function(e,i){var u=(ps*.45+i/drops.length)%1,src=i%2?[258,SURF]:[56,SURF+4];e.setAttribute("cx",(src[0]-u*(36+i*6)).toFixed(1));e.setAttribute("cy",(src[1]-u*20+u*u*26).toFixed(1));e.setAttribute("opacity",(1-u).toFixed(2))})}});
})();
/* ---------- timeline: everything in slow motion ---------- */
var SCENE=(window.__SCENE||4.6),SLOW=.14;
function ease(x){return x<0?0:x>1?1:x*x*(3-2*x)}
function rate(t){return 1}
var state=scenes.map(function(){return{p:0,ps:0}}),last=null,reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,clock=0;
function frame(now){var dt=last==null?0:Math.min((now-last)/1000,.05);last=now;clock+=dt;var T=window.__T!=null?window.__T:clock;
 var idx=Math.floor(T/SCENE)%scenes.length,t=T%SCENE;
 scenes.forEach(function(s,i){var on=i===idx;var st=state[i];
  if(window.__T!=null){st.p=0;st.ps=0;var n=Math.round(t/.01);for(var j=0;j<n;j++){var r=rate(j*.01);st.p+=s.rate*r*.01*(window.__SPEED||1.7);st.ps+=r*.01*(window.__SPEED||1.7)}}
  else if(on){var r=rate(t)*(window.__SPEED||1.7);st.p+=s.rate*r*dt;st.ps+=r*dt}
  if(on&&t<.05&&window.__T==null){st.p=0;st.ps=0}
  var op=on?Math.min(1,t/.25,(SCENE-t)/.3):0;s.g.setAttribute("opacity",op.toFixed(2));
  if(!on)return;
  var z=1+.06*ease(t/SCENE);s.zoom.setAttribute("transform","translate(150 200) scale("+z.toFixed(4)+") translate(-150 -200)");
  s.draw(st.p,st.ps,t);
  s.lines.forEach(function(l){l.el.setAttribute("stroke-dashoffset",(-(T*l.v)%l.len).toFixed(1))})});
 if(!reduce&&window.__T==null)requestAnimationFrame(frame)}
if(reduce){window.__T=1.5;frame(0);window.__T=null}else requestAnimationFrame(frame);
window.__speedAthlete=frame;
})();
