/* Codex Arbatel — app.js
   Self-contained offline-first PWA for Cloudflare Pages (static hosting).

   Notes:
   - All content is a paraphrase. No verbatim quotations from Arbatel.
   - Study-only. No ritual / conjuration instructions.
*/

const APP_VERSION = "1.1.0";
const STORAGE_KEY = "arbatel_state_v1";

const APHORISMS = [
  {
    id: 0,
    title: "De Magia Bona",
    subtitle: "Магия как мудрость, а не приём",
    core: "Истинная магия мыслится как познание Бога через порядок природы — без мании контроля и без эксплуатации.",
    parallels: [
      "Парацельс: магия как высшая мудрость, стоящая над техникой и ремеслом.",
      "Джон Ди: теургическая установка — знание как богословие, а не «трюк»."
    ],
    meditatio: "Какое знание о мире делает тебя более полезным и более смиренным одновременно?"
  },
  {
    id: 1,
    title: "Vita Pura",
    subtitle: "Чистота жизни важнее ритуала",
    core: "Дисциплина, умеренность и внутренняя честность ставятся выше внешних форм. Нечистая цель делает любое знание ядом.",
    parallels: [
      "Парацельс: врачебная сила связана с нравственной ясностью и ответственностью.",
      "Ди: подготовка через молитву/пост как этическая рамка исследования."
    ],
    meditatio: "Какая одна привычка сегодня уменьшит хаос и усилит ясность?"
  },
  {
    id: 2,
    title: "Vocatio",
    subtitle: "Познай своё призвание",
    core: "Путь знания начинается с трезвого понимания своего дара и места: не всё всем, но каждому — своё дело.",
    parallels: [
      "Парацельс: «сигнатуры» — склонности и соответствия в человеке и мире.",
      "Ди: соединял математику, навигацию и космологию как личное призвание."
    ],
    meditatio: "Где твой настоящий рычаг — навык, который приносит пользу быстрее всего?"
  },
  {
    id: 3,
    title: "Ordo",
    subtitle: "Работа через порядок, не хаос",
    core: "Мир — не случайность, а иерархия причин. Действие тем сильнее, чем точнее оно вписано в порядок.",
    parallels: [
      "Парацельс: макрокосм/микрокосм — соответствие уровней.",
      "Ди: иерархии и «таблицы» как попытка картографировать порядок."
    ],
    meditatio: "Какая структура (расписание, чек‑лист, ритуал внимания) удержит твою цель?"
  },
  {
    id: 4,
    title: "Necessitas",
    subtitle: "Не вмешивайся без необходимости",
    core: "Вмешательство оправдано только благом и необходимостью. Любопытство ради власти — путь к деградации.",
    parallels: [
      "Парацельс: критика магии ради выгоды/тщеславия.",
      "Ди: стремление к знанию с общественной пользой (навигация, государство, наука)."
    ],
    meditatio: "Что ты сегодня можешь не делать — и этим улучшить результат?"
  },
  {
    id: 5,
    title: "Septem Sphaerae",
    subtitle: "Семь сфер как карта принципов",
    core: "«Планетарные силы» понимаются как язык для описания качеств и функций природы (внимание, мера, воля, труд…).",
    parallels: [
      "Парацельс: астрологические соответствия как модель, а не суеверие ради суеверия.",
      "Ди: гармония сфер как метафизическая архитектура знания."
    ],
    meditatio: "Какой принцип тебе сейчас нужен: ясность (Mercurius), мера (Venus), решимость (Mars) или труд (Saturnus)?"
  },
  {
    id: 6,
    title: "Gradatim",
    subtitle: "Знание раскрывается по мере зрелости",
    core: "Тайное — это не запрет ради запрета, а защита от преждевременного применения. Рост — ступенчатый.",
    parallels: [
      "Парацельс: «не всё для всех» — знание требует ремесла и характера.",
      "Ди: длительная подготовка и протоколирование как барьер от самообмана."
    ],
    meditatio: "Какую следующую «малую ступень» ты можешь сделать за 20 минут?"
  },
  {
    id: 7,
    title: "Divitiae",
    subtitle: "Богатство — следствие, не цель",
    core: "Материальное допустимо как поддержка труда и служения, но не как идол. Цель определяет цену метода.",
    parallels: [
      "Парацельс: презрение к алхимии ради золота.",
      "Ди: личные потери при приоритете знания над выгодой."
    ],
    meditatio: "Какая метрика (польза/качество/этика) важнее денег в твоём деле?"
  },
  {
    id: 8,
    title: "Civitas",
    subtitle: "Служи миру, соблюдай меру закона",
    core: "Искатель знания не обязан быть отшельником: полезность, ремесло, честное место в обществе — часть пути.",
    parallels: [
      "Парацельс: реформатор медицины, спорил с авторитетами ради практики.",
      "Ди: работа при дворе и на государственные задачи."
    ],
    meditatio: "Кому конкретно станет легче от твоей работы на этой неделе?"
  },
  {
    id: 9,
    title: "Harmonia",
    subtitle: "Власть через согласие, не принуждение",
    core: "Сила — это согласованность с порядком: ясная цель, чистая причина, правильная мера и устойчивое действие.",
    parallels: [
      "Парацельс: исцеление через согласование элементов и причин.",
      "Ди: «гармония» как принцип устройства космоса и знания."
    ],
    meditatio: "Где ты давишь — и можешь заменить давление на настройку системы?"
  }
];

