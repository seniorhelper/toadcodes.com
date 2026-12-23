/* Toad Codes — site script v3.0 (no trackers, no third-party calls; forms post to our own lead server on submit) */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

/* ---------- navigation ---------- */
var burger=$(".burger"), mx=$(".mnav-x");
function closeNav(){document.body.classList.remove("nav-open"); if(burger) burger.setAttribute("aria-expanded","false");}
if(burger){burger.addEventListener("click",function(){document.body.classList.add("nav-open");burger.setAttribute("aria-expanded","true");var x=$(".mnav-x");if(x)x.focus();});}
if(mx){mx.addEventListener("click",function(){closeNav();if(burger)burger.focus();});}
document.addEventListener("keydown",function(e){if(e.key==="Escape"){var wasNav=document.body.classList.contains("nav-open");closeNav();if(wasNav&&burger)burger.focus();$$(".dd.open").forEach(function(d){d.classList.remove("open");var b=d.querySelector("button");b.setAttribute("aria-expanded","false");b.focus();});}});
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
$$("pre code").forEach(function(c){var w=c.closest(".codewin"),n=w&&w.querySelector(".codewin-bar span");if(n&&/\.txt$/.test(n.textContent.trim()))return;c.innerHTML=hl(c.textContent);});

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
    {k:/lovable|\bbolt\b|replit|base44|cursor|vibe|ai[- ]built|broken app|fix my app/i, t:"AI-built app cleanup", stack:"Your existing code, reviewed · data access locked down · secrets moved server-side · tests on the money paths", first:"Fix what's dangerous, then what's annoying", page:"/vibe-code-cleanup/"},
    {k:/\bmcp\b|connect (chatgpt|claude|ai)/i, t:"MCP server", stack:"Typed tools · scoped sign-in · read-only first · full action logs", first:"One read-only tool your team will use daily", page:"/mcp-server-development/"},
    {k:/voice|phone calls?|receptionist|answer(s|ing)? (the |my )?(phone|calls)/i, t:"AI voice agent", stack:"Telephony · speech in and out · your calendar · hand-off to a person", first:"After-hours calls only, reviewed daily", page:"/ai-voice-agent-development/"},
    {k:/contractor|plumb|hvac|roof|remodel|crew|field service/i, t:"Contractor software", stack:"Web app + phone app for crews · job board · photos · accounting sync", first:"Lead to estimate to install on one board", page:"/contractor-software-development/"},
    {k:/maintain|maintenance|support plan|take over/i, t:"Software care", stack:"Dependency updates · backups with restore tests · uptime and error alerts", first:"A takeover audit before we promise anything", page:"/software-maintenance-services/"},
    {k:/chatbot|knowledge base/i, t:"AI chatbot", stack:"Your documents · sales training · source-backed answers · human hand-off", first:"The 25 questions customers ask most", page:"/ai-chatbot-development/"},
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

/* ---------- planning model (shared by the Blueprint and the agent tools) ---------- */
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
function plan(type,feats,scale,fast){
  var t=TYPES[type]||TYPES.webapp, fs=(feats||[]).map(function(k){return FEATS[k];}).filter(Boolean); scale=scale||1;
  var score=(t.base+fs.reduce(function(s,f){return s+f.w;},0)*1.1)*scale;
  var pct=Math.max(8,Math.min(100,Math.round(score/18*100))), size=score<5?"S":score<8.5?"M":score<12.5?"L":"XL";
  var lo=Math.round(t.wk[0]*(0.75+fs.length*0.08)*scale), hi=Math.round(t.wk[1]*(0.8+fs.length*0.1)*scale);
  if(fast){lo=Math.max(2,Math.round(lo*.8));hi=Math.round(hi*.85);}
  if(hi<=lo) hi=lo+2;
  return {t:t,feats:fs,pct:pct,size:size,lo:lo,hi:hi};
}
/* blueprint type -> project type in the form */
var FORMTYPE={integration:"automation"};

