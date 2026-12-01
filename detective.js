// ===== Хуудас нээгдэх бүрт эхнээс нь эхлүүлэх =====
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
["psy_best","psy_hist","md_best"].forEach(k => localStorage.removeItem(k));

// ================= ХЭРГҮҮД =================
// spot: x,y (%), real:true = жинхэнэ сэжүүр, false = төөрөгдүүлэх
const CASES = [
 {
  id:"CASE 01", title:"Стрессийн хэрэг", name:"Болд, 20 настай оюутан", avatar:"😔",
  tags:["ОЮУТАН","2-Р КУРС","ИНЖЕНЕР"], mood:25,
  intro:"Болд сүүлийн үед хичээлдээ идэвхгүй болж, найзуудтайгаа харилцахаа больжээ. Багш нь санаа зовж, чамаас тусламж хүссэн.",
  approach:[
    {t:"🗣 Оюутантай тайван ярилцах", ok:true, r:"Болд: \"Үнэндээ… юу ч амжихгүй байгаа юм шиг санагдаад байна.\" Тэр чамд итгэж эхэллээ."},
    {t:"📅 Түүний өдөр тутмын хуваарийг шалгах", ok:true, r:"Хуваарь нь шөнийн 2 цаг хүртэл дүүрэн, амралтын цаг огт алга."},
    {t:"🙈 Асуудлыг үл тоох", ok:false, r:"Үл тоох нь асуудлыг улам хүндрүүлнэ. Мөрдөгч ажиглах ёстой!"}
  ],
  spots:[
    {e:"☕",x:30,y:62,l:"Аяга",real:true,c:"Ширээн дээр 5 хоосон кофены аяга — шөнө орой хүртэл суудаг."},
    {e:"📱",x:55,y:58,l:"Утас",real:true,c:"Найзуудын \"Хаана байна?\" мессежүүдэд хариу өгөөгүй."},
    {e:"📋",x:72,y:30,l:"Хуанли",real:true,c:"Нэг долоо хоногт 4 даалгаврын хугацаа давхцсан."},
    {e:"📝",x:44,y:75,l:"Тэмдэглэл",real:true,c:"\"Амжихгүй бол бүх юм дуусна\" гэж бичсэн — санаа зоволт."},
    {e:"🎸",x:85,y:68,l:"Гитар",real:false,c:"Тоостой гитар. Хобби нь хамаагүй мэт — гэхдээ амрахаа больсны шинж байж болно."}
  ],
  causes:[
    {t:"Сурлагын хэт ачааллаас үүдсэн стресс",ok:true},
    {t:"Залхуу зан",ok:false},{t:"Найзуудтайгаа муудалцсан",ok:false},{t:"Сонирхолгүй мэргэжил сонгосон",ok:false}
  ],
  decisions:[
    {t:"Цагаа төлөвлөх, амрах хуваарь гаргахад нь туслаад, сургуулийн сэтгэл зүйчтэй холбох",ok:true,
     f:"Зөв! Ачааллыг бууруулж, дэмжлэг үзүүлэх нь стрессийг зохицуулах гол арга."},
    {t:"\"Илүү шаргуу ажилла\" гэж зөвлөх",ok:false,f:"Ачааллыг нэмэх нь стрессийг улам хүндрүүлнэ."},
    {t:"Бүх хичээлээ орхи гэж хэлэх",ok:false,f:"Хэт туйлширсан шийдэл. Тэнцвэр хэрэгтэй."}
  ]
 },
 {
  id:"CASE 02", title:"Харилцааны хэрэг", name:"Сараа, 28 настай ажилтан", avatar:"😠",
  tags:["ОФФИС","МАРКЕТИНГ","БАГ"], mood:35,
  intro:"Сараа хамт ажиллагсадтайгаа байнга маргалдаж, хурал дээр уурлах болсон. Менежер нь \"зан нь муу\" гэж үзэж байна.",
  approach:[
    {t:"👂 Идэвхтэй сонсох (active listening)",ok:true,r:"Сараа: \"Миний саналыг хэн ч сонсдоггүй…\" Нүд нь улайв."},
    {t:"📧 Ажлын чатыг шалгах",ok:true,r:"Чатад түүний мессежүүд хариугүй үлдсэн нь харагдана."},
    {t:"⚖ Шууд буруутгах",ok:false,r:"Буруутгах нь хамгаалалтын хариу урвал үүсгэнэ. Итгэл буурлаа."}
  ],
  spots:[
    {e:"💬",x:28,y:55,l:"Чат",real:true,c:"Багийн чатад Сарааны 12 санал хариугүй үлдсэн."},
    {e:"📊",x:70,y:28,l:"Илтгэл",real:true,c:"Түүний бэлтгэсэн илтгэлийг өөр хүний нэрээр танилцуулжээ."},
    {e:"🗒",x:50,y:72,l:"Наалт",real:true,c:"\"Би энд үнэлэгддэггүй\" гэж бичсэн наалт."},
    {e:"🎧",x:84,y:62,l:"Чихэвч",real:true,c:"Хурлын үеэр чихэвч зүүж, өөрийгөө тусгаарладаг."},
    {e:"🪴",x:12,y:66,l:"Ургамал",real:false,c:"Ширээн дээрх ургамал — хэрэгт хамаагүй."}
  ],
  causes:[
    {t:"Үнэлэгдэхгүй, сонсогдохгүй байгаагаас үүдсэн бухимдал",ok:true},
    {t:"Төрөлхийн түрэмгий зан",ok:false},{t:"Цалин бага",ok:false},{t:"Гэрийн асуудал",ok:false}
  ],
  decisions:[
    {t:"\"Би\"-мэдэгдэл ашиглан ярилцах уулзалт зохион байгуулж, оруулсан хувь нэмрийг нь хүлээн зөвшөөрөх",ok:true,
     f:"Зөв! Ассертив харилцаа ба хүлээн зөвшөөрөлт нь зөрчлийг намжаана."},
    {t:"Өөр хэлтэс рүү шилжүүлэх",ok:false,f:"Асуудлын шалтгаан шийдэгдэхгүй, зүгээр л зайлсхийж байна."},
    {t:"Анхааруулга өгөх",ok:false,f:"Шийтгэл нь бухимдлыг нэмэгдүүлнэ."}
  ]
 },
 {
  id:"CASE 03", title:"Багийн ажиллагаа", name:"\"Нова\" стартап баг", avatar:"👥",
  tags:["5 ГИШҮҮН","ТӨСӨЛ","ДЕДЛАЙН"], mood:40,
  intro:"Таван хүнтэй баг төслөө хугацаандаа дуусгаж чадахгүй байна. Хоёр нь бүх ажлыг хийж, бусад нь идэвхгүй.",
  approach:[
    {t:"🤝 Гишүүн бүртэй тусад нь ярилцах",ok:true,r:"Ихэнх нь \"Би юу хийхээ мэдэхгүй байна\" гэж хэлэв."},
    {t:"🗂 Даалгаврын самбарыг шалгах",ok:true,r:"Самбар дээр үүрэг хуваарилалт огт байхгүй."},
    {t:"📢 Бүгдийг нь загнах",ok:false,r:"Багийн уур амьсгал улам муудлаа."}
  ],
  spots:[
    {e:"🗂",x:65,y:26,l:"Самбар",real:true,c:"Даалгаврууд хэнд ч оноогоогүй."},
    {e:"💻",x:35,y:58,l:"Зөөврийн",real:true,c:"Хоёр гишүүн 40+ commit, бусад нь 0–2."},
    {e:"📄",x:52,y:74,l:"Хурлын тэмдэглэл",real:true,c:"Хурал бүр зорилгогүй, шийдвэргүй дууссан."},
    {e:"😴",x:84,y:60,l:"Гишүүн",real:true,c:"\"Хэн нэг нь хийчихнэ\" — social loafing."},
    {e:"🍕",x:15,y:64,l:"Пицца",real:false,c:"Оройн хоол — хэрэгт хамаагүй."}
  ],
  causes:[
    {t:"Үүрэг тодорхойгүйгээс үүдсэн social loafing (нийгмийн залхуурал)",ok:true},
    {t:"Гишүүд чадваргүй",ok:false},{t:"Удирдагч хэт хатуу",ok:false},{t:"Төсөл хэт амархан",ok:false}
  ],
  decisions:[
    {t:"Хүн бүрт тодорхой үүрэг, хариуцлага оноож, долоо хоног бүр явцаа хуваалцах",ok:true,
     f:"Зөв! Хувь хүний оролцоо харагдах үед social loafing буурдаг."},
    {t:"Идэвхтэй хоёрт бүх ажлыг үлдээх",ok:false,f:"Тэд burnout болох эрсдэлтэй."},
    {t:"Багийг тараах",ok:false,f:"Асуудлыг шийдэхийн оронд зугтаж байна."}
  ]
 },
 {
  id:"FINAL CASE", title:"Нууц хэрэг", name:"Хэн бэ? — Нууцлаг үйлчлүүлэгч", avatar:"🕵",
  tags:["НУУЦ","ТАЙЛБАРГҮЙ","FINAL"], mood:20,
  intro:"Нэгэн шилдэг сурагч гэнэт олон нийтийн өмнө үг хэлэх тэмцээнээс татгалзаж, сургуульдаа ч ирэхээ больжээ. Хэн ч шалтгааныг нь мэдэхгүй…",
  approach:[
    {t:"🫶 Аюулгүй, шүүмжлэлгүй орчин бүрдүүлж ярилцах",ok:true,r:"\"Тэр өдөр… бүгд над руу харж инээсэн.\" гэж шивнэв."},
    {t:"📹 Тэмцээний бичлэгийг үзэх",ok:true,r:"Өмнөх тэмцээн дээр микрофон унтарч, танхимынхан инээсэн."},
    {t:"🏃 Шууд тэмцээнд оролцуулахаар шахах",ok:false,r:"Шахалт нь айдсыг улам хүчтэй болгоно."}
  ],
  spots:[
    {e:"🏆",x:72,y:26,l:"Цом",real:false,c:"Өмнөх олон шагнал — чадвар нь асуудал биш."},
    {e:"📓",x:35,y:70,l:"Өдрийн тэмдэглэл",real:true,c:"\"Дахиад инээлгэх вий гэхээс зүрх хүчтэй цохилж байна.\""},
    {e:"📱",x:55,y:56,l:"Утас",real:true,c:"Тэмцээний инээдтэй видео сошиалд тархсан."},
    {e:"🛏",x:15,y:66,l:"Ор",real:true,c:"Өглөө бүр гэдэс өвдөж, сургууль явахгүй гэдэг — айдсын биеийн шинж."},
    {e:"🎤",x:86,y:62,l:"Микрофон",real:true,c:"Микрофоныг шүүгээнд нууж хийсэн — зайлсхийх зан."}
  ],
  causes:[
    {t:"Гутамшигт туршлагаас үүдсэн олны өмнө ярих айдас ба зайлсхийх зан",ok:true},
    {t:"Сурлага сонирхохоо больсон",ok:false},{t:"Эцэг эх нь хориглосон",ok:false},{t:"Ажил хийж эхэлсэн",ok:false}
  ],
  decisions:[
    {t:"Айдсыг нь хүлээн зөвшөөрч, жижиг алхмуудаар (2–3 найзын өмнө → анги → тайз) аажмаар дадлагажуулах, сэтгэл зүйчтэй хамтрах",ok:true,
     f:"Зөв! Аажмаар дасгах (gradual exposure) ба дэмжлэг нь айдсыг бууруулах үр дүнтэй арга."},
    {t:"\"Айх юм байхгүй\" гэж хэлээд тайз руу түлхэх",ok:false,f:"Мэдрэмжийг нь үгүйсгэж, айдсыг гүнзгийрүүлнэ."},
    {t:"Бүх тэмцээнээс бүрмөсөн татгалзуулах",ok:false,f:"Зайлсхийлт айдсыг бататгадаг."}
  ]
 }
];