const SPHERES = [
  { key: "phul",    label: "Phul · Luna",       req: 0,   desc: "Начало наблюдения: фиксируй факты и реакции." },
  { key: "ophiel",  label: "Ophiel · Mercurius", req: 20,  desc: "Ясность знаков: язык, протокол, точность." },
  { key: "hagith",  label: "Hagith · Venus",    req: 50,  desc: "Мера и гармония: красота без лишнего." },
  { key: "och",     label: "Och · Sol",         req: 80,  desc: "Цель и благородство: выбирай достойное." },
  { key: "phaleg",  label: "Phaleg · Mars",     req: 120, desc: "Мужество и границы: режь лишнее, держи слово." },
  { key: "bethor",  label: "Bethor · Jupiter",  req: 170, desc: "Справедливость и порядок: масштабируй без хаоса." },
  { key: "aratron", label: "Aratron · Saturnus", req: 230, desc: "Труд и завершение: доводи до конца." }
];

const ACHIEVEMENTS = [
  { key: "prima-materia", title: "Prima Materia", desc: "Запечатать первый узел Codex.", check: (s) => countSealed(s) >= 1 },
  { key: "operatio-prima", title: "Operatio Prima", desc: "Запечатать первую дневную работу.", check: (s) => countOperatioDays(s) >= 1 },
  { key: "scriptor", title: "Scriptor", desc: "Сохранить заметки хотя бы к 5 узлам.", check: (s) => countNotes(s) >= 5 },
  { key: "triduum", title: "Triduum", desc: "Streak ≥ 3.", check: (s) => (s.streak || 0) >= 3 },
  { key: "septem-sphaerae", title: "Septem Sphaerae", desc: "Открыть все семь сфер.", check: (s) => unlockedSphereKeys(s).length >= SPHERES.length },
  { key: "decem", title: "Decem Aphorismi", desc: "Запечатать все 10 узлов.", check: (s) => countSealed(s) >= APHORISMS.length },
  { key: "rubedo", title: "Rubedo", desc: "Набрать 300+ Lux.", check: (s) => (s.points || 0) >= 300 }
];

// ---------------------------- State ----------------------------

function defaultState(){
  return {
    version: 1,
    points: 0,
    streak: 0,
    lastOperatioDate: null,     // YYYY-MM-DD
    sealedAphorisms: {},        // id -> true
    notes: {},                  // id -> string
    operatio: {},               // date -> { sealed:true, idx:number, note:string }
    vow: "Сегодня я читаю внимательно, действую умеренно и служу благу."
  };
}

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  }catch(e){
    return defaultState();
  }
}

function saveState(s){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
}

function todayKey(){
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth()+1).padStart(2,"0");
  const dd = String(d.getDate()).padStart(2,"0");
  return `${yyyy}-${mm}-${dd}`;
}

