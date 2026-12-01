// ===== Хуудас нээгдэх бүрт эхнээс нь эхлүүлэх =====
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
window.scrollTo(0, 0);
window.addEventListener("pageshow", e => { if (e.persisted) location.reload(); });
["psy_best","psy_hist","md_best"].forEach(k => localStorage.removeItem(k));

// ===== Өгөгдөл =====
const QUIZ = [
  {q:"Маслоугийн хэрэгцээний шатлалын хамгийн дээд түвшин аль нь вэ?",a:["Аюулгүй байдал","Өөрийгөө илэрхийлэх (self-actualization)","Хүндлэл","Харьяалал"],c:1,e:"Маслоу: физиологи → аюулгүй байдал → харьяалал → хүндлэл → өөрийгөө илэрхийлэх."},
  {q:"Холландын RIASEC онолд 'S' үсэг юуг илэрхийлдэг вэ?",a:["Science","Social — нийгмийн","Strong","Stable"],c:1,e:"S = Social: хүмүүст туслах, сургах, халамжлах сонирхол."},
  {q:"Ажлын байрны 'burnout' буюу сэтгэлзүйн ядаргааны гол шинж аль нь вэ?",a:["Хэт их урам зориг","Сэтгэл хөдлөлийн туйлдал, хөндийрөл","Цалин нэмэгдэх","Ажлаа сольсон байх"],c:1,e:"Маслачийн загвар: туйлдал, хөндийрөл (цинизм), бүтээмж буурах."},
  {q:"Гардналын олон төрлийн оюун ухааны онолд аль нь БАГТДАГГҮЙ вэ?",a:["Хөгжмийн","Хүмүүс хоорондын","Санхүүгийн","Байгалийн"],c:2,e:"Гардналын жагсаалтад 'санхүүгийн оюун' гэж байхгүй."},
  {q:"Big Five зан чанарын загварт аль нь багтдаг вэ?",a:["Ухамсартай байдал (Conscientiousness)","Ухаалаг байдал","Аз жаргал","Эрх мэдэл"],c:0,e:"OCEAN: Нээлттэй, Ухамсартай, Экстраверт, Эелдэг, Невротизм."},
  {q:"Дотоод сэдэл (intrinsic motivation) гэж юу вэ?",a:["Шагнал авахын тулд ажиллах","Үйл ажиллагаанаас өөрөөс нь таашаал авах","Шийтгэлээс айх","Бусдыг дуурайх"],c:1,e:"Дэси ба Райаны онол: дотоод сэдэл нь сонирхол, таашаалаас үүднэ."},
  {q:"'Flow' буюу урсгалын төлөвийн онолыг хэн дэвшүүлсэн бэ?",a:["Фрейд","Чиксентмихайи","Пиаже","Скиннер"],c:1,e:"Михай Чиксентмихайи — ур чадвар ба сорилт тэнцвэртэй үед flow үүснэ."},
  {q:"Эмпати гэдэг нь…",a:["Бусдыг өрөвдөх","Бусдын мэдрэмжийг ойлгож, мэдрэх чадвар","Өөрийгөө хамгаалах","Шүүмжлэх"],c:1,e:"Эмпати = бусдын байр сууринаас мэдрэх, ойлгох."},
  {q:"Сэтгэл хөдлөлийн оюун ухаан (EQ)-ийг түгээн дэлгэрүүлсэн хүн хэн бэ?",a:["Даниел Гоулман","Карл Юнг","Иван Павлов","Альберт Бандура"],c:0,e:"Гоулман 1995 онд 'Emotional Intelligence' номоо гаргасан."},
  {q:"Сургуулийн сэтгэл зүйч ихэвчлэн юу хийдэг вэ?",a:["Барилга төлөвлөх","Сурагчдын сурлага, сэтгэл зүйн байдлыг үнэлж дэмжих","Эм бичих","Шүүх хурал удирдах"],c:1,e:"Сургуулийн сэтгэл зүйч сурагч, багш, эцэг эхтэй хамтран ажилладаг."},
  {q:"Бандурагийн 'self-efficacy' гэдэг нь юу вэ?",a:["Өөрийн чадварт итгэх итгэл","Өөртөө хайргүй байх","Бусдад найдах","Санамж"],c:0,e:"Өөрийн чадвараар зорилгодоо хүрнэ гэсэн итгэл."},
  {q:"Карл Юнгийн онолоос үүссэн мэргэжил сонголтод түгээмэл хэрэглэдэг тест аль нь?",a:["IQ тест","MBTI","Роршах","ЭЕШ"],c:1,e:"MBTI нь Юнгийн сэтгэлзүйн төрлүүд дээр суурилсан."}
];

