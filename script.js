"use strict";
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const DOC_HASH="ff8d68cc138e69404041852776f999c8f92b92bfbfddc0d03b4040922e8c0170";

/* ---- EDIT THESE LISTS ---- */
const DOCS=[ // Jamil's Documents (password protected)
  {title:"Document-1",file:"pdf/docs/doc-1.pdf"},
  {title:"Document-2",file:"pdf/docs/doc-2.pdf"},
  {title:"Document-3",file:"pdf/docs/doc-3.pdf"}
];

/* ===== PREMIUM AUDIO LIBRARY ===== */


/* ===== PREMIUM AUDIO LIBRARY ===== */

const AUDIOS = [
  {
    name: "📖 কুরআন তেলাওয়াত",
    src: "audio/quran.mp3"
  },
  {
    name: "🎙️ ইসলামী গজল",
    src: "audio/nasheed.mp3"
  },
  {
    name: "🎧 বিশেষ কুরআন তেলাওয়াত",
    src: "audio/tilawat.mp3"
  }
];

/* ---- panels ---- */
const overlay=$("#overlay"),drawer=$("#drawer"),more=$("#morePanel");
function lockDocs(){sessionStorage.removeItem("docsOK");$("#docLock").hidden=false;$("#docList").hidden=true;$("#docPass").value="";$("#docErr").textContent=""}
function closeAll(){drawer.classList.remove("open");more.classList.remove("open");overlay.classList.remove("on");$$(".modal").forEach(m=>{if(m.id==="docsModal")lockDocs();m.classList.remove("open")})}
function openPanel(el,withOverlay=true){closeAll();el.classList.add("open");if(withOverlay)overlay.classList.add("on")}
$("#openDrawer").onclick=()=>openPanel(drawer);
$("#openMore").onclick=e=>{e.stopPropagation();$("#openAudio").click()};
overlay.onclick=closeAll;
$$("[data-close]").forEach(b=>b.addEventListener("click",closeAll));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeAll()});
document.addEventListener("click",e=>{if(!more.contains(e.target)&&!e.target.closest("#openMore")&&matchMedia("(min-width:901px)").matches)more.classList.remove("open")});
more.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setTimeout(closeAll,50)));
// Any library PDF opened from the drawer closes the menu cleanly.
drawer.querySelectorAll("a[href^='viewer']").forEach(a=>a.addEventListener("click",()=>{closeAll()}));
// Keep the three-dot button as a quick shortcut, while all files live in the left drawer.
$("#openAudioQuick").onclick=()=>{$("#openAudio").click()};

/* ---- documents (password) ---- */
async function sha(t){try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){return null}}
function showDocs(){$("#docLock").hidden=true;$("#docList").hidden=false;
  $("#docItems").innerHTML=DOCS.map(d=>'<a href="viewer.html?file='+d.file+'">📄 '+d.title+'</a>').join("")}
$("#openDocs").onclick=()=>{closeAll();$("#docsModal").classList.add("open");overlay.classList.remove("on");
  lockDocs();setTimeout(()=>$("#docPass").focus(),100)};
async function tryPass(){const h=await sha($("#docPass").value.trim());
  if(h&&h===DOC_HASH){sessionStorage.setItem("docsOK","1");showDocs()}else{$("#docErr").textContent=h?"ভুল পাসওয়ার্ড। আবার চেষ্টা করুন।":"নিরাপদ (https) সংযোগে খুলুন।";$("#docPass").select()}}
$("#docItems").addEventListener("click",e=>{if(e.target.closest("a")){sessionStorage.removeItem("docsOK");}});
$("#docEnter").onclick=tryPass;$("#docPass").addEventListener("keydown",e=>{if(e.key==="Enter")tryPass()});

/* ---- audio ---- */
const player=$("#player");
$("#audioItems").innerHTML=AUDIOS.map((a,i)=>'<button class="aud" data-i="'+i+'">▶ '+a.name+'</button>').join("");
$("#openAudio").onclick=()=>{closeAll();$("#audioModal").classList.add("open")};
$$(".aud").forEach(b=>b.onclick=()=>{const a=AUDIOS[b.dataset.i];player.src=a.src;player.play().catch(()=>{});
  $("#nowPlaying").textContent="▶ "+a.name;$$(".aud").forEach(x=>x.classList.toggle("on",x===b))});
player.onplay=()=>$("#playDot").classList.add("on");
player.onpause=player.onended=()=>$("#playDot").classList.remove("on");

/* ---- theme / language ---- */
function setTheme(t){const dark=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.body.classList.toggle("dark",dark);localStorage.setItem("theme",t)}
$$("[data-theme]").forEach(b=>b.onclick=()=>setTheme(b.dataset.theme));
setTheme(localStorage.getItem("theme")||"light");
const I18={en:{home:"Home",about:"About",skills:"Skills",gallery:"Gallery",cert:"Certificates",exp:"Experience",contact:"Contact"},
bn:{home:"হোম",about:"পরিচিতি",skills:"দক্ষতা",gallery:"গ্যালারি",cert:"সনদ",exp:"অভিজ্ঞতা",contact:"যোগাযোগ"},
ar:{home:"الرئيسية",about:"نبذة",skills:"المهارات",gallery:"المعرض",cert:"الشهادات",exp:"الخبرات",contact:"اتصل"}};
function setLang(l){$$('[data-i]').forEach(e=>{const key=e.dataset.i;if(I18[l][key])e.textContent=I18[l][key]});document.documentElement.dir=l==="ar"?"rtl":"ltr";document.documentElement.lang=l;localStorage.setItem("lang",l)}
$$("[data-lang]").forEach(b=>b.onclick=()=>{setLang(b.dataset.lang);closeAll()});
setLang(localStorage.getItem("lang")||"en");