function isoToDate(iso){
  const [y,m,d] = iso.split("-").map(n => parseInt(n,10));
  return new Date(y, m-1, d);
}

function dateDiffDays(aIso, bIso){
  const a = isoToDate(aIso);
  const b = isoToDate(bIso);
  const MS = 24*60*60*1000;
  return Math.round((b - a) / MS);
}

function countSealed(s){
  return Object.keys(s.sealedAphorisms || {}).length;
}

function countNotes(s){
  let c = 0;
  const notes = s.notes || {};
  for(const k of Object.keys(notes)){
    if(String(notes[k] || "").trim().length > 0) c++;
  }
  return c;
}

function countOperatioDays(s){
  const op = s.operatio || {};
  let c = 0;
  for(const day of Object.keys(op)){
    if(op[day] && op[day].sealed) c++;
  }
  return c;
}

function unlockedSphereKeys(s){
  const pts = s.points || 0;
  return SPHERES.filter(x => pts >= x.req).map(x => x.key);
}

function currentSphere(s){
  const pts = s.points || 0;
  let cur = SPHERES[0];
  for(const sp of SPHERES){
    if(pts >= sp.req) cur = sp;
  }
  return cur;
}

function levelByPoints(points){
  if(points >= 300) return { name: "Rubedo",  next: null };
  if(points >= 150) return { name: "Citrinitas", next: 300 };
  if(points >= 50)  return { name: "Albedo", next: 150 };
  return { name: "Nigredo", next: 50 };
}

// ---------------------------- UI helpers ----------------------------

const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

function esc(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;");
}

function toast(msg){
  // Minimal, non-intrusive: use alert for now (offline friendly).
  // If you want a fancier toast, replace this function.
  alert(msg);
}

// ---------------------------- Rendering ----------------------------

let state = loadState();
let modalIndex = null;

function renderStatus(){
  $("#appVersion").textContent = APP_VERSION;
  $("#points").textContent = String(state.points || 0);
  $("#streak").textContent = String(state.streak || 0);

  const lvl = levelByPoints(state.points || 0);
  $("#levelName").textContent = lvl.name;

  const sp = currentSphere(state);
  $("#sphereName").textContent = sp.label;
}