const TYPES = {
  R:{n:"Бодит (Realistic)",j:["Инженер","Механик","Тогооч","Барилгачин","Нисгэгч"]},
  I:{n:"Судлаач (Investigative)",j:["Эрдэмтэн","Эмч","Программист","Сэтгэл судлаач-судлаач","Дата аналист"]},
  A:{n:"Уран бүтээлч (Artistic)",j:["Дизайнер","Зохиолч","Хөгжимчин","Архитектор","Жүжигчин"]},
  S:{n:"Нийгмийн (Social)",j:["Багш","Сэтгэл зүйч","Сувилагч","Нийгмийн ажилтан","Зөвлөх"]},
  E:{n:"Санаачлагч (Enterprising)",j:["Менежер","Бизнес эрхлэгч","Хуульч","Маркетер","Улс төрч"]},
  C:{n:"Уламжлалт (Conventional)",j:["Нягтлан","Банкир","Аудитор","Архивч","Логистикч"]}
};
const CAREER = [
  {q:"Чөлөөт цагаараа юу хийх дуртай вэ?",a:[["Ямар нэг юм засах, угсрах","R"],["Шинжлэх ухааны видео үзэх","I"],["Зурах, хөгжим тоглох","A"],["Найзуудтайгаа ярилцах","S"]]},
  {q:"Багийн ажилд та ихэвчлэн ямар үүрэгтэй вэ?",a:[["Удирдагч","E"],["Төлөвлөгөө, хуваарь гаргагч","C"],["Шинэ санаа гаргагч","A"],["Бусдыг дэмжигч","S"]]},
  {q:"Аль хичээлд хамгийн их дуртай вэ?",a:[["Физик, технологи","R"],["Биологи, математик","I"],["Уран зохиол, урлаг","A"],["Эдийн засаг","E"]]},
  {q:"Ямар орчинд ажиллахыг хүсэх вэ?",a:[["Лаборатори","I"],["Оффис, эмх цэгцтэй","C"],["Хүмүүсийн дунд","S"],["Гадаа, талбай дээр","R"]]},
  {q:"Найз чинь асуудалтай болбол та…",a:[["Сонсож, тайвшруулна","S"],["Шалтгааныг нь задлан шинжилнэ","I"],["Шууд шийдэл санал болгоно","E"],["Алхам алхмаар төлөвлөгөө гаргана","C"]]},
  {q:"Аль нь таныг илүү урамшуулдаг вэ?",a:[["Өвөрмөц бүтээл туурвих","A"],["Өндөр орлого, амжилт","E"],["Гараараа бодит зүйл бүтээх","R"],["Бусдад туслах","S"]]},
  {q:"Excel хүснэгт бөглөх нь танд…",a:[["Тааламжтай, тайвшруулдаг","C"],["Өгөгдөл шинжлэхэд хэрэгтэй","I"],["Уйтгартай","A"],["Хэн нэгэнд даатгана","E"]]},
  {q:"Ирээдүйд та хэн гэж дурсагдахыг хүсэх вэ?",a:[["Нээлт хийсэн хүн","I"],["Олон хүний амьдралыг өөрчилсөн","S"],["Агуу компани байгуулсан","E"],["Гайхалтай уран бүтээлч","A"]]},
  {q:"Шинэ гар утас авбал эхлээд…",a:[["Задалж дотор нь үзнэ","R"],["Тохиргоог эмх цэгцтэй болгоно","C"],["Ханын зураг, дизайныг өөрчилнө","A"],["Найзууддаа үзүүлнэ","S"]]},
  {q:"Шийдвэр гаргахдаа та…",a:[["Баримт, өгөгдөлд тулгуурлана","I"],["Дүрэм журмыг баримтална","C"],["Эрсдэл хүлээж зоригтой шийднэ","E"],["Бусдын санаа бодлыг харгалзана","S"]]},
  {q:"Аль ажлыг сонгох вэ?",a:[["Робот угсрах","R"],["Кино найруулах","A"],["Борлуулалтын баг удирдах","E"],["Төсөв хянах","C"]]},
  {q:"Таны хамгийн хүчтэй тал?",a:[["Гар урлал, техник","R"],["Логик сэтгэлгээ","I"],["Харилцааны чадвар","S"],["Нарийвчлал, эмх цэгц","C"]]}
];

