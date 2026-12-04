/* Toad Codes — site script v1.1 (no trackers, no third-party calls; forms post to our own lead server on submit) */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- navigation ---------- */
var burger=$(".burger"), mx=$(".mnav-x");
function closeNav(){document.body.classList.remove("nav-open"); if(burger) burger.setAttribute("aria-expanded","false");}
if(burger){burger.addEventListener("click",function(){document.body.classList.add("nav-open");burger.setAttribute("aria-expanded","true");var x=$(".mnav-x");if(x)x.focus();});}
if(mx){mx.addEventListener("click",closeNav);}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeNav();$$(".dd.open").forEach(function(d){d.classList.remove("open");d.querySelector("button").setAttribute("aria-expanded","false");});}});
$$(".mnav a").forEach(function(a){a.addEventListener("click",closeNav);});
$$(".macc").forEach(function(b){b.addEventListener("click",function(){
  var g=document.getElementById(b.getAttribute("aria-controls")), open=b.getAttribute("aria-expanded")==="true";
  $$(".macc").forEach(function(o){o.setAttribute("aria-expanded","false");var og=document.getElementById(o.getAttribute("aria-controls"));if(og)og.classList.remove("open");});
  if(!open){b.setAttribute("aria-expanded","true");g.classList.add("open");}
});});
$$(".dd>button").forEach(function(b){b.addEventListener("click",function(e){
  e.stopPropagation(); var d=b.parentNode, was=d.classList.contains("open");
  $$(".dd.open").forEach(function(o){o.classList.remove("open");o.querySelector("button").setAttribute("aria-expanded","false");});
  if(!was){d.classList.add("open");b.setAttribute("aria-expanded","true");}
});});
document.addEventListener("click",function(e){if(!e.target.closest(".dd")){$$(".dd.open").forEach(function(o){o.classList.remove("open");o.querySelector("button").setAttribute("aria-expanded","false");});}});