// ================= ТӨЛӨВ =================
const $ = s => document.querySelector(s);
let ci = 0, phase = 0, score = 0, found = [], caseScore = 0, trust = 30, log = [];
const NEED = 3; // шаардлагатай жинхэнэ сэжүүр

function toast(m){ const t=$("#toast"); t.textContent=m; t.classList.add("show"); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),1800); }
function add(n){ score+=n; caseScore+=n; $("#score").textContent=score; if(n) toast((n>0?"+":"")+n+" оноо"); }
function setTrust(v){ trust=Math.max(5,Math.min(100,v)); $("#trust").style.width=trust+"%"; }
function setMood(v){ $("#mood").style.width=v+"%"; }
function setPhase(p){
  phase=p;
  document.querySelectorAll(".step").forEach((s,i)=>{ s.className="step"+(i<p?" done":i===p?" active":""); });
  $("#room").classList.toggle("locked", p!==1);
}
function say(html){ $("#dialog").innerHTML=html; }
function buttons(list){
  const b=$("#btns"); b.innerHTML="";
  list.forEach(o=>{ const el=document.createElement("button"); el.className="btn"+(o.main?" main":""); el.innerHTML=o.t; el.onclick=()=>o.fn(el); b.appendChild(el); });
}
const shuffle=a=>[...a].sort(()=>Math.random()-.5);
const realCount=()=>found.filter(i=>CASES[ci].spots[i].real).length;