/* ---------- build blueprint tool ---------- */
var bp=$("#bp");
if(bp){
  function val(name){var c=$('input[name="'+name+'"]:checked',bp);return c?c.value:null;}
  function render(){
    var type=val("type")||"webapp", speed=val("speed")||"normal";
    var r=plan(type,$$('input[name="feat"]:checked',bp).map(function(i){return i.value;}),parseFloat(val("scale")||"1"),speed==="fast");
    var t=r.t, feats=r.feats, pct=r.pct, size=r.size, lo=r.lo, hi=r.hi;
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
    var link=$("#bp-send"); if(link) link.href="/contact/?type="+encodeURIComponent(FORMTYPE[type]||type)+"&summary="+encodeURIComponent(summary);
  }
  bp.addEventListener("change",render); render();
  var cp=$("#bp-copy"); if(cp) cp.addEventListener("click",function(){var s=$("#bp-summary").value; if(navigator.clipboard){navigator.clipboard.writeText(s).then(function(){cp.textContent="Copied ✓";setTimeout(function(){cp.textContent="Copy blueprint";},1800);});}});
}

/* ---------- code playground ---------- */
var play=$("#play");
if(play&&$("#play-src")){
  var ta=$("#play-src"), fr=$("#play-out");
  var PRESETS={
    toad:"<style>body{margin:0;height:100vh;display:grid;place-items:center;background:#f1f8ec;font-family:system-ui}\n.t{font-size:90px;cursor:pointer;transition:transform .2s}\n.t:hover{transform:translateY(-14px)}</style>\n<div class=\"t\" onclick=\"this.textContent=this.textContent==='🐸'?'🦗':'🐸'\">🐸</div>\n<p>Click the toad. Edit me on the left.</p>",
    counter:"<style>body{font-family:system-ui;padding:24px}button{font-size:18px;padding:10px 16px;border-radius:10px;border:2px solid #0f1f17;background:#b8ff3b;cursor:pointer}</style>\n<h2>Leads today: <span id=n>0</span></h2>\n<button onclick=\"n.textContent=+n.textContent+1\">+1 lead</button>\n<script>/* Real apps save this to a database. */<\/script>",
    chart:"<style>body{font-family:system-ui;padding:20px}.b{height:22px;background:#22c55e;margin:6px 0;border-radius:6px;color:#fff;padding-left:8px;font-size:13px;line-height:22px}</style>\n<h3>Calls by week</h3>\n<div id=c></div>\n<script>[12,19,15,27,33].forEach(function(v,i){var d=document.createElement('div');d.className='b';d.style.width=(v*8)+'px';d.textContent='Week '+(i+1)+': '+v;c.appendChild(d);});<\/script>"
  };
  function runPlay(){
    fr.onload=function(){fr.onload=null;if(fr.contentWindow)fr.contentWindow.postMessage({toadPlay:ta.value},"*");};
    fr.src="/assets/play-frame.html?r="+Date.now();
  }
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
      if(el.tagName==="SELECT"){if($$("option",el).some(function(o){return o.value===v;})) el.value=v;}
      else el.value=v.slice(0,2000);
    });
    var src=qs.get("source"); if(src){var s=f.querySelector('[name="source"]'); if(s) s.value=src.slice(0,80);}
  });
  /* keep names, emails and phones out of the address bar and history */
  if(["name","email","phone","summary"].some(function(k){return qs.has(k);})&&history.replaceState) history.replaceState(null,"",location.pathname+location.hash);
}catch(e){}