function renderCodex(){
  const list = $("#codexList");
  list.innerHTML = "";

  for(const a of APHORISMS){
    const sealed = !!(state.sealedAphorisms && state.sealedAphorisms[a.id]);
    const note = (state.notes && state.notes[a.id]) ? String(state.notes[a.id]) : "";
    const noteMark = note.trim().length ? "· Nota" : "";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card__head">
        <div>
          <div class="card__title">${esc(a.title)}</div>
          <div class="card__meta">${esc(a.subtitle)} ${sealed ? "· Seal" : ""} ${noteMark}</div>
        </div>
        <div class="pill">${sealed ? "SEAL" : "—"}</div>
      </div>
      <div class="card__body">
        ${esc(a.core)}
      </div>
      <div class="card__actions">
        <button class="btn btn--ink" data-open="${a.id}" type="button">Aperire</button>
        <button class="btn" data-seal="${a.id}" type="button">${sealed ? "Запечатано" : "Seal"}</button>
      </div>
    `;
    list.appendChild(card);
  }

  $$("[data-open]").forEach(btn => btn.addEventListener("click", () => openModal(parseInt(btn.dataset.open,10))));
  $$("[data-seal]").forEach(btn => btn.addEventListener("click", () => sealAphorism(parseInt(btn.dataset.seal,10))));
}


const STUDIUM = {
  0: { aim: "Понять «добрую магию» как мудрость и богопознание через порядок природы — без контроля, эксплуатации и показухи.", practice: "Выбери одну ситуацию сегодня, где хочется «продавить» результат. Сделай наоборот: соблюди меру и порядок, проверь пользу для других." },
  1: { aim: "Увидеть, что «чистая жизнь» — это не морализм, а настройка инструмента: ясность, дисциплина, трезвость намерения.", practice: "Убери одну «шумную» привычку на 24 часа (скролл, сахар, спор). Отметь, что стало слышнее в голове и теле." },
  2: { aim: "Определить своё призвание как направление служения, а не как роль/маску. Призвание = то, где твоя сила полезна.", practice: "Сформулируй одну фразу: «Я полезен, когда…». Выбери микро-действие на 10 минут и сделай его сегодня." },
  3: { aim: "Принять, что сила растёт из порядка: причины → действия → результат. Хаос съедает энергию.", practice: "Наведи порядок в одном маленьком месте (файл, стол, список задач). Зафиксируй правило, которое удержит порядок завтра." },
  4: { aim: "Научиться различать необходимость и любопытство к власти. Вмешательство оправдано, когда иначе нельзя.", practice: "Перед любым вмешательством задай вопрос: «Это необходимость или контроль?». Если не необходимость — сделай шаг назад." },
  5: { aim: "Использовать «семь сфер» как карту принципов: внимание, мера, воля, труд… — чтобы описывать процессы без мистификации.", practice: "Выбери одну задачу и разложи её по 3–4 сферам: где внимание? где мера? где воля? где труд? Запиши перекосы." },
  6: { aim: "Усвоить принцип Gradatim: знание раскрывается по мере зрелости; рост — ступенчатый.", practice: "Определи «минимальный следующий шаг» (≤10 минут) и сделай его. Не планируй лестницу целиком — только следующую ступень." },
  7: { aim: "Понять, что богатство — следствие, а не цель; материальное допустимо как поддержка труда и служения.", practice: "Запиши, что ты поддерживаешь ресурсами (время/деньги). Убери одну трату, не ведущую к цели метода, на неделю." },
  8: { aim: "Встроить знание в общество: ремесло, честность, польза. Путь не только в уединении.", practice: "Сделай один вклад в «civitas»: помоги, объясни, улучши процесс. Зафиксируй, что именно стало лучше для других." },
  9: { aim: "Выстроить гармонию через согласие: власть не через принуждение, а через сонастройку.", practice: "В одном конфликте замени давление на вопрос: «Какая общая цель?». Предложи вариант, который сохраняет достоинство обеих сторон." }
};


function renderStudium(){
  const focus = $("#studiumFocus");
  const list = $("#studiumList");
  if(!focus || !list) return;

  const sealed = state.sealedAphorisms || {};
  const total = APHORISMS.length;
  const sealedCount = Object.keys(sealed).length;
  const next = APHORISMS.find(a => !sealed[a.id]) || APHORISMS[0];

  focus.innerHTML = `
    <div class="studium-focus-card">
      <div class="studium-top">
        <div>
          <div class="badge badge--seal">Seal: ${sealedCount}/${total}</div>
          <div style="margin-top:8px"><strong>Следующий узел:</strong> ${esc(next.title)} — <span class="muted">${esc(next.subtitle)}</span></div>
        </div>
        <div style="display:flex; gap:8px; align-items:center">
          <button class="btn" id="studiumOpenNext" type="button">Открыть</button>
          <button class="btn btn--ink" id="studiumSealNext" type="button">${sealed[next.id] ? "Запечатано" : "Seal"}</button>
        </div>
      </div>

      <div class="studium-steps">
        <ol>
          <li>Нажми «Открыть» и прочитай узел + разбор (Studium).</li>
          <li>Ответь на вопрос (Meditatio) и сохрани заметку.</li>
          <li>Нажми «Seal», чтобы закрепить узел и получить Lux.</li>
        </ol>
      </div>
    </div>
  `;

  $("#studiumOpenNext")?.addEventListener("click", ()=>openModal(next.id, "studium"));
  $("#studiumSealNext")?.addEventListener("click", ()=>!sealed[next.id] && sealAphorism(next.id));

  list.innerHTML = APHORISMS.map(a=>{
    const isSealed = !!sealed[a.id];
    const num = a.id + 1;
    return `
      <article class="card">
        <div class="card__kicker">Урок ${num}/${total}</div>
        <h3 class="card__title">${esc(a.title)}</h3>
        <div class="card__subtitle">${esc(a.subtitle)}</div>
        <div class="card__core">${esc(a.core)}</div>
        <div class="card__actions">
          <button class="btn" data-study-open="${a.id}" type="button">Aperire</button>
          <button class="btn ${isSealed ? "btn--ghost" : "btn--ink"}" data-seal="${a.id}" type="button">${isSealed ? "Sealed" : "Seal"}</button>
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll("[data-study-open]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = Number(btn.getAttribute("data-study-open"));
      openModal(id, "studium");
    });
  });
  list.querySelectorAll("[data-seal]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const id = Number(btn.getAttribute("data-seal"));
      sealAphorism(id);
    });
  });
}