// ================= 1. ХЭРЭГ НЭЭХ =================
function openCase(){
  const c=CASES[ci]; found=[]; caseScore=0; setTrust(30); setMood(c.mood);
  $("#caseNo").textContent=`${ci+1} / ${CASES.length}`;
  $("#avatar").textContent=c.avatar; $("#pName").textContent=c.name;
  $("#pTags").innerHTML=c.tags.map(t=>`<span>${t}</span>`).join("");
  $("#caseText").innerHTML=`<b>${c.id} — ${c.title}</b><br>${c.intro}`;
  $("#roomTitle").textContent=`${c.id} · Хэргийн газар`;
  $("#clues").innerHTML='<li class="empty">Одоогоор сэжүүр алга…</li>';
  renderSpots(); updClue(); setPhase(0);
  say(`📁 <b>${c.id}: ${c.title}</b> — Шинэ хэрэг ирлээ. Эхлээд хүнтэйгээ яаж танилцах вэ?`);
  let used=0;
  buttons(c.approach.map(a=>({t:a.t, fn:el=>{
    if(el.disabled) return;
    el.disabled=true; el.classList.add(a.ok?"ok":"bad");
    if(a.ok){ add(50); setTrust(trust+25); } else { add(-30); setTrust(trust-15); }
    say(a.r); used++;
    if(!document.querySelector("#btns .next")){
      const n=document.createElement("button"); n.className="btn main next"; n.textContent="🔍 Сэжүүр цуглуулж эхлэх ▶";
      n.onclick=collect; $("#btns").appendChild(n);
    }
  }})));
}

