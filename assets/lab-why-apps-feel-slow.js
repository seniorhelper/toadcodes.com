/* Pond Lab: tap a pretend shop, feel the wait. Local only: no network calls, nothing is bought. */
(function(){
"use strict";
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,NS="http://www.w3.org/2000/svg";
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function sv(t,a,p,x){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e;}
function css(s){var e=el("style");e.textContent=s;document.head.appendChild(e);}
function ms(n){return n<1000?Math.round(n)+" ms":(n/1000).toFixed(2)+" s";}
var a=document.querySelector("#lab-why-apps-feel-slow .ws-box"),b=document.querySelector("#lab-same-three-seconds .ws-race");
if(a)shop(a);if(b)race(b);

function shop(box){
css(".ws-box{background:#fffaf0}.ws-top{display:grid;grid-template-columns:262px 1fr;gap:20px;padding:18px;align-items:center;background:radial-gradient(circle at 78% 20%,#ffe9b8,transparent 60%),#fff6e0}.ws-top>*{min-width:0}.ws-box button{font:700 .92rem/1.25 var(--ui);min-height:46px;border:2px solid #d9cfb8;border-radius:10px;background:#fff;color:var(--ink);padding:8px 11px;cursor:pointer}.ws-box button:hover:not(:disabled){border-color:var(--ink)}.ws-ph{position:relative;height:440px;border:9px solid var(--ink);border-radius:30px;background:#fff;overflow:hidden;box-shadow:0 20px 30px -16px rgba(80,50,0,.45);touch-action:manipulation}.ws-ph header{display:flex;justify-content:space-between;align-items:center;height:44px;padding:0 14px;font-weight:800;font-size:.9rem;border-bottom:1px solid #eee}.ws-cart{font:800 .82rem var(--mono);background:var(--ink);color:#fff;border-radius:7px;padding:3px 9px}.ws-art{height:176px;display:block;width:100%;overflow:visible}.ws-in{padding:10px 14px}.ws-in b{display:block;line-height:1.3}.ws-in span{font-size:.88rem;color:var(--muted)}.ws-box .ws-buy{position:absolute;left:12px;right:12px;bottom:12px;min-height:50px;background:#c2410c;border-color:#c2410c;color:#fff;font-size:1rem}.ws-box .ws-buy.on{background:#7c2d12;transform:scale(.97)}.ws-tray{position:absolute;left:12px;right:12px;bottom:70px;height:46px;border-radius:9px;border:1px solid #eadfc9;background:#fffaf0;display:flex;align-items:center;gap:9px;padding:0 10px;font-size:.84rem;font-weight:600}.ws-tray[hidden],.ws-rc[hidden]{display:none}.ws-sk{background:linear-gradient(90deg,#e9e2d2 30%,#f8f3e8 50%,#e9e2d2 70%) 0/220% 100%;animation:wssk 1.2s linear infinite;border-radius:6px;height:14px;display:block}@keyframes wssk{to{background-position:-220% 0}}.ws-rc{position:absolute;inset:44px 0 70px;background:#fff;padding:0 16px;text-align:center;display:flex;flex-direction:column;justify-content:center;align-items:center}.ws-rc .ws-sk{margin:0 auto 14px}.ws-rc b{display:block;font-size:1.1rem;margin:12px 0 4px}.ws-dial{display:block;width:100%;height:auto}.ws-read{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:6px}.ws-read div{background:#fff;border:1px solid #eadfc9;border-top:5px solid var(--c);border-radius:9px;padding:8px 10px}.ws-read small{display:block;font-weight:600;color:#5b4a2c;font-size:.8rem;line-height:1.3}.ws-read b{font:800 1.06rem var(--mono)}.ws-bar{padding:14px 18px 6px;border-top:1px solid #eadfc9;background:#fff}.ws-bar svg{display:block;width:100%;height:auto}.ws-say{margin:0;padding:4px 18px 14px;min-height:76px;font-weight:600;line-height:1.5;background:#fff}.ws-ctl{display:grid;grid-template-columns:1fr 1fr;gap:18px;padding:16px 18px;border-top:1px solid #eadfc9}.ws-ctl>*{min-width:0}.ws-h{font:700 .76rem var(--mono);text-transform:uppercase;letter-spacing:.05em;color:#6b5a3a;margin:0 0 8px}.ws-ctl label{display:block;font-weight:700;font-size:.92rem}.ws-ctl label output{float:right;font:700 .88rem var(--mono)}.ws-ctl input{width:100%;height:44px;margin:0;accent-color:#c2410c;display:block;cursor:pointer}.ws-sw{display:grid;gap:8px}.ws-sw button{text-align:left;display:grid;grid-template-columns:22px 1fr;gap:10px;align-items:center}.ws-sw i{width:20px;height:20px;border:2px solid #8a7a5c;border-radius:5px;background:#fff}.ws-sw [aria-checked=true]{border-color:#c2410c;background:#fff4ec}.ws-sw [aria-checked=true] i{background:#c2410c;border-color:#c2410c;box-shadow:inset 0 0 0 3px #fff}.ws-sw small{display:block;font-weight:500;color:#5b4a2c;font-size:.82rem}.ws-pre{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:12px 18px;background:#ffefcb}.ws-pre [aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}@media(max-width:700px){.ws-top{grid-template-columns:1fr;gap:12px;padding:12px}.ws-dw{order:-1}.ws-dial{max-width:262px;margin:0 auto}.ws-ph{height:384px;width:262px;margin:0 auto}.ws-art{height:130px}.ws-ctl{grid-template-columns:1fr;padding:14px 12px}.ws-pre{padding:12px}.ws-pre button{padding:6px}.ws-bar,.ws-say{padding-left:12px;padding-right:12px}.ws-say{min-height:120px}}");
box.textContent="";
var V={net:600,srv:1400,js:450,ans:false,skl:false,opt:false,bad:false},mode="shop",busy=false,run=null,raf=0,inp=0,src="";
var pre=el("div","ws-pre");box.appendChild(pre);
var top=el("div","ws-top"),ph=el("div","ws-ph"),dw=el("div","ws-dw");box.appendChild(top);top.appendChild(ph);top.appendChild(dw);
/* the phone: real buttons, really blocked */
var hd=el("header"),cart=el("span","ws-cart","Cart 0");hd.appendChild(el("span","","Lily Pad Supply"));hd.appendChild(cart);ph.appendChild(hd);
var art=sv("svg",{viewBox:"0 0 244 176","class":"ws-art",preserveAspectRatio:"xMidYMid meet","aria-hidden":"true"},ph);
art.innerHTML='<defs><linearGradient id="wsa" x2="0" y2="1"><stop stop-color="#ffb347"/><stop offset="1" stop-color="#e2552b"/></linearGradient><radialGradient id="wsb"><stop stop-color="#fffbd0"/><stop offset=".35" stop-color="#ffe66b" stop-opacity=".85"/><stop offset="1" stop-color="#ffd23b" stop-opacity="0"/></radialGradient></defs><path fill="url(#wsa)" d="M-90 0h424v177H-90z"/><circle cx="122" cy="96" r="78" fill="#ffd98a" opacity=".5"/><path d="M-90 146q90-18 212-4t212 0v35H-90z" fill="#7c2d12"/><ellipse cx="122" cy="152" rx="80" ry="13" fill="#3f7d3a"/><ellipse cx="122" cy="149" rx="80" ry="12" fill="#5fae4b"/><path d="M122 149l74-9 4 8z" fill="#7c2d12"/><rect x="85" y="54" width="74" height="92" rx="17" fill="#fff" opacity=".34"/><circle cx="122" cy="100" r="45" fill="url(#wsb)"/><g fill="#fffbd0"><circle cx="107" cy="88" r="4"/><circle cx="136" cy="76" r="3"/><circle cx="131" cy="112" r="5"/><circle cx="109" cy="122" r="3"/></g><rect x="85" y="54" width="74" height="92" rx="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M94 70v50" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><rect x="82" y="38" width="80" height="19" rx="6" fill="#0f1f17"/><path d="M96 38c0-26 52-26 52 0" fill="none" stroke="#0f1f17" stroke-width="4"/>';
var inn=el("div","ws-in");inn.appendChild(el("b","","Jar of Pond Light"));inn.appendChild(el("span","","$12, pretend money"));ph.appendChild(inn);
var tray=el("div","ws-tray"),rc=el("div","ws-rc"),buy=el("button","ws-buy","Add to cart");buy.type="button";tray.hidden=rc.hidden=true;ph.appendChild(tray);ph.appendChild(rc);ph.appendChild(buy);
function bars(p,w){p.textContent="";w.forEach(function(x){var s=el("i","ws-sk");s.style.width=x;p.appendChild(s);});p.hidden=false;}
/* the stopwatch: log scale, because feelings are */
var sg=sv("svg",{viewBox:"0 0 400 408","class":"ws-dial",role:"img","aria-label":"Stopwatch dial from 10 milliseconds to 10 seconds, split into three zones: instant up to a tenth of a second, flow holds up to one second, attention drifts beyond that."},dw);
var C=[200,222],R=150;
function ang(t){return -135+Math.max(0,Math.min(1,Math.log10(Math.max(t,10)/10)/3))*270;}
function pol(t,r){var a=(ang(t)-90)*Math.PI/180;return[+(C[0]+r*Math.cos(a)).toFixed(2),+(C[1]+r*Math.sin(a)).toFixed(2)];}
function arc(t0,t1,r){var p=pol(t0,r),q=pol(t1,r);return"M"+p+"A"+r+" "+r+" 0 "+(ang(t1)-ang(t0)>180?1:0)+" 1 "+q;}
sv("path",{d:"M182 24h36v30h-36zM170 6h60v22h-60z",fill:"#0f1f17","stroke-linejoin":"round",stroke:"#0f1f17","stroke-width":6},sg);
[[-38],[38]].forEach(function(q){sv("rect",{x:-13,y:-198,width:26,height:30,rx:6,fill:"#c2410c",stroke:"#0f1f17","stroke-width":5,transform:"translate(200 222) rotate("+q[0]+")"},sg);});
sv("circle",{cx:200,cy:230,r:176,fill:"#0f1f17",opacity:.16},sg);sv("circle",{cx:200,cy:222,r:176,fill:"#0f1f17"},sg);sv("circle",{cx:200,cy:222,r:165,fill:"#fff"},sg);
[[10,100,"#65a30d","instant"],[100,1000,"#f59e0b","flow holds"],[1000,1e4,"#db2777","attention drifts"]].forEach(function(z,i){sv("path",{d:arc(z[0]*1.04,z[1]*.96,R-12),fill:"none",stroke:z[2],"stroke-width":26},sg);sv("path",{id:"wsz"+i,d:arc(z[0]*1.05,z[1],R-44),fill:"none"},sg);var t=sv("text",{"font-size":15,"font-weight":800,fill:"#33291a","text-anchor":"middle"},sg);sv("textPath",{href:"#wsz"+i,startOffset:"50%"},t,z[3]);});
for(var d=0;d<3;d++)for(var k=1;k<10;k++){var t=Math.pow(10,d+1)*k,p1=pol(t,R+7),p2=pol(t,R+(k===1?-28:-2));sv("path",{d:"M"+p1+"L"+p2,stroke:"#0f1f17","stroke-width":k===1?4:1.4},sg);}
[[100,"0.1 s",-62],[1000,"1 s",-58]].forEach(function(q){var p=pol(q[0],R+q[2]);sv("text",{x:p[0],y:p[1]+5,"text-anchor":"middle","font-size":15,"font-weight":800,fill:"#0f1f17"},sg,q[1]);});
var trail=sv("path",{fill:"none",stroke:"#0f1f17","stroke-width":7,"stroke-linecap":"round"},sg),flags=sv("g",{},sg);
sv("rect",{x:128,y:300,width:144,height:42,rx:8,fill:"#0f1f17"},sg);
var dig=sv("text",{x:200,y:328,"text-anchor":"middle","font-size":20,"font-weight":800,fill:"#ffe66b","font-family":"JetBrains Mono,monospace"},sg,"tap shop"),hand=sv("g",{},sg);
sv("path",{d:"M194 240L200 84L206 240Z",fill:"#c2410c",stroke:"#fff","stroke-width":2},hand);sv("circle",{cx:200,cy:222,r:15,fill:"#0f1f17"},hand);sv("circle",{cx:200,cy:222,r:6,fill:"#ffd23b"},hand);
function turn(t){hand.setAttribute("transform","rotate("+ang(t)+" 200 222)");}turn(10);
var rd=el("div","ws-read"),out=[];dw.appendChild(rd);
[["Screen answered","#65a30d"],["Looked done","#d97706"],["Really done","#db2777"]].forEach(function(z){var q=el("div"),v=el("b","","-");q.style.setProperty("--c",z[1]);q.appendChild(el("small","",z[0]));q.appendChild(v);rd.appendChild(q);out.push(v);});
/* the ribbon and the INP meter */
var bw=el("div","ws-bar");box.appendChild(bw);var narrow=box.clientWidth<560,BW=narrow?340:740;
var bs=sv("svg",{viewBox:"0 0 "+BW+" 132",role:"img","aria-label":"Where the time went, plus a responsiveness meter. Both are read out in the text below."},bw);
var say=el("p","ws-say","Tap Add to cart on the phone. Notice how it feels before you read the numbers.");say.setAttribute("aria-live","polite");box.appendChild(say);
function ribbon(){bs.textContent="";var s=run?run.seg:[],tot=run?Math.max(run.end||0,1):1,x=0;
 sv("text",{x:0,y:13,"font-size":13,"font-weight":800,fill:"#33291a"},bs,"Where the time went");sv("rect",{x:0,y:22,width:BW,height:32,rx:7,fill:"#f3ecdd"},bs);
 s.forEach(function(q){var w=q[1]/tot*BW;sv("rect",{x:x+.5,y:22,width:Math.max(0,w-1),height:32,rx:4,fill:q[2]},bs);if(w>q[0].length*7.6+8)sv("text",{x:x+w/2,y:43,"text-anchor":"middle","font-size":13,"font-weight":700,fill:"#fff"},bs,q[0]);x+=w;});
 var y=100,m=700,X=function(v){return Math.min(1,v/m)*BW;};sv("text",{x:0,y:y-14,"font-size":13,"font-weight":800,fill:"#33291a"},bs,"Tap to next picture"+(inp?": "+ms(inp)+(inp<=200?", good":inp<=500?", needs work":", poor"):""));
 [[0,200,"#65a30d"],[200,500,"#f59e0b"],[500,700,"#db2777"]].forEach(function(z){sv("rect",{x:X(z[0])+1,y:y,width:X(z[1])-X(z[0])-2,height:12,rx:3,fill:z[2]},bs);});
 [[200,"200"],[500,"500 ms"]].forEach(function(z){sv("text",{x:X(z[0]),y:y+28,"text-anchor":"middle","font-size":12.5,"font-weight":600,fill:"#5b4a2c"},bs,z[1]);});
 if(inp)sv("path",{d:"M"+Math.max(8,Math.min(BW-8,X(inp)))+" "+(y+7)+"l-8 -15h16z",fill:"#0f1f17",stroke:"#fff","stroke-width":2},bs);}
/* controls */
var ctl=el("div","ws-ctl"),c1=el("div"),c2=el("div"),sl={},sws={};ctl.appendChild(c1);ctl.appendChild(c2);box.appendChild(ctl);
c1.appendChild(el("p","ws-h","What is slow"));
[["net","Network round trip",0,2000,50],["srv","Server thinking",0,3000,50],["js","Page frozen by code",0,800,10]].forEach(function(z){var l=el("label"),o=el("output"),r=el("input");l.appendChild(el("span","",z[1]));l.appendChild(o);r.type="range";r.min=z[2];r.max=z[3];r.step=z[4];r.oninput=function(){V[z[0]]=+r.value;show();mark(-1);};l.appendChild(r);c1.appendChild(l);sl[z[0]]=[r,o];});
c2.appendChild(el("p","ws-h","What you do about it"));var sw=el("div","ws-sw");c2.appendChild(sw);
[["ans","Answer the tap first","Show the press, then do the heavy work"],["skl","Skeleton screen","Draw the shape of what is coming"],["opt","Optimistic cart","Assume yes, fix it if the server says no"],["bad","Make the server say no","See what optimism costs"]].forEach(function(z){var q=el("button"),t=el("span","",z[1]);q.type="button";q.setAttribute("role","switch");q.appendChild(el("i"));t.appendChild(el("small","",z[2]));q.appendChild(t);q.onclick=function(){V[z[0]]=!V[z[0]];show();mark(-1);};sw.appendChild(q);sws[z[0]]=q;});
var PR=[["Slow app",{net:600,srv:1400,js:450,ans:false,skl:false,opt:false}],["Same servers, better manners",{net:600,srv:1400,js:450,ans:true,skl:true,opt:true}],["Truly fast",{net:80,srv:60,js:10,ans:true,skl:false,opt:false}]];
PR.forEach(function(q,i){var u=el("button","",q[0]);u.type="button";u.onclick=function(){for(var k in q[1])V[k]=q[1][k];show();mark(i);reset();say.textContent="Set to: "+q[0]+". Now tap the shop.";};pre.appendChild(u);});
function mark(i){[].forEach.call(pre.children,function(u,j){u.setAttribute("aria-pressed",i===j);});}
function show(){for(var k in sl){sl[k][0].value=V[k];sl[k][1].textContent=V[k]+" ms";}for(k in sws)sws[k].setAttribute("aria-checked",V[k]);}
/* the run */
function paint(f){requestAnimationFrame(function(){setTimeout(f,0);});}
function block(n){var e=performance.now()+n;while(performance.now()<e);}
function flag(i,t){run.f[i]=t;out[i].textContent=ms(t);var p=pol(t,R-12);sv("circle",{cx:p[0],cy:p[1],r:12-2*i,fill:["#65a30d","#d97706","#db2777"][i],stroke:"#fff","stroke-width":3},flags);}
function clock(){raf=0;if(!run)return;var t=run.end||performance.now()-run.t0;turn(t);trail.setAttribute("d",arc(10,Math.min(1e4,Math.max(11,t)),R+4));dig.textContent=ms(t);if(!run.end)raf=requestAnimationFrame(clock);}
var evt=false;
try{if(PerformanceObserver.supportedEntryTypes.indexOf("event")>=0){evt=true;new PerformanceObserver(function(l){l.getEntries().forEach(function(e){if(run&&e.interactionId&&e.target===buy&&e.startTime>run.t0-900&&e.startTime<=run.t0+20){if(e.duration>=(src==="ev"?inp:0)){inp=e.duration;src="ev";ribbon();}}});}).observe({type:"event",durationThreshold:16});}}catch(e){evt=false;}
buy.onclick=function(e){if(busy)return;if(mode==="done"){reset();return;}
 busy=true;var pay=mode==="cart",opt=V.opt&&!pay,o={net:V.net,srv:V.srv,js:V.js,ans:V.ans,skl:V.skl,bad:V.bad},t0=e.timeStamp||performance.now();
 run={t0:t0,f:[],seg:[],end:0};inp=0;src="";flags.textContent="";out.forEach(function(q){q.textContent="...";});say.textContent=pay?"Paying. (Pretend.)":"Adding.";
 function hit(){return performance.now()-t0;}
 function first(){if(run.f[0]==null)flag(0,hit());}
 function early(){ // what the screen may show before the server replies
  buy.classList.add("on");buy.textContent=pay?"Paying...":"Adding...";
  if(opt){cart.textContent="Cart 1";tray.textContent="In your cart. Saving...";tray.hidden=false;}
  else if(o.skl)pay?bars(rc,["64px","70%","50%","80%"]):bars(tray,["26px","60%"]);}
 function after(){paint(function(){first();if(opt&&run.f[1]==null)flag(1,hit());clock();});
  setTimeout(finish,o.net+o.srv);}
 var j0;
 if(o.ans){early();paint(function(){first();if(opt)flag(1,hit());var g0=hit();run.seg.push(["paint",g0,"#65a30d"]);j0=performance.now();block(o.js);run.seg.push(["frozen",performance.now()-j0,"#7c2d12"]);after();});}
 else{j0=performance.now();block(o.js);if(opt||o.skl)early();run.seg.push(["frozen",performance.now()-j0,"#7c2d12"]);if(opt||o.skl)after();else{clock();setTimeout(finish,o.net+o.srv);}}
 function finish(){buy.classList.remove("on");
  if(o.bad){rc.hidden=true;tray.hidden=false;tray.textContent=opt?"Sorry, sold out. We took it back out.":pay?"Card declined. Not charged.":"Sorry, sold out.";cart.textContent=pay?"Cart 1":"Cart 0";buy.textContent=pay?"Try again":"Add to cart";}
  else if(pay){rc.textContent="";var k=sv("svg",{viewBox:"0 0 60 60",width:64,height:64,"aria-hidden":"true"},rc);sv("circle",{cx:30,cy:30,r:28,fill:"#65a30d"},k);sv("path",{d:"M17 31l9 9 18-20",fill:"none",stroke:"#fff","stroke-width":6,"stroke-linecap":"round","stroke-linejoin":"round"},k);rc.appendChild(el("b","","Order placed"));rc.appendChild(el("span","note","Pretend order. Nothing was sent."));rc.hidden=false;tray.hidden=true;mode="done";buy.textContent="Start again";}
  else{cart.textContent="Cart 1";tray.textContent="1 jar in your cart";tray.hidden=false;mode="cart";buy.textContent="Pay $12";}
  paint(function(){var t=hit(),r=run;first();if(r.f[1]==null)flag(1,t);flag(2,t);var u=r.seg.reduce(function(a,q){return a+q[1];},0),w=Math.max(0,t-u),n=o.net/2,z=o.net+o.srv||1;[["there",n,"#0369a1"],["server",o.srv,"#6d28d9"],["back",n,"#0369a1"]].forEach(function(q){if(q[1])r.seg.push([q[0],w*q[1]/z,q[2]]);});r.end=t;clock();if(src!=="ev"){inp=r.f[0];src="est";}ribbon();busy=false;
   setTimeout(function(){if(run===r)report(r,o,opt,pay);},120);});}
};
function report(r,o,opt,pay){var g=r.f[1],h=r.f[2],s;
 if(o.bad&&opt)s="The cart said yes at "+ms(g)+", then took it back at "+ms(h)+". Fine for a $12 jar. Not fine for a payment.";
 else if(h<400)s="Done in "+ms(h)+". No tricks needed. This is the one to aim for.";
 else if(opt)s="Felt: "+ms(g)+". Real: "+ms(h)+". The server was not faster. You stopped waiting for it.";
 else if(r.f[0]<h*.6)s="The screen answered in "+ms(r.f[0])+", and the work took "+ms(h)+"."+(pay&&V.opt?" No optimism here: the shop waits for a real yes before it says paid.":" Same wait, but you knew it was on it.");
 else s="Nothing moved for "+ms(h)+". Did you want to tap again? Everyone does.";
 say.textContent=s+(src==="ev"?" The meter is your browser's own event timing.":" The meter is an estimate from the next drawn frame"+(evt?" (too quick for event timing to log).":"; this browser does not share event timing."));}
function reset(){if(busy)return;mode="shop";run=null;inp=0;tray.hidden=rc.hidden=true;cart.textContent="Cart 0";buy.textContent="Add to cart";flags.textContent="";trail.removeAttribute("d");turn(10);dig.textContent="tap shop";out.forEach(function(q){q.textContent="-";});ribbon();}
show();mark(0);ribbon();
}

/* second graphic: same three seconds, two loading orders */
function race(box){
css(".ws-race{background:#f4f8ff}.ws-race svg{display:block;width:100%;max-width:560px;margin:0 auto;height:auto;padding:8px 0}.ws-rb{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:center;padding:10px 16px;border-top:1px solid var(--line);background:#fff}.ws-rb button{font:700 .94rem var(--ui);min-height:46px;border:2px solid var(--ink);border-radius:10px;background:var(--ink);color:#fff;padding:8px 16px;cursor:pointer}.ws-rb label{font-weight:700;font-size:.9rem}.ws-rb input{width:100%;height:44px;margin:0;accent-color:#1d4ed8;display:block}");
box.textContent="";var s=sv("svg",{viewBox:"0 0 520 372",role:"img","aria-label":"Two phones load the same page over three seconds. The left one stays blank and then shows everything at three seconds. The right one shows its header at 0.3 seconds, text at 0.7, the main picture at 1.2 and the rest by 3."},box);
var G=[],D=[[3000,3000,3000,3000,3000],[300,700,1200,2000,3000]];
D.forEach(function(d,i){var x=i?296:44,g=sv("g",{transform:"translate("+x+" 40)"},s);sv("text",{x:90,y:-14,"text-anchor":"middle","font-size":16,"font-weight":800,fill:"#0f1f17"},g,i?"In a sensible order":"All at once");sv("rect",{x:0,y:0,width:180,height:272,rx:20,fill:"#fff",stroke:"#0f1f17","stroke-width":7},g);
 var p=[sv("g",{},g),sv("g",{},g),sv("g",{},g),sv("g",{},g),sv("g",{},g)];
 sv("path",{d:"M4 20A16 16 0 0 1 20 4H160A16 16 0 0 1 176 20V36H4Z",fill:"#1d4ed8"},p[0]);sv("circle",{cx:22,cy:20,r:7,fill:"#ffd23b"},p[0]);sv("rect",{x:36,y:16,width:62,height:8,rx:4,fill:"#fff"},p[0]);
 [[14,150,116,10],[14,166,150,6],[14,178,134,6]].forEach(function(r){sv("rect",{x:r[0],y:r[1],width:r[2],height:r[3],rx:3,fill:"#24405f"},p[1]);});
 sv("rect",{x:14,y:48,width:152,height:92,rx:8,fill:"#8fd3f4"},p[2]);sv("circle",{cx:128,cy:74,r:14,fill:"#fff3b0"},p[2]);sv("path",{d:"M14 116q38-34 76-8t76-12v36a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z",fill:"#1f8a5b"},p[2]);sv("path",{d:"M14 126q50-16 152 0v6a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z",fill:"#0b5fa5"},p[2]);sv("ellipse",{cx:62,cy:130,rx:20,ry:5,fill:"#b8ff3b"},p[2]);
 [14,68,122].forEach(function(q){sv("rect",{x:q,y:194,width:44,height:30,rx:6,fill:"#c7dcf5"},p[3]);});
 sv("rect",{x:14,y:234,width:152,height:26,rx:8,fill:"#c2410c"},p[4]);sv("text",{x:90,y:252,"text-anchor":"middle","font-size":13,"font-weight":800,fill:"#fff"},p[4],"Book a tour");
 var l=sv("text",{x:90,y:300,"text-anchor":"middle","font-size":15,"font-weight":800,fill:"#0f1f17"},g),n=sv("text",{x:90,y:319,"text-anchor":"middle","font-size":13.5,"font-weight":600,fill:"#3c4d66"},g);G.push([p,l,n]);});
var bar=el("div","ws-rb"),go=el("button","","Play 3 seconds"),lb=el("label","","Or drag through time"),r=el("input"),raf=0;go.type="button";r.type="range";r.min=0;r.max=3000;r.step=50;r.value=1300;lb.appendChild(r);bar.appendChild(go);bar.appendChild(lb);box.appendChild(bar);
function at(t){D.forEach(function(d,i){var c=0;G[i][0].forEach(function(p,j){var o=Math.max(0,Math.min(1,(t-d[j]+1)/140));if(d[j]>=3000&&t>=3000||RM&&t>=d[j])o=1;p.style.opacity=o;p.style.transform="translateY("+(1-o)*8+"px)";if(t>=d[j])c++;});G[i][1].textContent=c===5?"Done at 3.0 s":c?"Useful already":"Blank";G[i][2].textContent=t>=d[2]?"Main picture at "+(d[2]/1000).toFixed(1)+" s":"Main picture: waiting";});r.setAttribute("aria-valuetext",(t/1000).toFixed(1)+" seconds");}
r.oninput=function(){cancelAnimationFrame(raf);at(+r.value);};
go.onclick=function(){cancelAnimationFrame(raf);var s0=performance.now();(function f(){var t=Math.min(3000,performance.now()-s0);r.value=t;at(t);if(t<3000)raf=requestAnimationFrame(f);})();};
at(1300);
}
})();