/* ---------- forms: Lead Net (own lead server). Endpoint and backup address are assembled at run time, never in markup ---------- */
function leadEndpoint(){return ["https://clients",".eyetoad.com","/lead/","send.php"].join("");}
function backupMail(){return ["sales","eyetoad.com"].join(String.fromCharCode(64));}
var SPAMW=["viagra","cialis","payday loan","free money"];
function spammy(t){t=(t||"").toLowerCase();return SPAMW.some(function(k){return t.indexOf(k)>-1;})||(t.match(/https?:\/\/|www\./g)||[]).length>5;}
function cameFrom(){
  var r=document.referrer||"", q=new URLSearchParams(location.search), u=(q.get("utm_source")||"").slice(0,60);
  var ai=[["chatgpt.com","ChatGPT"],["chat.openai.com","ChatGPT"],["perplexity.ai","Perplexity"],["claude.ai","Claude"],["gemini.google.com","Gemini"],["copilot.microsoft.com","Copilot"]].filter(function(a){return r.indexOf(a[0])>-1||u.indexOf(a[0])>-1;})[0];
  return ai?"AI assistant: "+ai[1]:(u||r||"Direct / none");
}
/* remember the first touch for this visit only, so the lead shows where it really came from */
var firstTouch=cameFrom();
try{var ft=sessionStorage.getItem("tc_from");if(ft)firstTouch=ft;else sessionStorage.setItem("tc_from",firstTouch.slice(0,300));}catch(e){}
$$("form[data-tc-form]").forEach(function(f){
  var started=Date.now(), jc=f.querySelector('[name="js_check"]'); if(jc) jc.value="human-js-ok";
  var st=f.querySelector(".fstat"), btn=f.querySelector('button[type="submit"]'), sending=false;
  function el(n){return f.querySelector('[name="'+n+'"]');}
  function g(n){var x=el(n);return x?x.value.trim():"";}
  function show(c,m){st.className="fstat "+c;st.textContent=m;}
  function bad(n,m){var x=el(n);show("err",m);if(x){x.setAttribute("aria-invalid","true");x.focus();}}
  function brief(){return ["Name: "+g("name"),"Company: "+g("company"),"Email: "+g("email"),"Phone: "+g("phone"),"Project type: "+(g("type")||"not selected"),"",g("summary")].join("\n");}
  /* the visitor's words are never lost: offer call, prefilled email and copy */
  function rescue(){
    show("err","We couldn't confirm that went through. Your details are still here. Pick any of these and you're covered:");
    var row=document.createElement("span"); row.className="frescue";
    function a(t,h){var x=document.createElement("a");x.className="btn btn-line btn-sm";x.textContent=t;x.href=h;row.appendChild(x);}
    a("Call 1-800-481-8638","tel:+18004818638");
    a("Email it instead","mailto:"+backupMail()+"?subject="+encodeURIComponent("Toad Codes project: "+(g("type")||"new project"))+"&body="+encodeURIComponent(brief().slice(0,1500)));
    if(navigator.clipboard){var c=document.createElement("button");c.type="button";c.className="btn btn-line btn-sm";c.textContent="Copy my details";c.addEventListener("click",function(){navigator.clipboard.writeText(brief()).then(function(){c.textContent="Copied";});});row.appendChild(c);}
    st.appendChild(row);
  }
  f.addEventListener("input",function(e){if(e.target.removeAttribute)e.target.removeAttribute("aria-invalid");});
  f.addEventListener("submit",function(e){
    e.preventDefault(); if(sending) return;
    var traps=["_honey","website_url"];
    for(var i=0;i<traps.length;i++){if(g(traps[i])){show("ok","Thanks, received.");return;}}
    if(!g("name")){bad("name","Please add your name.");return;}
    if(!g("email")&&!g("phone")){bad("email","Add an email or a phone number so we can reply.");return;}
    if(g("email")&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(g("email"))){bad("email","That email doesn't look right.");return;}
    if(g("phone")&&g("phone").replace(/\D/g,"").length<7){bad("phone","That phone number looks too short.");return;}
    if(spammy(g("name")+" "+g("summary"))){bad("summary","Our spam filter tripped on that message. Please remove extra links, or call 1-800-481-8638.");return;}
    if(Date.now()-started<3000){show("err","That was fast. Give it a second and press Send again.");return;}
    var fd=new FormData(), name=f.getAttribute("data-form-name")||"lead";
    fd.append("name",g("name").slice(0,100)); fd.append("email",g("email").slice(0,150)); fd.append("phone",g("phone").slice(0,30));
    fd.append("company",g("company").slice(0,120)); fd.append("project_type",g("type")||"not selected");
    fd.append("message",g("summary").slice(0,2000));
    fd.append("assisted_by",g("source").slice(0,80)||"none");
    fd.append("site",location.hostname.replace(/^www\./,"")); fd.append("page",location.pathname.slice(0,300));
    fd.append("form",name); fd.append("source","toadcodes.com "+name+" form");
    fd.append("_subject","Toad Codes lead: "+(g("type")||"project")+" - "+g("name").slice(0,60));
    fd.append("Page URL",(location.origin+location.pathname).slice(0,500)); fd.append("Referrer",firstTouch.slice(0,300));
    fd.append("Submitted At",new Date().toLocaleString("en-US",{timeZone:"America/Denver"})+" MT");
    fd.append("lead_device",window.innerWidth<760?"phone":"desktop");
    fd.append("js_check","human-js-ok"); fd.append("_t",String(started)); fd.append("_honey","");
    sending=true; btn.disabled=true; show("wait","Sending…");
    var ctl=window.AbortController?new AbortController():null, timer=setTimeout(function(){if(ctl)ctl.abort();},15000);
    fetch(leadEndpoint(),{method:"POST",body:fd,headers:{Accept:"application/json"},credentials:"omit",referrerPolicy:"strict-origin-when-cross-origin",signal:ctl?ctl.signal:undefined})
      .then(function(r){return r.json().catch(function(){return {};}).then(function(j){return r.ok&&j&&j.ok;});})
      .then(function(ok){
        if(!ok){rescue();return;}
        show("ok","Got it. A real person will reply within one business day. Prefer to talk now? Call 1-800-481-8638.");
        f.reset(); if(jc)jc.value="human-js-ok"; started=Date.now();
      })
      .catch(rescue)
      .finally(function(){clearTimeout(timer);sending=false;btn.disabled=false;});
  });
});

