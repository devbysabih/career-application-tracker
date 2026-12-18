// Career Application Tracker — core state and rendering
const KEY = "career-application-tracker-v1";
function seed(){const now=Date.now();return SAMPLE_APPLICATIONS.map(a=>({...a,deadline:new Date(now+a.deadlineOffset*864e5).toISOString().slice(0,10)}));}
let apps = JSON.parse(localStorage.getItem(KEY) || "null") || seed();
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem(KEY, JSON.stringify(apps));
const daysLeft = a => Math.ceil((new Date(a.deadline) - new Date(new Date().toDateString())) / 864e5);
const statusClass = s => "st-" + s.toLowerCase().replace(/[^a-z]+/g,"-").replace(/^-|-$/g,"");
function sorted(list){return [...list].sort((a,b)=> (a.status==="To Apply"?0:1)-(b.status==="To Apply"?0:1) || new Date(a.deadline)-new Date(b.deadline));}
function card(a){
  const d = daysLeft(a);
  return `<article class="card"><h3>${a.title}</h3><div class="meta">${a.organization} · Deadline: ${a.deadline}${a.status==="To Apply" ? ` (${d} day${d===1?"":"s"} left)` : ""}</div>
  <p><span class="badge ${statusClass(a.status)}">${a.status}</span><span class="badge fit-${a.fit.toLowerCase()}">${a.fit} fit</span>
  ${a.feePaid?'<span class="tick">✓ Fee paid</span>':''} ${a.feeVerified?'<span class="tick">✓ Verified</span>':''}
  ${a.meritPosition?`<span>Merit position: <b>${a.meritPosition}</b></span>`:''}</p>
  ${a.missing?`<p class="flag">Missing: ${a.missing}</p>`:''}
  ${a.documents?.length?`<div class="checks"><b>Documents</b>${a.documents.map((doc,i)=>`<label><input type="checkbox" data-doc="${a.id}:${i}" ${a.checked?.includes(i)?"checked":""}> ${doc}</label>`).join("")}</div>`:''}
  <p><button data-edit="${a.id}">Edit</button> <button data-del="${a.id}">Delete</button></p></article>`;
}
function renderStats(){
  const c = s => apps.filter(a=>a.status===s).length;
  $("stats").innerHTML = [["Total",apps.length],["To Apply",c("To Apply")],["Applied",c("Applied")],["Tests / Results",c("Test Scheduled")+c("Result Awaited")],["Selected",c("Selected")]]
    .map(([k,v])=>`<div class="stat"><b>${v}</b><span class="muted">${k}</span></div>`).join("");
}
function renderAlerts(){
  const soon = sorted(apps.filter(a=>a.status==="To Apply" && daysLeft(a)>=0 && daysLeft(a)<=7));
  $("alerts").innerHTML = soon.length ? soon.map(a=>`<div class="alert"><b>${a.title}</b><div class="meta">${a.organization}</div><div>Closes in <b>${daysLeft(a)} day(s)</b> — ${a.deadline}</div></div>`).join("")
    : '<div class="alert">No deadlines closing in the next 7 days.</div>';
}
function render(){
  renderStats(); renderAlerts();
  const q=$("search").value.toLowerCase(), org=$("orgFilter").value, st=$("statusFilter").value;
  const match=a=>(!q||(a.title+" "+a.organization).toLowerCase().includes(q))&&(!org||a.organization===org)&&(!st||a.status===st);
  $("list").innerHTML = sorted(apps.filter(a=>a.status!=="Closed"&&match(a))).map(card).join("") || '<p class="muted">No applications match.</p>';
  $("archive").innerHTML = sorted(apps.filter(a=>a.status==="Closed"&&match(a))).map(card).join("") || '<p class="muted">Nothing archived.</p>';
  save();
}

// Search and filters
function fillFilters(){
  const orgs=[...new Set(apps.map(a=>a.organization))].sort();
  $("orgFilter").innerHTML='<option value="">All organizations</option>'+orgs.map(o=>`<option>${o}</option>`).join("");
  const statuses=["To Apply","Applied","Test Scheduled","Result Awaited","Selected","Closed"];
  $("statusFilter").innerHTML='<option value="">All statuses</option>'+statuses.map(s=>`<option>${s}</option>`).join("");
}
["search","orgFilter","statusFilter"].forEach(id=>$(id).addEventListener("input",render));