// ===== Төлөв =====
const $ = s => document.querySelector(s);
const stage = $("#stage");
let mode = "quiz", idx = 0, score = 0, streak = 0, points = [], timer = null, tLeft = 0, list = [], riasec = {};
let best = +(localStorage.getItem("psy_best") || 0);
let history = JSON.parse(localStorage.getItem("psy_hist") || "[]");
$("#best").textContent = best.toLocaleString();

const shuffle = a => a.map(v => [Math.random(), v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const setStats = () => { $("#score").textContent = score.toLocaleString(); $("#streak").textContent = streak; };

function intro(){
  clearInterval(timer);
  idx = 0; score = 0; streak = 0; points = []; riasec = {R:0,I:0,A:0,S:0,E:0,C:0};
  setStats(); drawChart();
  const isQ = mode === "quiz";
  $("#panelTitle").textContent = isQ ? "Сэтгэл судлалын мэдлэгийн сорил" : "Таны мэргэжлийн профайл (RIASEC)";
  $("#progress").textContent = `0 / ${isQ ? 10 : CAREER.length}`;
  stage.innerHTML = `<div class="center">
    <h3>${isQ ? "🧠 Мэдлэгийн сорил" : "🧭 Мэргэжил тодорхойлогч"}</h3>
    <p>${isQ ? "10 асуулт · 15 секунд · хурдан хариулбал бонус" : "12 асуулт · зөв, буруу хариулт байхгүй"}</p>
    <button class="btn" id="startBtn">ЭХЛЭХ ▶</button></div>`;
  $("#startBtn").onclick = () => { list = isQ ? shuffle(QUIZ).slice(0,10) : CAREER; next(); };
}

function next(){
  if (idx >= list.length) return mode === "quiz" ? endQuiz() : endCareer();
  const item = list[idx];
  $("#progress").textContent = `${idx+1} / ${list.length}`;
  const isQ = mode === "quiz";
  stage.innerHTML = `
    <div class="q-meta"><span>Асуулт ${idx+1}</span><span id="tlabel">${isQ ? "15.0с" : ""}</span></div>
    ${isQ ? '<div class="timer"><i id="tbar" style="width:100%"></i></div>' : ""}
    <div class="question">${item.q}</div>
    <div class="answers">${item.a.map((x,i)=>`<button class="ans" data-i="${i}">${String.fromCharCode(65+i)}. ${isQ?x:x[0]}</button>`).join("")}</div>
    <div class="explain" id="explain"></div>`;
  stage.querySelectorAll(".ans").forEach(b => b.onclick = () => isQ ? answerQuiz(+b.dataset.i) : answerCareer(+b.dataset.i));
  if (isQ){
    tLeft = 15; clearInterval(timer);
    timer = setInterval(() => {
      tLeft -= .1;
      $("#tbar").style.width = (tLeft/15*100)+"%";
      $("#tlabel").textContent = Math.max(0,tLeft).toFixed(1)+"с";
      if (tLeft <= 0) answerQuiz(-1);
    }, 100);
  }
}

function answerQuiz(i){
  clearInterval(timer);
  const item = list[idx], btns = stage.querySelectorAll(".ans");
  btns.forEach(b => b.disabled = true);
  btns[item.c].classList.add("ok");
  if (i === item.c){
    streak++;
    const gain = 100 + Math.round(tLeft*20) + (streak-1)*25;
    score += gain;
    $("#explain").innerHTML = `✅ <b>+${gain}</b> оноо · ${item.e}`;
  } else {
    if (i >= 0) btns[i].classList.add("bad");
    streak = 0;
    $("#explain").innerHTML = `${i<0?"⏰ Хугацаа дууслаа.":"❌ Буруу."} ${item.e}`;
  }
  points.push(score); setStats(); drawChart();
  idx++; setTimeout(next, 1800);
}

function answerCareer(i){
  const t = list[idx].a[i][1];
  riasec[t]++; score += 50; points.push(riasec[t]);
  setStats(); drawChart();
  stage.querySelectorAll(".ans")[i].classList.add("ok");
  idx++; setTimeout(next, 350);
}

function endQuiz(){
  const correct = points.reduce((c,p,i)=> c + (p > (points[i-1]||0) ? 1:0), 0);
  const isBest = score > best;
  if (isBest){ best = score; localStorage.setItem("psy_best", best); $("#best").textContent = best.toLocaleString(); }
  const rank = correct>=9?"Сэтгэл судлалын мэргэжилтэн 🏆":correct>=6?"Ахисан түвшний суралцагч 🎓":correct>=3?"Сонирхогч 📘":"Эхлэгч 🌱";
  saveHistory("Мэдлэгийн сорил", score, rank);
  stage.innerHTML = `<div class="center">
    <h3>${isBest?"🔥 Шинэ дээд амжилт!":"Тоглолт дууслаа"}</h3>
    <span class="tooltip">Зөв хариулт: <b>${correct} / ${list.length}</b></span>
    <span class="tooltip">Нийт оноо: <b>${score.toLocaleString()}</b></span>
    <p style="margin-top:12px">Түвшин: <b style="color:#fff">${rank}</b></p>
    <button class="btn" id="again">ДАХИН ТОГЛОХ</button></div>`;
  $("#again").onclick = intro;
}

function endCareer(){
  const sorted = Object.entries(riasec).sort((a,b)=>b[1]-a[1]);
  const max = sorted[0][1] || 1, top = sorted[0][0], second = sorted[1][0];
  saveHistory("Мэргэжлийн тест", score, TYPES[top].n.split(" ")[0]);
  stage.innerHTML = `
    <div class="q-meta"><span>Таны RIASEC код: <b style="color:#fff">${top}${second}${sorted[2][0]}</b></span></div>
    <div class="question">Таны давамгай төрөл: <span style="color:var(--green)">${TYPES[top].n}</span></div>
    <div class="bars">${sorted.map(([k,v],i)=>`
      <div class="bar ${i===0?"top":""}"><span>${TYPES[k].n}</span><div class="track"><div class="fill" data-w="${v/max*100}"></div></div><span>${v}</span></div>`).join("")}
    </div>
    <p style="color:var(--mut);margin-top:16px;font-size:14px">Танд тохирох мэргэжлүүд:</p>
    <div class="jobs">${[...TYPES[top].j, ...TYPES[second].j.slice(0,3)].map(j=>`<span>${j}</span>`).join("")}</div>
    <button class="btn" id="again">ДАХИН ӨГӨХ</button>`;
  requestAnimationFrame(()=>stage.querySelectorAll(".fill").forEach(f=>f.style.width=f.dataset.w+"%"));
  $("#again").onclick = intro;
}

function saveHistory(name, s, res){
  const prev = history[0] ? history[0].s : 0;
  history.unshift({name, s, res, gain: s - prev, date: new Date().toLocaleString("mn-MN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})});
  history = history.slice(0,8);
  localStorage.setItem("psy_hist", JSON.stringify(history));
  renderHistory();
}

function renderHistory(){
  const el = $("#history");
  if (!history.length){ el.innerHTML = '<div class="empty">Одоогоор тоглолт алга. Эхний тоглолтоо эхлүүлээрэй!</div>'; return; }
  el.innerHTML = history.map((h,i)=>{
    const prev = history[i+1] ? history[i+1].s : 0;
    const pct = prev ? ((h.s-prev)/prev*100).toFixed(1) : "—";
    const neg = h.s < prev;
    return `<div class="row"><span>${h.name} <small style="color:var(--mut)">· ${h.date}</small></span>
      <span>${h.s.toLocaleString()}</span>
      <span>${Math.abs(h.s-prev).toLocaleString()} <i class="gain ${neg?"neg":""}">${neg?"↓":"↑"} ${pct}${pct==="—"?"":"%"}</i></span>
      <span>${h.res}</span></div>`;
  }).join("");
}

// Steam-маягийн ногоон/улаан график
function drawChart(){
  const svg = $("#chart"), W = 1000, H = 110;
  const data = points.length ? [0, ...points] : [0,0];
  const max = Math.max(...data, 1);
  const step = W / (data.length - 1);
  const avg = data.reduce((a,b)=>a+b,0)/data.length;
  const y = v => H - 12 - (v/max)*(H-24);
  let segs = "";
  for (let i=1;i<data.length;i++){
    const up = data[i] >= data[i-1];
    segs += `<line x1="${(i-1)*step}" y1="${y(data[i-1])}" x2="${i*step}" y2="${y(data[i])}" stroke="${up?"#4be37a":"#ff2d55"}" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  const dots = data.map((v,i)=>`<circle cx="${i*step}" cy="${y(v)}" r="3" fill="#fff"/>`).join("");
  svg.innerHTML = `<line x1="0" x2="${W}" y1="${y(avg)}" y2="${y(avg)}" stroke="#8f88a6" stroke-dasharray="3 5"/>${segs}${dots}`;
  $("#chartLabels").innerHTML = data.slice(1).map((_,i)=>`<span>${i+1}</span>`).join("") || "<span>График тоглолт эхлэхэд гарна</span>";
}

// ===== Үйлдлүүд =====
document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  t.classList.add("active"); mode = t.dataset.mode; intro();
});
$("#resetBtn").onclick = () => { if (confirm("Түүх болон дээд оноог устгах уу?")){ localStorage.clear(); history=[]; best=0; $("#best").textContent="0"; renderHistory(); intro(); } };
$("#favBtn").onclick = e => { e.target.classList.toggle("on"); e.target.textContent = e.target.classList.contains("on") ? "♥ ДУРТАЙД НЭМСЭН" : "♡ ДУРТАЙД НЭМЭХ"; };
$("#howBtn").onclick = () => $("#modal").classList.remove("hidden");
$("#closeModal").onclick = () => $("#modal").classList.add("hidden");

renderHistory(); intro();

// ===== Тоглоом эхлүүлэх цонх =====
$("#startGames").onclick = () => $("#hub").classList.remove("hidden");
$("#hubClose").onclick = () => $("#hub").classList.add("hidden");
document.querySelectorAll(".game-card").forEach(c => c.onclick = () => {
  const g = c.dataset.go;
  if (g === "detective") { location.href = "detective.html"; return; }
  $("#hub").classList.add("hidden");
  document.querySelector(`.tab[data-mode="${g}"]`).click();
  document.querySelector(".panel").scrollIntoView({behavior:"smooth"});
});