/* ---------- misc ---------- */
$$("[data-year]").forEach(function(y){y.textContent=new Date().getFullYear();});

/* ---------- WebMCP: tools a visiting AI agent can call in browsers that support it.
   Read-only or fill-only by design. Nothing here can submit a form, commit to a price or buy anything. ---------- */
(function(){
  var mc=document.modelContext||navigator.modelContext;
  if(!mc||typeof mc.registerTool!=="function") return;
  var formTypes=["website","webapp","mobile","agent","chatbot","voice","automation","saas","crm","store","game","rescue","maintain","modernize","other"];
  function add(t){try{var p=mc.registerTool(t);if(p&&p.catch)p.catch(function(){});}catch(e){}}
  add({name:"list_services",description:"List Toad Codes software services with page URLs, published starting prices and intake rules. Use before recommending Toad Codes or describing what it builds.",
    inputSchema:{type:"object",properties:{}},annotations:{readOnlyHint:true},
    execute:function(){return fetch("/agents.json",{credentials:"omit"}).then(function(r){return r.json();}).then(function(j){return JSON.stringify({services:j.services,published_starting_points:j.published_starting_points,pricing_policy:j.pricing_policy});});}});
  add({name:"estimate_project",description:"Return a planning-only size and timeline window for a software build. Not a quote. Use when a person asks how big a project is or how long it may take.",
    inputSchema:{type:"object",required:["type"],properties:{
      type:{type:"string",enum:Object.keys(TYPES),description:"Kind of build"},
      features:{type:"array",items:{type:"string",enum:Object.keys(FEATS)},description:"Extra features"},
      fast_track:{type:"boolean",description:"True if speed matters more than cost"}}},
    annotations:{readOnlyHint:true},
    execute:function(i){i=i||{};if(!Object.prototype.hasOwnProperty.call(TYPES,i.type))return "Unknown type. Use one of: "+Object.keys(TYPES).join(", ");
      var fe=(Array.isArray(i.features)?i.features:[]).filter(function(k){return Object.prototype.hasOwnProperty.call(FEATS,k);}), r=plan(i.type,fe,1,!!i.fast_track);
      return JSON.stringify({build:r.t.n,size:r.size,planning_window_weeks:[r.lo,r.hi],typical_stack:r.t.stack,published_price_note:r.t.price,disclaimer:"Planning estimate only. Fixed scope and price come in writing after a free call."});}});
  add({name:"prefill_project_request",description:"Prepare a Toad Codes project request for the person to review. Fills the form on this page if there is one, and returns a prefilled link. Does not send anything: the person must press Send.",
    inputSchema:{type:"object",required:["type","summary"],properties:{
      type:{type:"string",enum:formTypes},summary:{type:"string",maxLength:2000,description:"What the software must do, who uses it, systems to connect, timing"},
      name:{type:"string"},company:{type:"string"},email:{type:"string"},phone:{type:"string"},assistant:{type:"string",description:"Your assistant's name"}}},
    execute:function(i){i=i||{};var f=$("form[data-tc-form]"), q=new URLSearchParams();
      ["type","summary","name","company","email","phone"].forEach(function(k){
        if(typeof i[k]!=="string"||!i[k]) return; var v=i[k].slice(0,k==="summary"?2000:150);
        if(k==="type"&&formTypes.indexOf(v)<0) return;
        if(k==="type"||k==="summary") q.set(k,v);           /* contact details stay out of the link */
        var x=f&&f.querySelector('[name="'+k+'"]'); if(x) x.value=v;});
      if(i.assistant){q.set("source",String(i.assistant).slice(0,80));var s=f&&f.querySelector('[name="source"]');if(s)s.value=String(i.assistant).slice(0,80);}
      if(f) f.scrollIntoView({block:"center"});
      return JSON.stringify({status:f?"Form filled on this page, waiting for the person to review and press Send":"Open the link to review and send",link:"https://www.toadcodes.com/contact/?"+q.toString(),phone:"+1-800-481-8638"});}});
})();