function renderOperatio(){
  const day = todayKey();
  const entry = (state.operatio && state.operatio[day]) ? state.operatio[day] : null;

  const idx = getOperatioIndexForToday();
  const a = APHORISMS[idx];

  const sealedToday = entry && entry.sealed;
  $("#operatioMeta").textContent = `${day} · Узел #${idx+1}: ${a.title}`;
  $("#operatioState").textContent = sealedToday ? "SEAL" : "—";

  const note = entry && typeof entry.note === "string" ? entry.note : "";
  const sealed = !!(state.sealedAphorisms && state.sealedAphorisms[a.id]);

  $("#operatioBody").innerHTML = `
    <div class="prose">
      <p><span class="smallcaps">Смысл:</span> ${esc(a.core)}</p>
      <h3>Meditatio</h3>
      <p>${esc(a.meditatio)}</p>
      <h3>Пометки</h3>
    </div>
    <textarea id="operatioNote" class="textarea" rows="6" spellcheck="false" placeholder="Короткая запись дня…">${esc(note)}</textarea>
    <div class="small mono" style="margin-top:10px; opacity:.85;">
      Примечание: узел ${sealed ? "уже запечатан в Codex" : "ещё не запечатан в Codex"}.
    </div>
  `;

  $("#operatioSealBtn").disabled = !!sealedToday;
}

function renderSigilla(){
  const sph = $("#spheres");
  sph.innerHTML = "";
  const unlocked = new Set(unlockedSphereKeys(state));

  for(const sp of SPHERES){
    const on = unlocked.has(sp.key);
    const el = document.createElement("div");
    el.className = "sphere" + (on ? " is-on" : "");
    el.innerHTML = `
      <div>
        <div class="sphere__name">${esc(sp.label)}</div>
        <div class="small">${esc(sp.desc)}</div>
      </div>
      <div class="sphere__req">≥ ${sp.req}</div>
    `;
    sph.appendChild(el);
  }

  const ach = $("#achievements");
  ach.innerHTML = "";
  const unlockedAch = state.achievements || {};
  for(const a of ACHIEVEMENTS){
    const on = !!unlockedAch[a.key];
    const el = document.createElement("div");
    el.className = "ach" + (on ? " is-on" : "");
    el.innerHTML = `
      <div class="ach__title">${on ? "✶ " : ""}${esc(a.title)}</div>
      <div class="ach__desc">${esc(a.desc)}</div>
    `;
    ach.appendChild(el);
  }

  const stats = [
    `sealed_aphorisms=${countSealed(state)}/${APHORISMS.length}`,
    `notes=${countNotes(state)}`,
    `operatio_days=${countOperatioDays(state)}`,
    `unlocked_spheres=${unlockedSphereKeys(state).length}/${SPHERES.length}`,
    `last_operatio=${state.lastOperatioDate || "—"}`
  ];
  $("#stats").textContent = stats.join("\n");
}

function renderVow(){
  $("#vow").value = state.vow || "";
}

// ---------------------------- Modal ----------------------------

