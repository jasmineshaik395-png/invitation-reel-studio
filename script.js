const $ = (id) => document.getElementById(id);
const fields = ["eventType","hostNames","eventDate","eventTime","venue","message","hostLine","format"];
let style = "royal", accent = "#c49a52";
const invitation = $("invitation");
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function formatDate(value) {
  if (!value) return "DATE TO BE ANNOUNCED";
  const d = new Date(value + "T12:00:00");
  return d.toLocaleDateString("en-US",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).toUpperCase().replace(",", " ·");
}
function formatTime(value) {
  if (!value) return "";
  const [h,m] = value.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `AT ${(h%12 || 12)}:${String(m).padStart(2,"0")} ${suffix}`;
}
function updatePreview() {
  const type = $("eventType").value.toUpperCase();
  const names = $("hostNames").value.trim() || "Your names here";
  $("previewHost").textContent = ($("hostLine").value.trim() || "YOU ARE CORDIALLY INVITED").toUpperCase();
  $("previewNames").textContent = names;
  $("previewEvent").textContent = `THE ${type}`;
  $("previewDate").textContent = formatDate($("eventDate").value);
  $("previewTime").textContent = formatTime($("eventTime").value);
  $("previewVenue").textContent = ($("venue").value.trim() || "VENUE TO BE ANNOUNCED").toUpperCase();
  $("previewMessage").textContent = $("message").value.trim();
  invitation.className = `invitation ${style}`;
  invitation.style.setProperty("--accent",accent);
  invitation.dataset.format = $("format").value;
  const save = Object.fromEntries(fields.map(id => [id,$(id).value]));
  try { localStorage.setItem("invitation-reel-studio",JSON.stringify({...save,style,accent})); } catch(e) {}
}
function toast(message) {
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer = setTimeout(()=>el.classList.remove("show"),2600);
}
fields.forEach(id => $(id).addEventListener("input",updatePreview));
document.querySelectorAll(".style-card").forEach(btn => btn.addEventListener("click",()=>{
  style = btn.dataset.style;
  document.querySelectorAll(".style-card").forEach(b=>b.classList.toggle("active",b===btn));
  updatePreview();
}));
document.querySelectorAll(".color-dot").forEach(btn => btn.addEventListener("click",()=>{
  accent = btn.dataset.color;
  document.querySelectorAll(".color-dot").forEach(b=>b.classList.toggle("selected",b===btn));
  updatePreview();
}));
function goCreate(){ $("studio").scrollIntoView({behavior:"smooth"}); }
["topCreate","heroCreate","bottomCreate"].forEach(id=>$(id).addEventListener("click",goCreate));
$("printBtn").addEventListener("click",()=>window.print());
$("resetBtn").addEventListener("click",()=>{
  if(!confirm("Reset the invitation details to the sample?")) return;
  $("eventType").value="Wedding";$("hostNames").value="Aarav & Meera";$("eventDate").value="2027-02-14";$("eventTime").value="18:30";$("venue").value="The Grand Palace, Guntur";$("message").value="Your presence would make our day complete.";$("hostLine").value="Together with their families";$("format").value="portrait";
  style="royal";accent="#c49a52";
  document.querySelectorAll(".style-card").forEach(b=>b.classList.toggle("active",b.dataset.style===style));
  document.querySelectorAll(".color-dot").forEach(b=>b.classList.toggle("selected",b.dataset.color===accent));
  updatePreview();toast("Your sample invitation has been restored.");
});
$("fullscreenBtn").addEventListener("click",()=>{ $("preview-panel")?.classList.toggle("expanded"); document.querySelector(".preview-panel").classList.toggle("expanded"); });
$("downloadSvg").addEventListener("click",()=>{
  const clone = invitation.cloneNode(true);
  const computed = getComputedStyle(invitation);
  const w = invitation.offsetWidth, h = invitation.offsetHeight;
  const content = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"><style>@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&amp;family=Playfair+Display:wght@500;600&amp;display=swap');*{box-sizing:border-box}.invitation{width:${w}px;height:${h}px;box-shadow:none}.invite-frame{height:100%}</style>${clone.outerHTML}</div></foreignObject></svg>`;
  const blob = new Blob([content],{type:"image/svg+xml;charset=utf-8"});
  const url = URL.createObjectURL(blob);const a=document.createElement("a");
  a.href=url;a.download="my-invitation.svg";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  toast("Your SVG design download has started.");
});
$("menuToggle").addEventListener("click",()=>document.querySelector(".top-links").classList.toggle("open"));
document.querySelectorAll(".top-links a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".top-links").classList.remove("open")));
$("year").textContent=new Date().getFullYear();
try {
  const saved=JSON.parse(localStorage.getItem("invitation-reel-studio")||"null");
  if(saved){ fields.forEach(id=>{if(saved[id]!==undefined)$(id).value=saved[id]});style=saved.style||style;accent=saved.accent||accent;
    document.querySelectorAll(".style-card").forEach(b=>b.classList.toggle("active",b.dataset.style===style));
    document.querySelectorAll(".color-dot").forEach(b=>b.classList.toggle("selected",b.dataset.color===accent));
  }
} catch(e) {}
updatePreview();