// ================= 2. СЭЖҮҮР =================
function renderSpots(){
  $("#hotspots").innerHTML=CASES[ci].spots.map((s,i)=>
    `<div class="spot" data-i="${i}" style="left:${s.x}%;top:${s.y}%">${s.e}<span class="lbl">${s.l}</span></div>`).join("");
  document.querySelectorAll(".spot").forEach(el=>el.onclick=()=>inspect(+el.dataset.i, el));
}
function inspect(i, el){
  if(phase!==1 || found.includes(i)) return;
  const s=CASES[ci].spots[i]; found.push(i); el.classList.add("found");
  const ul=$("#clues"); if(ul.querySelector(".empty")) ul.innerHTML="";
  ul.insertAdjacentHTML("beforeend",`<li class="${s.real?"":"herring"}">${s.e} ${s.c}</li>`);
  add(s.real?40:5); updClue();
  say(s.real?`🔎 Чухал сэжүүр олдлоо: <b>${s.l}</b>`:`🤔 <b>${s.l}</b> — хэрэгтэй шууд хамааралгүй бололтой.`);
  if(realCount()>=NEED) showAnalyze();
}
function updClue(){ const t=CASES[ci].spots.filter(s=>s.real).length; $("#clueCount").textContent=`${realCount()} / ${t}`; }
function collect(){
  setPhase(1);
  say(`🔍 Өрөөнд байгаа объектуудыг судал. Дор хаяж <b>${NEED}</b> чухал сэжүүр ол.`);
  buttons([{t:"💡 Зөвлөгөө (−20)", fn:()=>{
    const i=CASES[ci].spots.findIndex((s,k)=>s.real&&!found.includes(k));
    if(i<0) return; add(-20);
    const el=document.querySelector(`.spot[data-i="${i}"]`); el.style.transform="scale(1.4)"; setTimeout(()=>el.style.transform="",900);
  }}]);
}
function showAnalyze(){
  if(document.querySelector("#btns .go")) return;
  const n=document.createElement("button"); n.className="btn main go"; n.textContent="🧩 Шалтгааныг шинжлэх ▶";
  n.onclick=analyze; $("#btns").appendChild(n);
}