function openModal(id, mode="codex"){
  modalIndex = id;
  const aph = APHORISMS.find(a=>a.id===id);
  if(!aph) return;
  $("#modal").classList.add("is-open");
  $("#mTitle").textContent = aph.title;
  $("#mMeta").textContent = `Ступень: ${state.step} · Lux: ${state.lux} · Сфера: ${state.sphere}`;

  const s = STUDIUM[id];
  const studiumBlock = (mode === "studium" && s) ? `
    <h3>Studium</h3>
    <p><strong>Задача:</strong> ${esc(s.aim)}</p>
    <p><strong>Практика:</strong> ${esc(s.practice)}</p>
  ` : "";

  const text = `
    <h2>${esc(aph.title)} — ${esc(aph.subtitle)}</h2>
    <p>${esc(aph.core)}</p>
    ${studiumBlock}
    <h3>Параллели</h3>
    <ul>${aph.parallels.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>
    <h3>Meditatio</h3>
    <p><em>${esc(aph.meditatio)}</em></p>

    <h3>Запись (Nota)</h3>
    <div class="note">Коротко: что меняет этот узел в твоём действии?</div>
    <textarea id="mNote" rows="5" placeholder="Пиши здесь...">${esc(state.notes[id]||"")}</textarea>
  `;
  $("#mText").innerHTML = text;

  const sealed = !!state.sealedAphorisms[id];
  $("#mSealBtn").textContent = sealed ? "Запечатано" : "Seal";
  $("#mSealBtn").disabled = sealed;
}

function closeModal(){
  modalIndex = null;
  const modal = $("#modal");
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
}

function bindModal(){
  $("#modal").addEventListener("click", (e) => {
    const t = e.target;
    if(t && t.dataset && t.dataset.close === "1") closeModal();
  });
  window.addEventListener("keydown", (e) => {
    if(e.key === "Escape" && $("#modal").classList.contains("is-open")) closeModal();
  });

  $("#mSaveBtn").addEventListener("click", () => {
    if(modalIndex === null) return;
    const txt = $("#mNote").value || "";
    state.notes[modalIndex] = txt;
    saveAndRefresh("Заметка сохранена.");
  });

  $("#mSealBtn").addEventListener("click", () => {
    if(modalIndex === null) return;
    sealAphorism(modalIndex);
  });
}

// ---------------------------- Game logic ----------------------------

function award(points){
  state.points = (state.points || 0) + points;
}

function sealAphorism(id){
  const already = !!state.sealedAphorisms[id];
  if(already){
    // no-op
    renderAll();
    return;
  }
  state.sealedAphorisms[id] = true;
  award(10);

  // If note empty, encourage.
  const note = String(state.notes[id] || "").trim();
  if(!note){
    // Soft nudge, no block.
    // (No toasts here to avoid spam; only if called from modal maybe.)
  }

  unlockAchievementsMaybe(true);

  saveState(state);
  renderAll();

  // If modal open for same id, update UI
  if(modalIndex === id){
    $("#mMeta").textContent = "SEAL";
    $("#mSealBtn").textContent = "Запечатано";
    $("#mSealBtn").disabled = true;
  }
}

function getOperatioIndexForToday(){
  const day = todayKey();
  const entry = state.operatio[day];
  if(entry && typeof entry.idx === "number") return entry.idx;

  // Deterministic daily index by date hash; plus reroll offset.
  const reroll = (entry && typeof entry.reroll === "number") ? entry.reroll : 0;
  const idx = (hashString(day) + reroll) % APHORISMS.length;
  ensureOperatioEntry(day, idx, reroll);
  return idx;
}

function ensureOperatioEntry(day, idx, reroll=0){
  if(!state.operatio) state.operatio = {};
  if(!state.operatio[day]){
    state.operatio[day] = { sealed:false, idx, note:"", reroll };
  }else{
    state.operatio[day].idx = idx;
    state.operatio[day].reroll = reroll;
  }
}

function hashString(s){
  // Simple, stable hash for daily pick.
  let h = 0;
  for(let i=0; i<s.length; i++){
    h = (h*31 + s.charCodeAt(i)) >>> 0;
  }
  return h;
}

function sealOperatioToday(){
  const day = todayKey();
  const idx = getOperatioIndexForToday();
  const note = $("#operatioNote").value || "";
  ensureOperatioEntry(day, idx, state.operatio[day].reroll || 0);
  const entry = state.operatio[day];
  if(entry.sealed) return;

  entry.note = note;
  entry.sealed = true;

  // Award daily work
  award(15);

  // Streak logic:
  const last = state.lastOperatioDate;
  if(!last){
    state.streak = 1;
  }else{
    const diff = dateDiffDays(last, day);
    if(diff === 1) state.streak = (state.streak || 0) + 1;
    else if(diff === 0) state.streak = state.streak || 1;
    else state.streak = 1;
  }
  state.lastOperatioDate = day;

  unlockAchievementsMaybe(true);

  saveState(state);
  renderAll();
}

