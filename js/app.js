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

// Add / edit form
let editingId=null;
function openForm(a={}){
  editingId=a.id||null;
  $("appForm").innerHTML=`<h3>${editingId?"Edit":"Add"} application</h3>
  <label>Post title<input name="title" required value="${a.title||""}"></label>
  <label>Organization<input name="organization" required value="${a.organization||""}"></label>
  <label>Status<select name="status">${["To Apply","Applied","Test Scheduled","Result Awaited","Selected","Closed"].map(s=>`<option ${s===a.status?"selected":""}>${s}</option>`).join("")}</select></label>
  <label>Fit<select name="fit">${["Strong","Medium","Weak"].map(s=>`<option ${s===a.fit?"selected":""}>${s}</option>`).join("")}</select></label>
  <label>Deadline<input type="date" name="deadline" required value="${a.deadline||""}"></label>
  <label>Merit position<input name="meritPosition" value="${a.meritPosition||""}" placeholder="e.g. 12 overall, 3 in zone"></label>
  <label>Missing information<input name="missing" value="${a.missing||""}"></label>
  <label>Documents (comma separated)<input name="documents" value="${(a.documents||[]).join(", ")}"></label>
  <label><input type="checkbox" name="feePaid" ${a.feePaid?"checked":""}> Fee paid</label>
  <label><input type="checkbox" name="feeVerified" ${a.feeVerified?"checked":""}> Fee verified on portal</label>
  <p><button value="save">Save</button> <button type="button" onclick="document.getElementById('formDialog').close()">Cancel</button></p>`;
  $("formDialog").showModal();
}
$("addBtn").addEventListener("click",()=>openForm());
$("appForm").addEventListener("submit",e=>{
  const f=new FormData(e.target);
  const data={title:f.get("title"),organization:f.get("organization"),status:f.get("status"),fit:f.get("fit"),deadline:f.get("deadline"),
    meritPosition:f.get("meritPosition"),missing:f.get("missing"),feePaid:!!f.get("feePaid"),feeVerified:!!f.get("feeVerified"),
    documents:String(f.get("documents")||"").split(",").map(s=>s.trim()).filter(Boolean)};
  if(editingId){const a=apps.find(x=>x.id===editingId);Object.assign(a,data);}
  else apps.push({id:Date.now(),checked:[],...data});
  fillFilters();render();
});

// Card actions: documents checklist, edit, delete
document.addEventListener("change",e=>{
  if(!e.target.dataset.doc) return;
  const [id,i]=e.target.dataset.doc.split(":").map(Number);
  const a=apps.find(x=>x.id===id); a.checked=a.checked||[];
  a.checked = e.target.checked ? [...new Set([...a.checked,i])] : a.checked.filter(x=>x!==i);
  save();
});
document.addEventListener("click",e=>{
  if(e.target.dataset.edit) openForm(apps.find(a=>a.id==e.target.dataset.edit));
  if(e.target.dataset.del && confirm("Delete this application?")){apps=apps.filter(a=>a.id!=e.target.dataset.del);fillFilters();render();}
});

// Init: closed applications stay collapsed in the archive section
fillFilters();
render();