/* ---- clock (center) ---- */
function tick(){const n=new Date();
  $("#clockTime").textContent=n.toLocaleTimeString("en-US",{timeZone:"Asia/Dhaka",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:true});
  $("#clockDate").textContent=n.toLocaleDateString("en-GB",{timeZone:"Asia/Dhaka",weekday:"short",day:"numeric",month:"long",year:"numeric"})}
tick();setInterval(tick,1000);

/* ---- footer dates ---- */
function bnDate(d){const N=["বৈশাখ","জ্যৈষ্ঠ","আষাঢ়","শ্রাবণ","ভাদ্র","আশ্বিন","কার্তিক","অগ্রহায়ণ","পৌষ","মাঘ","ফাল্গুন","চৈত্র"],L=[31,31,31,31,31,30,30,30,30,30,30,30];
  const t=new Date(d.getFullYear(),d.getMonth(),d.getDate());let ny=new Date(d.getFullYear(),3,14),y=d.getFullYear()-593;
  if(t<ny){ny=new Date(d.getFullYear()-1,3,14);y--}
  let k=Math.round((t-ny)/864e5),m=0;while(m<11&&k>=L[m]){k-=L[m];m++}
  const bd=s=>String(s).replace(/\d/g,c=>"০১২৩৪৫৬৭৮৯"[c]);return bd(k+1)+" "+N[m]+" "+bd(y)}
$("#bnDate").textContent=bnDate(new Date());
$("#hjDate").textContent=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(new Date());
$("#yr").textContent=new Date().getFullYear();
const net=()=>$("#net").textContent=navigator.onLine?"🟢 Online":"🔴 Offline";net();addEventListener("online",net);addEventListener("offline",net);

const Q=["Indeed, Allah is with the patient. (Qur'an 2:153)","Verily, with hardship comes ease. (Qur'an 94:6)","So remember Me; I will remember you. (Qur'an 2:152)","The best among you are those who learn the Qur'an and teach it. (Sahih al-Bukhari)","Allah does not burden a soul beyond that it can bear. (Qur'an 2:286)"];
$("#dailyQuote").textContent="“"+Q[new Date().getDate()%Q.length]+"”";

/* ---- typing ---- */
const W=["Hafiz of the Holy Qur'an","a Qur'anic Sciences Student","an Islamic Researcher","a Future International Scholar","a Web Developer","a Volunteer"];
let wi=0,ci=0,del=false;(function t(){const w=W[wi];$("#typingText").textContent=w.slice(0,del?--ci:++ci);
  let d=del?40:85;if(!del&&ci===w.length){del=true;d=1600}else if(del&&ci===0){del=false;wi=(wi+1)%W.length;d=300}setTimeout(t,d)})();

/* ---- slider ---- */
const sl=$$(".slide"),dots=$("#dots");let cur=0,auto;
sl.forEach((_,i)=>{const d=document.createElement("i");d.onclick=()=>go(i);dots.appendChild(d)});
function go(i){cur=(i+sl.length)%sl.length;sl.forEach((s,k)=>s.classList.toggle("on",k===cur));[...dots.children].forEach((d,k)=>d.classList.toggle("on",k===cur));clearInterval(auto);auto=setInterval(()=>go(cur+1),4500)}
$(".prev").onclick=()=>go(cur-1);$(".next").onclick=()=>go(cur+1);go(0);

/* ---- scroll: progress, top button, active link ---- */
const secs=[...$$("main section")];
addEventListener("scroll",()=>{const s=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  $("#progress").style.width=(s/h*100)+"%";$("#toTop").style.display=s>400?"block":"none";
  let id="home";secs.forEach(x=>{if(x.getBoundingClientRect().top<innerHeight*.4)id=x.id});
  $$(".bnav a").forEach(a=>a.classList.toggle("act",a.getAttribute("href")==="#"+id))},{passive:true});
$("#toTop").onclick=()=>scrollTo({top:0,behavior:"smooth"});

/* ---- contact form ---- */
$("#contactForm").addEventListener("submit",async e=>{e.preventDefault();const f=e.target,b=f.querySelector("button"),o=b.textContent;b.disabled=true;b.textContent="Sending…";
  try{const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
    if(r.ok){alert("✅ Your message has been sent.");f.reset()}else alert("❌ Failed to send.")}catch(x){alert("❌ Network error.")}
  b.disabled=false;b.textContent=o});

/* ---- loader ---- */
addEventListener("load",()=>setTimeout(()=>$("#loader").classList.add("hide"),1200));