function rerollOperatio(){
  const day = todayKey();
  const entry = state.operatio[day] || { sealed:false, idx:0, note:"", reroll:0 };
  const reroll = (entry.reroll || 0) + 1;
  const idx = (hashString(day) + reroll) % APHORISMS.length;
  ensureOperatioEntry(day, idx, reroll);
  saveState(state);
  renderOperatio();
}

function unlockAchievementsMaybe(withBonus){
  if(!state.achievements) state.achievements = {};
  let unlockedAny = false;

  for(const a of ACHIEVEMENTS){
    if(state.achievements[a.key]) continue;
    if(a.check(state)){
      state.achievements[a.key] = true;
      unlockedAny = true;
      if(withBonus) award(5);
    }
  }

  if(unlockedAny){
    // No toast spam; one short message is ok.
    // But only show if bonus was requested.
  }
}

// ---------------------------- Tabs ----------------------------

function bindTabs(){
  $$(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".tab").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const name = btn.dataset.tab;
      $$(".tabpane").forEach(p => p.classList.remove("is-active"));
      $(`#tab-${name}`).classList.add("is-active");

      // Lazy refresh per tab
      if(name === "operatio") renderOperatio();
      if(name === "studium") renderStudium();
      if(name === "sigilla") renderSigilla();
    });
  });
}

// ---------------------------- Settings actions ----------------------------

function bindSettings(){
  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `codex-arbatel-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  $("#importBtn").addEventListener("click", async () => {
    const file = $("#importFile").files && $("#importFile").files[0];
    if(!file){
      toast("Выберите JSON-файл.");
      return;
    }
    try{
      const text = await file.text();
      const parsed = JSON.parse(text);
      // Merge carefully
      state = { ...defaultState(), ...parsed };
      unlockAchievementsMaybe(false);
      saveState(state);
      renderAll();
      toast("Импорт выполнен.");
    }catch(e){
      toast("Не удалось импортировать JSON.");
    }
  });

  $("#resetBtn").addEventListener("click", () => {
    const ok = confirm("Стереть весь прогресс на этом устройстве?");
    if(!ok) return;
    state = defaultState();
    saveState(state);
    renderAll();
  });

  $("#saveVowBtn").addEventListener("click", () => {
    state.vow = $("#vow").value || "";
    saveState(state);
    toast("Сохранено.");
  });
}

// ---------------------------- Network badge ----------------------------

function renderNet(){
  const b = $("#netBadge");
  const on = navigator.onLine;
  b.textContent = on ? "online" : "offline";
  b.title = on ? "Сеть доступна" : "Офлайн режим";
}

function bindNet(){
  window.addEventListener("online", renderNet);
  window.addEventListener("offline", renderNet);
}

// ---------------------------- Install prompt ----------------------------

function bindInstall(){
  const btn = $("#installBtn");
  let deferred = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });

  btn.addEventListener("click", async () => {
    if(!deferred) return;
    deferred.prompt();
    try{ await deferred.userChoice; }catch(_){}
    deferred = null;
    btn.hidden = true;
  });
}

// ---------------------------- Service Worker ----------------------------

async function registerSW(){
  if(!("serviceWorker" in navigator)) return;
  try{
    await navigator.serviceWorker.register("/sw.js");
  }catch(e){
    // ignore
  }
}

// ---------------------------- Render all ----------------------------

function saveAndRefresh(msg){
  saveState(state);
  renderAll();
  if(msg) toast(msg);
}

function renderAll(){
  renderStatus();
  renderCodex();
  renderStudium();
  renderOperatio();
  renderSigilla();
  renderVow();
  renderNet();
}

// ---------------------------- Boot ----------------------------

function boot(){
  bindTabs();
  bindModal();
  bindSettings();
  bindNet();
  bindInstall();

  $("#operatioSealBtn").addEventListener("click", sealOperatioToday);
  $("#operatioRerollBtn").addEventListener("click", rerollOperatio);

  unlockAchievementsMaybe(false);
  renderAll();
  registerSW();
}

document.addEventListener("DOMContentLoaded", boot);