/* ---------- tiny syntax highlighter ---------- */
var KW=/^(const|let|var|function|return|if|else|for|while|await|async|import|from|export|default|class|new|try|catch|throw|def|self|None|True|False|and|or|not|in|is|with|as|elif|lambda|yield|interface|type|extends|implements|public|private|static|void|fun|val|struct|SELECT|FROM|WHERE|JOIN|ON|CREATE|TABLE|PRIMARY|KEY|REFERENCES|NOT|NULL|DEFAULT|INSERT|INTO|VALUES|GROUP|BY|ORDER|LIMIT|AND|OR|INDEX|UNIQUE|true|false|null|undefined|this|of|switch|case|break|continue)$/;
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function hl(src){
  var re=/(\/\/[^\n]*|#[^\n]*|--[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g, out="", last=0, m;
  while((m=re.exec(src))){
    out+=esc(src.slice(last,m.index));
    if(m[1]) out+='<span class="tk-c">'+esc(m[1])+'</span>';
    else if(m[2]) out+='<span class="tk-s">'+esc(m[2])+'</span>';
    else if(m[3]) out+='<span class="tk-n">'+m[3]+'</span>';
    else if(m[4]) out+= KW.test(m[4])?'<span class="tk-k">'+m[4]+'</span>':'<span class="tk-f">'+m[4]+'</span>';
    else out+= KW.test(m[5])?'<span class="tk-k">'+m[5]+'</span>':esc(m[5]);
    last=re.lastIndex;
  }
  return out+esc(src.slice(last));
}
$$("pre code").forEach(function(c){c.innerHTML=hl(c.textContent);});

/* ---------- tabs ---------- */
$$("[data-tabs]").forEach(function(box){
  var btns=$$(".tabs button",box), panes=$$("[data-pane]",box);
  btns.forEach(function(b,i){b.addEventListener("click",function(){
    btns.forEach(function(x){x.setAttribute("aria-selected","false");}); b.setAttribute("aria-selected","true");
    panes.forEach(function(p,j){p.hidden=(j!==i);});
  });});
});

/* ---------- home terminal ---------- */
var term=$("#term");
if(term){
  var out=$("#term-out"), inp=$("#term-input"), busy=false;
  var KB=[
    {k:/\bai\b|agent|gpt|llm|chatbot|\bbot\b|assistant/i, t:"AI agent", stack:"Python or TypeScript agent loop · tool calling · your data via retrieval · guardrails + human approval steps", first:"One agent, one job, measured weekly — then add tools", page:"/ai-agent-development/"},
    {k:/crm|pipeline|leads?|sales/i, t:"Custom CRM", stack:"Web app (TypeScript) · Postgres · role permissions · lead-speed alerts · dashboards", first:"Lead intake + follow-up timer before anything fancy", page:"/custom-crm-dashboards/"},
    {k:/dashboard|report|kpi|metrics|analytics/i, t:"Dashboard", stack:"API connectors · scheduled sync · charts · role-based views", first:"Five numbers you check daily, on one screen", page:"/custom-crm-dashboards/"},
    {k:/ios|android|mobile|phone|app store/i, t:"Mobile app", stack:"React Native or Flutter · one codebase for iOS + Android · push notifications · store submission", first:"The one screen people will open daily", page:"/mobile-app-development/"},
    {k:/saas|subscription|mvp|startup|platform/i, t:"SaaS / MVP", stack:"Auth · billing · multi-tenant data · admin panel · usage limits", first:"The single paid workflow — billing on day one", page:"/saas-mvp-development/"},
    {k:/shop|store|ecommerce|e-commerce|cart|product/i, t:"Online store", stack:"Shopify or custom checkout · product data · inventory sync · fast product pages", first:"Checkout that works on a phone in under a minute", page:"/ecommerce-development/"},
    {k:/api|integrat|sync|connect|webhook|zapier/i, t:"Integration", stack:"REST/GraphQL clients · webhooks · queue + retries · logging", first:"Map the data that has to move, and what happens when it fails", page:"/api-integration/"},
    {k:/game|vr|3d|unity|quest|metaverse/i, t:"Game / VR / 3D", stack:"WebGL or Unity · Meta Quest builds · original art and audio", first:"A playable vertical slice in the browser", page:"/game-vr-development/"},
    {k:/automat|workflow|manual|spreadsheet|excel|repetitive/i, t:"Automation", stack:"Scheduled jobs · AI document reading · approvals · alerts", first:"Kill the most repetitive weekly task first", page:"/ai-automation/"},
    {k:/website|site|landing|web page|redesign/i, t:"Custom website", stack:"Hand-coded HTML/CSS/JS · schema markup · sub-second loads · conversion paths", first:"A hero that sells in three seconds", page:"/custom-website-development/"},
    {k:/web app|portal|booking|internal tool|tool/i, t:"Web app", stack:"TypeScript front end · API · Postgres · auth · audit log", first:"The core workflow, end to end, for one user type", page:"/web-app-development/"}
  ];
  function line(html,cls){var d=document.createElement("div");if(cls)d.className=cls;d.innerHTML=html;out.appendChild(d);out.scrollTop=out.scrollHeight;}
  function wait(ms){return new Promise(function(r){setTimeout(r,ms);});}
  async function run(q){
    if(busy) return; busy=true; q=q.trim().slice(0,160);
    if(!q){busy=false;return;}
    line('<span class="p">toad@codes:~$</span> build "'+esc(q)+'"');
    var hit=KB.filter(function(x){return x.k.test(q);});
    if(!hit.length) hit=[KB[KB.length-1]];
    hit=hit.slice(0,2);
    var steps=["reading your idea","checking what already exists","choosing the leanest stack","sketching the first release"];
    for(var i=0;i<steps.length;i++){await wait(320);line("› "+steps[i]+" …","d");}
    await wait(300);
    hit.forEach(function(h){
      line("▸ Build type: "+h.t,"h");
      line("  Stack: "+h.stack);
      line("  Ship first: "+h.first,"w");
      line('  Deep dive: <a href="'+h.page+'" style="color:#b8ff3b">'+h.page+'</a>');
    });
    line('✔ Blueprint ready. Want the full version with phases and timeline? <a href="/software-development-cost/" style="color:#b8ff3b">Open the Build Blueprint →</a>',"p");
    busy=false;
  }
  $("#term-form").addEventListener("submit",function(e){e.preventDefault();run(inp.value);inp.value="";});
  $$("#term-chips button").forEach(function(b){b.addEventListener("click",function(){run(b.getAttribute("data-q"));});});
}

/* ---------- build blueprint tool ---------- */
var bp=$("#bp");
if(bp){
  var TYPES={
    website:{n:"Custom website",base:3,wk:[3,6],stack:"Hand-coded HTML/CSS/JS, structured data, analytics, form routing",price:"From $99/mo on subscribe-to-own, or a one-time build"},
    webapp:{n:"Web application",base:6,wk:[8,16],stack:"TypeScript front end, API layer, Postgres, auth, audit logging",price:"Custom builds typically $30K–$100K+"},
    mobile:{n:"Mobile app (iOS + Android)",base:7,wk:[10,20],stack:"React Native or Flutter, push notifications, store submission",price:"Custom builds typically $30K–$100K+"},
    agent:{n:"AI agent",base:5,wk:[4,10],stack:"Agent loop with tool calling, retrieval on your documents, guardrails, human approval steps",price:"Sales-trained knowledge-base chatbots run about $10K; larger agents are scoped"},
    saas:{n:"SaaS / MVP",base:7,wk:[8,18],stack:"Auth, subscription billing, multi-tenant data model, admin panel",price:"Custom builds typically $30K–$100K+"},
    crm:{n:"CRM / dashboard",base:5,wk:[6,12],stack:"Web app, role permissions, pipeline views, scheduled data sync, charts",price:"Scoped after a free call"},
    integration:{n:"API integration / automation",base:3,wk:[2,6],stack:"API clients, webhooks, queue with retries, logging and alerts",price:"Often far less than a full build — scoped after a free call"},
    store:{n:"E-commerce store",base:4,wk:[4,10],stack:"Shopify or custom checkout, product data, inventory sync",price:"Scoped after a free call"},
    game:{n:"Game / VR / 3D",base:7,wk:[10,24],stack:"WebGL or Unity, Meta Quest build targets, original art and audio",price:"Scoped after a free call"}
  };
  var FEATS={
    auth:{n:"User accounts & logins",w:1.2,ph:"Accounts, roles and password resets"},
    pay:{n:"Payments or subscriptions",w:1.5,ph:"Checkout, billing and receipts"},
    ai:{n:"AI features (chat, summaries, agents)",w:1.6,ph:"AI layer with evaluation tests and guardrails"},
    admin:{n:"Admin panel",w:1.1,ph:"Admin panel for your team"},
    integ:{n:"Connect to other software",w:1.3,ph:"Integrations with your existing tools"},
    rt:{n:"Real-time (chat, live updates)",w:1.4,ph:"Real-time messaging layer"},
    maps:{n:"Maps or location",w:.9,ph:"Maps and location search"},
    files:{n:"File uploads / documents",w:.8,ph:"File storage and document handling"},
    reports:{n:"Reports & charts",w:1,ph:"Reporting and charts"},
    multi:{n:"Multiple languages",w:.8,ph:"Translation-ready content"}
  };
  function val(name){var c=$('input[name="'+name+'"]:checked',bp);return c?c.value:null;}
  function render(){
    var t=TYPES[val("type")||"webapp"], feats=$$('input[name="feat"]:checked',bp).map(function(i){return FEATS[i.value];});
    var scale=parseFloat(val("scale")||"1"), speed=val("speed")||"normal";
    var score=t.base+feats.reduce(function(s,f){return s+f.w;},0)*1.1; score*=scale;
    var pct=Math.max(8,Math.min(100,Math.round(score/18*100)));
    var size=score<5?"S":score<8.5?"M":score<12.5?"L":"XL";
    var lo=Math.round(t.wk[0]*(0.75+feats.length*0.08)*scale), hi=Math.round(t.wk[1]*(0.8+feats.length*0.1)*scale);
    if(speed==="fast"){lo=Math.max(2,Math.round(lo*.8));hi=Math.round(hi*.85);}
    if(hi<=lo) hi=lo+2;
    $("#bp-type").textContent=t.n; $("#bp-size").textContent=size+" ("+pct+"/100)";
    $("#bp-weeks").textContent=lo+"–"+hi+" weeks"; $("#bp-stack").textContent=t.stack; $("#bp-price").textContent=t.price;
    $("#bp-meter").style.width=pct+"%";
    var ph=["Scope call + written blueprint (you keep it either way)","Clickable prototype of the core screens"];
    ph.push("Release 1: the one workflow that makes or saves money");
    feats.forEach(function(f){ph.push(f.ph);});
    ph.push("Testing on real devices, security pass, launch");
    ph.push("Handover: your code, your accounts, your documentation");
    $("#bp-phases").innerHTML=ph.map(function(p){return "<li>"+esc(p)+"</li>";}).join("");
    var summary="Build type: "+t.n+"\nSize: "+size+"\nPlanning window: "+lo+"-"+hi+" weeks\nFeatures: "+(feats.map(function(f){return f.n;}).join(", ")||"core only")+"\nUsers: "+($('input[name="scale"]:checked',bp).parentNode.textContent.trim())+"\nPace: "+(speed==="fast"?"Fast-track":"Standard");
    var hid=$("#bp-summary"); if(hid) hid.value=summary;
    var link=$("#bp-send"); if(link) link.href="/contact/?type="+encodeURIComponent(val("type")||"webapp")+"&summary="+encodeURIComponent(summary);
  }
  bp.addEventListener("change",render); render();
  var cp=$("#bp-copy"); if(cp) cp.addEventListener("click",function(){var s=$("#bp-summary").value; if(navigator.clipboard){navigator.clipboard.writeText(s).then(function(){cp.textContent="Copied ✓";setTimeout(function(){cp.textContent="Copy blueprint";},1800);});}});
}

/* ---------- code playground ---------- */
var play=$("#play");
if(play){
  var ta=$("#play-src"), fr=$("#play-out");
  var PRESETS={
    toad:"<style>body{margin:0;height:100vh;display:grid;place-items:center;background:#f1f8ec;font-family:system-ui}\n.t{font-size:90px;cursor:pointer;transition:transform .2s}\n.t:hover{transform:translateY(-14px)}</style>\n<div class=\"t\" onclick=\"this.textContent=this.textContent==='🐸'?'🦗':'🐸'\">🐸</div>\n<p>Click the toad. Edit me on the left.</p>",
    counter:"<style>body{font-family:system-ui;padding:24px}button{font-size:18px;padding:10px 16px;border-radius:10px;border:2px solid #0f1f17;background:#b8ff3b;cursor:pointer}</style>\n<h2>Leads today: <span id=n>0</span></h2>\n<button onclick=\"n.textContent=+n.textContent+1\">+1 lead</button>\n<script>/* Real apps save this to a database. */<\/script>",
    chart:"<style>body{font-family:system-ui;padding:20px}.b{height:22px;background:#22c55e;margin:6px 0;border-radius:6px;color:#fff;padding-left:8px;font-size:13px;line-height:22px}</style>\n<h3>Calls by week</h3>\n<div id=c></div>\n<script>[12,19,15,27,33].forEach(function(v,i){var d=document.createElement('div');d.className='b';d.style.width=(v*8)+'px';d.textContent='Week '+(i+1)+': '+v;c.appendChild(d);});<\/script>"
  };
  function runPlay(){fr.srcdoc=ta.value;}
  $$("[data-preset]").forEach(function(b){b.addEventListener("click",function(){ta.value=PRESETS[b.getAttribute("data-preset")];runPlay();});});
  $("#play-run").addEventListener("click",runPlay);
  ta.value=PRESETS.toad; runPlay();
}

/* ---------- contact prefill (people and AI agents) ---------- */
try{
  var qs=new URLSearchParams(location.search);
  $$("form[data-tc-form]").forEach(function(f){
    ["name","email","phone","company","type","budget","timeline","summary"].forEach(function(k){
      var v=qs.get(k); if(!v) return; var el=f.querySelector('[name="'+k+'"]'); if(!el) return;
      el.value=v.slice(0,2000);
    });
    var src=qs.get("source"); if(src){var s=f.querySelector('[name="source"]'); if(s) s.value=src.slice(0,80);}
  });
}catch(e){}

/* ---------- forms: Lead Net (own lead server). Endpoint assembled at submit time, never in markup ---------- */
function leadEndpoint(){return ["https://clients",".eyetoad.com","/lead/","send.php"].join("");}
var SPAMW=["viagra","casino","payday","loan offer","backlink","link building","guest post","click here","free money","make money","telegram","whatsapp group"];
function spammy(t){t=(t||"").toLowerCase();if(SPAMW.some(function(k){return t.indexOf(k)>-1;}))return true;if(/[Ѐ-ӿ一-鿿؀-ۿ]/.test(t))return true;return (t.match(/https?:\/\/|www\./g)||[]).length>2;}
$$("form[data-tc-form]").forEach(function(f){
  var started=Date.now(), human=false;
  var jc=f.querySelector('[name="js_check"]'); if(jc) jc.value="human-js-ok";
  ["pointerdown","keydown","touchstart"].forEach(function(ev){f.addEventListener(ev,function(){human=true;},{passive:true});});
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var st=f.querySelector(".fstat"), btn=f.querySelector('button[type="submit"]');
    function show(c,m){st.className="fstat "+c;st.textContent=m;}
    var traps=["_honey","website_url"];
    for(var i=0;i<traps.length;i++){var t=f.querySelector('[name="'+traps[i]+'"]');if(t&&t.value){show("ok","Thanks — received.");return;}}
    if(!human||Date.now()-started<3000){show("err","That was fast — please take a second and send again.");return;}
    var g=function(n){var el=f.querySelector('[name="'+n+'"]');return el?el.value.trim():"";};
    if(!g("name")){show("err","Please add your name.");return;}
    if(!g("email")&&!g("phone")){show("err","Add an email or a phone number so we can reply.");return;}
    if(g("email")&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g("email"))){show("err","That email doesn't look right.");return;}
    if(g("phone")&&g("phone").replace(/\D/g,"").length<7){show("err","That phone number looks too short.");return;}
    if(spammy(g("name"))||spammy(g("summary"))){show("ok","Thanks — received.");return;}
    var host=location.hostname.replace(/^www\./,""), fd=new FormData();
    fd.append("name",g("name").slice(0,100)); fd.append("email",g("email").slice(0,150)); fd.append("phone",g("phone").slice(0,30));
    fd.append("company",g("company").slice(0,120)); fd.append("project_type",g("type")||"not selected");
    fd.append("message",g("summary").slice(0,2000));
    fd.append("assisted_by",g("source").slice(0,80)||"none");
    fd.append("site",host); fd.append("page",location.pathname.slice(0,300));
    fd.append("form",f.getAttribute("data-form-name")||"lead");
    fd.append("source","toadcodes.com "+(f.getAttribute("data-form-name")||"lead")+" form");
    fd.append("_subject","Toad Codes lead: "+(g("type")||"project")+" — "+g("name").slice(0,60));
    fd.append("Page URL",location.href.slice(0,500)); fd.append("Referrer",document.referrer||"Direct / none");
    fd.append("Submitted At",new Date().toLocaleString("en-US",{timeZone:"America/Denver"})+" MT");
    fd.append("lead_device",window.innerWidth<760?"phone":"desktop");
    fd.append("js_check","human-js-ok"); fd.append("_t",String(started)); fd.append("_honey","");
    btn.disabled=true; show("wait","Sending…");
    fetch(leadEndpoint(),{method:"POST",body:fd,headers:{Accept:"application/json"},credentials:"omit"})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return {ok:r.ok,j:j};});})
      .then(function(res){
        if(res.ok&&res.j&&res.j.ok){show("ok","Got it. A real person will reply within one business day. Prefer to talk now? Call 1-800-481-8638.");f.reset();if(jc)jc.value="human-js-ok";started=Date.now();}
        else{show("err","We couldn't confirm that went through. Please call 1-800-481-8638 so your request isn't lost.");}
      })
      .catch(function(){show("err","We couldn't send that just now — nothing was lost on your end. Please call 1-800-481-8638.");})
      .finally(function(){btn.disabled=false;});
  });
});

/* ---------- misc ---------- */
$$("[data-year]").forEach(function(y){y.textContent=new Date().getFullYear();});
})();