// ================= 3. ШАЛТГААН =================
function analyze(){
  setPhase(2);
  say("🧠 Цуглуулсан сэжүүр дээрээ үндэслээд <b>асуудлын жинхэнэ шалтгаан</b> юу вэ?");
  let tries=0;
  buttons(shuffle(CASES[ci].causes).map(c=>({t:c.t, fn:el=>{
    if(el.disabled) return;
    if(c.ok){
      el.classList.add("ok"); add(tries===0?150:60); setMood(CASES[ci].mood+20);
      document.querySelectorAll("#btns .btn").forEach(b=>b.disabled=true);
      say(`✅ Зөв дүгнэлт: <b>${c.t}</b>`);
      setTimeout(decide,1300);
    } else { el.classList.add("bad"); el.disabled=true; tries++; add(-30); say("❌ Сэжүүрүүд үүнийг баталгаажуулахгүй байна. Дахин бод."); }
  }})));
}

// ================= 4. ШИЙДВЭР =================
function decide(){
  setPhase(3);
  say("🤝 Одоо энэ хүнд <b>хэрхэн туслах</b> вэ?");
  let tries=0;
  buttons(shuffle(CASES[ci].decisions).map(d=>({t:d.t, fn:el=>{
    if(el.disabled) return;
    if(d.ok){
      el.classList.add("ok"); add(tries===0?200:80); setTrust(100); setMood(85);
      document.querySelectorAll("#btns .btn").forEach(b=>b.disabled=true);
      say("✅ "+d.f); setTimeout(()=>closeCase(tries),1600);
    } else { el.classList.add("bad"); el.disabled=true; tries++; add(-40); setTrust(trust-15); say("⚠ "+d.f); }
  }})));
}

// ================= 5. ДУУСГАХ =================
function closeCase(mistakes){
  setPhase(4);
  const c=CASES[ci], stars=mistakes===0&&realCount()>=4?"⭐⭐⭐":mistakes<=1?"⭐⭐":"⭐";
  $("#avatar").textContent="😊";
  log.unshift({n:`${c.id} — ${c.title}`, clues:`${realCount()}/${c.spots.filter(s=>s.real).length}`, s:caseScore, r:stars});
  renderLog();
  const last=ci===CASES.length-1;
  say(`🎉 <b>Хэрэг хаагдлаа!</b> ${c.name.split(",")[0]} одоо илүү дээр болсон. Энэ хэрэгт: <b>${caseScore}</b> оноо · ${stars}`);
  buttons([{t:last?"🏁 Эцсийн дүн харах":"📁 Дараагийн хэрэг ▶", main:true, fn:()=>{ if(last) finale(); else { ci++; openCase(); } }}]);
}
function renderLog(){
  $("#log").innerHTML=log.map(l=>`<div class="row"><span>${l.n}</span><span>${l.clues}</span>
    <span><i class="gain ${l.s<0?"neg":""}">${l.s>=0?"↑":"↓"} ${l.s}</i></span><span>${l.r}</span></div>`).join("");
}
function finale(){
  const best=+(localStorage.getItem("md_best")||0); if(score>best) localStorage.setItem("md_best",score);
  const rank=score>=1600?"Мастер мөрдөгч 🏆":score>=1200?"Ахлах мөрдөгч 🎖":score>=800?"Мөрдөгч 🔎":"Дадлагажигч 🌱";
  $("#avatar").textContent="🕵"; $("#pName").textContent="Чи — "+rank;
  $("#caseText").innerHTML=`Нийт оноо: <b>${score}</b><br>Өмнөх дээд: <b>${Math.max(best,score)}</b><br><br>Сэтгэл судлал нь хүнийг шүүх биш, ойлгож туслах шинжлэх ухаан юм.`;
  say(`🏁 <b>Бүх хэрэг шийдэгдлээ!</b> Таны цол: <b>${rank}</b>`);
  buttons([{t:"🔄 Дахин тоглох", main:true, fn:()=>{ ci=0; score=0; log=[]; $("#score").textContent=0; renderLog(); openCase(); }}]);
}

openCase();
