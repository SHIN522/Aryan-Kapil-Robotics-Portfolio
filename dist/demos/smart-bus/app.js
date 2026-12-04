"use strict";
// Standalone frontend. Demo mode never sends readings outside this browser.
const $ = id => document.getElementById(id);
const config = window.DASHBOARD_CONFIG || {};
const API_MODE = config.mode === "api";
const BUS_IDS = ["BUS-001", "BUS-002", "BUS-003"];
const KEEP = 1000;
const STORAGE_KEY = "smartbus-standalone-demo-v1";
const REFRESH_MS = Number.isFinite(config.refreshMs) && config.refreshMs >= 1000 ? config.refreshMs : 5000;
const thresholds = {overspeed:60, critical_overspeed:80, low_energy:20, critical_energy:10, high_temperature:100, critical_temperature:110};
const labels = {OVERSPEED:"Overspeed",CRITICAL_OVERSPEED:"Critical overspeed",LOW_ENERGY:"Low energy",CRITICAL_LOW_ENERGY:"Critical low energy",HIGH_TEMPERATURE:"High temperature",CRITICAL_TEMPERATURE:"Critical temperature"};
let demoHistory = [], records = [], paused = false, scenario = "mixed", cycle = 0, persistent = true, busy = false;

function textElement(tag,text,className) {
  const el = document.createElement(tag); el.textContent = text;
  if(className) el.className = className;
  return el;
}
function time(value) { return new Date(value).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit",second:"2-digit"}); }
function status(value) { return textElement("span",value,"status "+value.toLowerCase()); }
function validReading(r) {
  return r && BUS_IDS.includes(r.bus_id) && ["speed","energy","temperature"].every(k=>typeof r[k]==="number" && Number.isFinite(r[k])) &&
    r.speed >= 0 && r.speed <= 200 && r.energy >= 0 && r.energy <= 100 && r.temperature >= -40 && r.temperature <= 200 &&
    ["NORMAL","WARNING","CRITICAL"].includes(r.status) && Array.isArray(r.alerts) && r.alerts.every(a=>typeof a==="string") &&
    typeof r.timestamp === "string" && Number.isFinite(Date.parse(r.timestamp));
}
function classify(reading) {
  const alerts = []; let severity = 0;
  for(const [field,warn,critical,warningLabel,criticalLabel,low] of [
    ["speed",thresholds.overspeed,thresholds.critical_overspeed,"OVERSPEED","CRITICAL_OVERSPEED",false],
    ["energy",thresholds.low_energy,thresholds.critical_energy,"LOW_ENERGY","CRITICAL_LOW_ENERGY",true],
    ["temperature",thresholds.high_temperature,thresholds.critical_temperature,"HIGH_TEMPERATURE","CRITICAL_TEMPERATURE",false]
  ]) {
    if(low ? reading[field] <= critical : reading[field] > critical) { alerts.push(criticalLabel); severity = 2; }
    else if(low ? reading[field] <= warn : reading[field] > warn) { alerts.push(warningLabel); severity = Math.max(severity,1); }
  }
  return {...reading,status:["NORMAL","WARNING","CRITICAL"][severity],alerts};
}
function randomInt(low,high) { return Math.floor(Math.random()*(high-low+1))+low; }
function makeReading(id,index) {
  const mode = scenario === "mixed" ? ["normal","overspeed","low_energy","high_temperature","combined"][(cycle+index)%5] : scenario;
  let speed = randomInt(25,58), energy = randomInt(35,95), temperature = randomInt(75,98);
  if(mode === "overspeed" || mode === "combined") speed = cycle%2 ? randomInt(65,79) : randomInt(81,95);
  if(mode === "low_energy" || mode === "combined") energy = cycle%2 ? randomInt(11,19) : randomInt(5,9);
  if(mode === "high_temperature" || mode === "combined") temperature = cycle%2 ? randomInt(102,109) : randomInt(111,115);
  return classify({bus_id:id,speed,energy,temperature,timestamp:new Date().toISOString()});
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(demoHistory)); }
  catch { persistent = false; }
}
function renderTable() {
  const shown = records.filter(r=>$("filter").value === "ALL" || r.status === $("filter").value);
  const tbody = $("readings"); tbody.replaceChildren();
  for(const r of shown) {
    const row = document.createElement("tr");
    for(const value of [r.bus_id,r.speed,r.energy,r.temperature]) row.append(textElement("td",value));
    const severity = document.createElement("td"); severity.append(status(r.status)); row.append(severity);
    row.append(textElement("td",r.alerts.length ? r.alerts.map(a=>labels[a]||a).join(" · ") : "No active alerts"));
    const timestamp = textElement("td",time(r.timestamp)); timestamp.title = r.timestamp; row.append(timestamp); tbody.append(row);
  }
  if(!shown.length) { const row = document.createElement("tr"), cell = textElement("td","No readings in this view yet."); cell.colSpan = 7; row.append(cell); tbody.append(row); }
  $("table-caption").textContent = `Showing ${shown.length} of ${records.length} recent readings · ${API_MODE ? "API" : "Browser demo"} · ${REFRESH_MS/1000}-second updates`;
}
function renderFleet(buses) {
  const fleet = $("fleet"); fleet.replaceChildren();
  for(const id of BUS_IDS) {
    const r = buses.find(b=>b.bus_id===id), bus = textElement("article","","bus");
    const top = textElement("div","","bus-top"); top.append(textElement("span",id,"bus-name"),status(r ? r.status : "WAITING")); bus.append(top);
    const values = textElement("div","","bus-values");
    for(const [field,label,unit] of [["speed","Speed","km/h"],["energy","Energy","%"],["temperature","Temperature","°C"]]) {
      const part = document.createElement("div"), number = textElement("b",r ? r[field] : "—"); number.append(textElement("small",unit)); part.append(number,textElement("span",label)); values.append(part);
    }
    bus.append(values,textElement("div",r ? r.alerts.map(a=>labels[a]||a).join(" · ") || "All readings within normal limits" : "Waiting for first reading","bus-alerts"));
    const stale = r && Date.now()-Date.parse(r.timestamp) > Math.max(15000,REFRESH_MS*3);
    bus.append(textElement("div",r ? `${stale ? "STALE · " : ""}Updated ${time(r.timestamp)}` : "","bus-time")); fleet.append(bus);
  }
}
function render(buses) {
  $("count-total").textContent = records.length;
  for(const s of ["normal","warning","critical"]) $("count-"+s).textContent = records.filter(r=>r.status === s.toUpperCase()).length;
  renderTable(); renderFleet(buses);
  $("updated").textContent = "Refreshed "+time(new Date());
  $("connection").textContent = API_MODE ? "Your API connected" : paused ? "Demo paused" : "Browser demo live";
  $("connection-dot").className = "dot "+(paused ? "warning" : "live");
  $("storage").textContent = API_MODE ? "Connected to the API configured by this copy's owner" : persistent ? `Saved in this browser only · ${demoHistory.length} retained readings` : "Browser-session demo · persistent storage unavailable";
  $("error").hidden = true;
}
function renderDemo() {
  records = demoHistory.slice(0,50);
  render(BUS_IDS.map(id=>demoHistory.find(r=>r.bus_id===id)).filter(Boolean));
  $("pause").textContent = paused ? "Resume simulation" : "Pause simulation";
}
function tick() {
  if(paused) return;
  demoHistory = [...BUS_IDS.map(makeReading).reverse(),...demoHistory].slice(0,KEEP);
  cycle++; persist(); renderDemo();
}
async function loadFromApi() {
  if(busy) return;
  busy = true; $("refresh").disabled = true;
  const controller = new AbortController(), timer = setTimeout(()=>controller.abort(),10000);
  try {
    const base = new URL(config.apiBase);
    if(base.protocol !== "https:" && !(base.protocol === "http:" && ["localhost","127.0.0.1"].includes(base.hostname))) throw new Error("Configure your own HTTPS API base URL in config.js");
    if(base.username || base.password || base.search || base.hash || base.pathname !== "/") throw new Error("Use a base URL without a path, credentials or query parameters");
    const response = await fetch(base.origin+"/api/readings?limit=50",{cache:"no-store",credentials:"omit",signal:controller.signal});
    if(!response.ok) throw new Error(`API returned HTTP ${response.status}`);
    const data = await response.json();
    if(!Array.isArray(data.readings) || !data.readings.every(validReading) || (data.buses !== undefined && (!Array.isArray(data.buses) || !data.buses.every(validReading)))) throw new Error("API response does not match the format in README.txt");
    records = [...data.readings].sort((a,b)=>Date.parse(b.timestamp)-Date.parse(a.timestamp)).slice(0,50);
    render(data.buses || BUS_IDS.map(id=>records.find(r=>r.bus_id===id)).filter(Boolean));
  } catch(error) {
    $("error").textContent = `Cannot refresh your API: ${error.name === "AbortError" ? "request timed out" : error.message}. Any existing readings below are from the last successful refresh.`;
    $("error").hidden = false; $("connection").textContent = "API connection issue"; $("connection-dot").className = "dot critical";
  } finally { clearTimeout(timer); busy = false; $("refresh").disabled = false; }
}
function exportCsv(event) {
  event.preventDefault();
  const quote = value => { let s = String(value); if(/^[=+\-@\t\r]/.test(s)) s = "'"+s; return '"'+s.replace(/"/g,'""')+'"'; };
  const rows = [["bus_id","speed_kmh","energy_percent","temperature_c","status","alerts","timestamp_utc"],...(API_MODE ? records : demoHistory).map(r=>[r.bus_id,r.speed,r.energy,r.temperature,r.status,r.alerts.join("; "),r.timestamp])];
  const url = URL.createObjectURL(new Blob([rows.map(row=>row.map(quote).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a"); link.href = url; link.download = "fleet-readings.csv"; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}

$("thresholds").textContent = "Speed: warning > 60 km/h; critical > 80 km/h. Energy: warning ≤ 20%; critical ≤ 10%. Temperature: warning > 100 °C; critical > 110 °C.";
$("filter").addEventListener("change",renderTable);
$("export").addEventListener("click",exportCsv);
$("refresh").addEventListener("click",()=>API_MODE ? loadFromApi() : renderDemo());
$("pause").addEventListener("click",()=>{ paused = !paused; if(!paused) tick(); else renderDemo(); });
$("scenario").addEventListener("change",()=>{ scenario = $("scenario").value; if(!paused) tick(); });

if(API_MODE) {
  $("simulation").hidden = true;
  $("data-path").textContent = "Your backend API → browser dashboard. Status and alerts come from your backend.";
  $("fleet-source").textContent = "Latest reading per bus / your API";
  $("thresholds").textContent = "Use the threshold rules configured in your own backend. The displayed statuses are supplied by that backend.";
  loadFromApi(); setInterval(loadFromApi,REFRESH_MS);
} else {
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]"); demoHistory = Array.isArray(saved) ? saved.filter(validReading).slice(0,KEEP) : []; }
  catch { persistent = false; }
  $("simulation-note").textContent = `Three synthetic readings every ${REFRESH_MS/1000} seconds. Everything runs in this browser.`;
  tick(); setInterval(tick,REFRESH_MS);
}