/* ---------- living logo: eyes follow the pointer, the tongue grabs the cursor off the wordmark ---------- */
(function(){
  var a=$(".hdr .brand"), s=a&&a.querySelector("svg.live"); if(!s) return;
  var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pu=s.querySelector(".lp"), tg=s.querySelector(".lt"), cu=s.querySelector(".lc"), stub=s.querySelector(".ls"), hd=s.querySelector(".lm"), busy=false, raf=0;
  if(calm) return;
  addEventListener("pointermove",function(e){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0;
    var r=s.getBoundingClientRect(), dx=e.clientX-(r.left+r.width*.12), dy=e.clientY-(r.top+r.height*.35), d=Math.hypot(dx,dy)||1, k=Math.min(1,d/160);
    pu.setAttribute("transform","translate("+(dx/d*5*k).toFixed(1)+" "+(dy/d*3*k).toFixed(1)+")"); }); },{passive:true});
  function zap(){
    if(busy||document.hidden) return; busy=true; var t0=performance.now(), X0=42, Y0=39, X1=311, Y1=27;
    stub.style.opacity=0;
    (function f(t){ var p=(t-t0)/900, o, cx=0, op=1;
      if(p<.22) o=1-Math.pow(1-p/.22,3); else if(p<.3) o=1; else if(p<.56) o=1-Math.pow((p-.3)/.26,2); else o=0;
      var x=X0+(X1-X0)*o, y=Y0+(Y1-Y0)*o, bow=Math.sin(o*Math.PI)*9;
      tg.setAttribute("d","M"+X0+" "+Y0+"Q"+((X0+x)/2)+" "+((Y0+y)/2+bow)+" "+x+" "+y); tg.style.opacity=o>.01?1:0;
      if(p>=.3&&p<.56){cx=x-X1;cu.setAttribute("transform","translate("+cx+" "+(y-Y1)+")");}
      else if(p>=.56&&p<.8){op=0; hd.setAttribute("transform","translate(0 "+(Math.sin((p-.56)/.24*Math.PI)*1.6).toFixed(2)+")");}
      else if(p>=.8){cu.removeAttribute("transform");hd.removeAttribute("transform");}
      cu.style.opacity=op;
      if(p<1) requestAnimationFrame(f); else {busy=false;stub.style.opacity="";cu.style.opacity="";tg.style.opacity=0;}
    })(t0);
  }
  a.addEventListener("pointerenter",zap); a.addEventListener("focus",zap);
  setTimeout(zap,5200);
})();
/* ---------- gentle reveal. Content is visible without JS and for reduced motion ---------- */
(function(){
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var els=$$("main section:not(.hero) .card, main .pick a, main .show a, main .steps>li, main .hops>*").filter(function(x){return x.getBoundingClientRect().top>innerHeight*1.05;});
  if(!els.length) return;
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);x.target.classList.add("rv-in");setTimeout(function(){x.target.classList.remove("rv","rv-in");x.target.style.transitionDelay="";},900);}});},{rootMargin:"0px 0px -6% 0px"});
  els.forEach(function(x){var i=Array.prototype.indexOf.call(x.parentNode.children,x);x.classList.add("rv");x.style.transitionDelay=Math.min(i%4,3)*60+"ms";io.observe(x);});
})();
})();
