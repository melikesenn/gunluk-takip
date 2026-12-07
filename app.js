const STORAGE_KEY = "gunluk-takip-v1";
const LEARNED_KEY = "gunluk-takip-learned-v1";
const WORD_PLAN_KEY = "gunluk-takip-wordplan-v1";
const PROFILE_KEY = "gunluk-takip-profile-v1";
const CUSTOM_FOODS_KEY = "gunluk-takip-foods-v1";
const WATER_GOAL = 2000;
const SPORT_HINT = "Boş bırakırsan isimden tahmin edilir: yürüyüş, koşu, bisiklet, yüzme, ağırlık, yoga, ip, dans.";

const DEFAULT_PROFILE = {
  gender: "female",
  age: 30,
  height: 170,
  weight: 70,
  target: 65,
  activity: 1.55,
  rate: 500,
  deadline: "2028-02-29",
};

const MET_TABLE = [
  { keys: ["yürü", "walk"], met: 3.5 },
  { keys: ["koş", "run", "jog"], met: 8.3 },
  { keys: ["bisiklet", "cycling", "bike"], met: 6.8 },
  { keys: ["yüz", "swim"], met: 6.0 },
  { keys: ["ağırlık", "weight", "gym", "fit"], met: 5.0 },
  { keys: ["pilates", "yoga"], met: 3.0 },
  { keys: ["ip", "jump"], met: 10.0 },
  { keys: ["dans", "dance"], met: 5.0 },
];

// Yaklaşık kalori değerleri. Porsiyonlar kişiye göre değişebilir.
const FOOD_PRESETS = [
  { name: "Ekmek (1 dilim)", kcal: 80 },
  { name: "Yumurta (1 adet)", kcal: 70 },
  { name: "Beyaz peynir (30 g)", kcal: 75 },
  { name: "Zeytin (5 adet)", kcal: 45 },
  { name: "Pilav (1 porsiyon)", kcal: 200 },
  { name: "Makarna (1 porsiyon)", kcal: 220 },
  { name: "Tavuk göğsü (100 g)", kcal: 165 },
  { name: "Kırmızı et (100 g)", kcal: 250 },
  { name: "Balık (100 g)", kcal: 200 },
  { name: "Yoğurt (1 kase)", kcal: 120 },
  { name: "Süt (1 bardak)", kcal: 120 },
  { name: "Muz (1 adet)", kcal: 105 },
  { name: "Elma (1 adet)", kcal: 95 },
  { name: "Portakal (1 adet)", kcal: 62 },
  { name: "Çorba (1 kase)", kcal: 150 },
  { name: "Salata (1 porsiyon)", kcal: 100 },
  { name: "Simit (1 adet)", kcal: 275 },
  { name: "Poğaça (1 adet)", kcal: 300 },
  { name: "Börek (1 dilim)", kcal: 250 },
  { name: "Pizza (1 dilim)", kcal: 285 },
  { name: "Hamburger (1 adet)", kcal: 500 },
  { name: "Döner (1 porsiyon)", kcal: 600 },
  { name: "Kuruyemiş (1 avuç)", kcal: 170 },
  { name: "Çikolata (1 kare)", kcal: 50 },
  { name: "Kola (1 kutu)", kcal: 140 },
  { name: "Ayran (1 bardak)", kcal: 60 },
  { name: "Menemen (1 porsiyon)", kcal: 250 },
  { name: "Mercimek çorbası (1 kase)", kcal: 180 },
  { name: "Tost (1 adet)", kcal: 300 },
  { name: "Lahmacun (1 adet)", kcal: 300 },
  { name: "Cips (1 küçük paket)", kcal: 270 },
  { name: "Meyve suyu (1 bardak)", kcal: 110 },
  { name: "Türk kahvesi (sade)", kcal: 10 },
  { name: "Latte (1 orta boy)", kcal: 150 },
];

// Günlük kelime havuzu. İstersen buraya yeni kelimeler ekleyebilirsin.
const WORDS = [
  { en: "improve", tr: "geliştirmek", ex: "I want to improve my English every day." },
  { en: "achieve", tr: "başarmak", ex: "She worked hard to achieve her goal." },
  { en: "avoid", tr: "kaçınmak", ex: "Try to avoid sugary drinks." },
  { en: "borrow", tr: "ödünç almak", ex: "Can I borrow your pen?" },
  { en: "lend", tr: "ödünç vermek", ex: "Could you lend me a book?" },
  { en: "choose", tr: "seçmek", ex: "You can choose any seat." },
  { en: "decide", tr: "karar vermek", ex: "We need to decide today." },
  { en: "explain", tr: "açıklamak", ex: "Can you explain this rule?" },
  { en: "prefer", tr: "tercih etmek", ex: "I prefer tea to coffee." },
  { en: "remember", tr: "hatırlamak", ex: "I remember your name." },
  { en: "forget", tr: "unutmak", ex: "Don't forget your keys." },
  { en: "spend", tr: "harcamak", ex: "I spend an hour studying every day." },
  { en: "save", tr: "biriktirmek / kaydetmek", ex: "I save money every month." },
  { en: "arrive", tr: "varmak", ex: "We arrived at the office early." },
  { en: "leave", tr: "ayrılmak", ex: "I leave home at six." },
  { en: "catch", tr: "yetişmek", ex: "I need to catch the bus." },
  { en: "miss", tr: "kaçırmak", ex: "Don't miss the last train." },
  { en: "wear", tr: "giymek", ex: "She wears a blue jacket." },
  { en: "carry", tr: "taşımak", ex: "Can you carry this bag?" },
  { en: "bring", tr: "getirmek", ex: "Please bring your notebook." },
  { en: "take", tr: "almak", ex: "Take an umbrella with you." },
  { en: "give", tr: "vermek", ex: "Give me a minute, please." },
  { en: "healthy", tr: "sağlıklı", ex: "Walking is a healthy habit." },
  { en: "tired", tr: "yorgun", ex: "I feel tired after work." },
  { en: "hungry", tr: "aç", ex: "I am hungry after the gym." },
  { en: "thirsty", tr: "susamış", ex: "I am thirsty after running." },
  { en: "strong", tr: "güçlü", ex: "He is strong enough to lift it." },
  { en: "weak", tr: "zayıf", ex: "I feel weak without breakfast." },
  { en: "pain", tr: "ağrı", ex: "I have a pain in my back." },
  { en: "recover", tr: "iyileşmek", ex: "It takes time to recover." },
  { en: "exercise", tr: "egzersiz", ex: "Exercise helps me relax." },
  { en: "routine", tr: "rutin", ex: "My morning routine is simple." },
  { en: "habit", tr: "alışkanlık", ex: "Reading is a good habit." },
  { en: "goal", tr: "hedef", ex: "My goal is to study every day." },
  { en: "progress", tr: "ilerleme", ex: "I can see my progress." },
  { en: "practice", tr: "pratik yapmak", ex: "Practice makes perfect." },
  { en: "review", tr: "gözden geçirmek", ex: "Review your notes tonight." },
  { en: "memorize", tr: "ezberlemek", ex: "Don't memorize without understanding." },
  { en: "pronounce", tr: "telaffuz etmek", ex: "How do you pronounce this word?" },
  { en: "meaning", tr: "anlam", ex: "What is the meaning of this word?" },
  { en: "sentence", tr: "cümle", ex: "Make a sentence with this word." },
  { en: "mistake", tr: "hata", ex: "Everyone makes mistakes." },
  { en: "correct", tr: "doğru / düzeltmek", ex: "Please correct my sentence." },
  { en: "slowly", tr: "yavaşça", ex: "Speak slowly, please." },
  { en: "clearly", tr: "açıkça", ex: "Please explain it clearly." },
  { en: "enough", tr: "yeterli", ex: "I don't have enough time." },
  { en: "busy", tr: "meşgul", ex: "I am busy this morning." },
  { en: "free", tr: "boş / ücretsiz", ex: "Are you free after lunch?" },
  { en: "early", tr: "erken", ex: "I wake up early." },
  { en: "late", tr: "geç", ex: "Don't be late for the meeting." },
  { en: "usually", tr: "genellikle", ex: "I usually drink water at work." },
  { en: "rarely", tr: "nadiren", ex: "I rarely eat fast food." },
  { en: "sometimes", tr: "bazen", ex: "Sometimes I walk to work." },
  { en: "always", tr: "her zaman", ex: "Always check your work." },
  { en: "never", tr: "asla", ex: "I never skip breakfast." },
  { en: "instead", tr: "bunun yerine", ex: "Drink water instead of soda." },
  { en: "however", tr: "ancak", ex: "It was hard; however, I finished it." },
  { en: "because", tr: "çünkü", ex: "I study because I want to improve." },
  { en: "although", tr: "rağmen", ex: "Although I was tired, I studied." },
  { en: "prepare", tr: "hazırlamak", ex: "I prepare my lunch every evening." },
  { en: "suggest", tr: "önermek", ex: "I suggest taking a short break." },
  { en: "argue", tr: "tartışmak", ex: "They often argue about money." },
  { en: "agree", tr: "aynı fikirde olmak", ex: "I agree with your plan." },
  { en: "refuse", tr: "reddetmek", ex: "He refused to help." },
  { en: "accept", tr: "kabul etmek", ex: "She accepted the offer." },
  { en: "allow", tr: "izin vermek", ex: "My parents allow me to stay up late." },
  { en: "expect", tr: "beklemek (ummak)", ex: "I expect to finish by noon." },
  { en: "happen", tr: "olmak, meydana gelmek", ex: "What happened yesterday?" },
  { en: "notice", tr: "fark etmek", ex: "I noticed a mistake in the report." },
  { en: "realize", tr: "farkına varmak", ex: "I realized I was wrong." },
  { en: "seem", tr: "görünmek", ex: "You seem tired today." },
  { en: "wonder", tr: "merak etmek", ex: "I wonder where she is." },
  { en: "worry", tr: "endişelenmek", ex: "Don't worry about the exam." },
  { en: "relax", tr: "rahatlamak", ex: "I relax by listening to music." },
  { en: "focus", tr: "odaklanmak", ex: "Focus on one task at a time." },
  { en: "develop", tr: "geliştirmek", ex: "We need to develop a new plan." },
  { en: "provide", tr: "sağlamak", ex: "The hotel provides free breakfast." },
  { en: "offer", tr: "teklif etmek", ex: "They offered me a job." },
  { en: "receive", tr: "almak", ex: "I received your message." },
  { en: "send", tr: "göndermek", ex: "Please send me the file." },
  { en: "reply", tr: "yanıtlamak", ex: "She replied to my email." },
  { en: "discuss", tr: "görüşmek, tartışmak", ex: "Let's discuss it tomorrow." },
  { en: "describe", tr: "tanımlamak", ex: "Can you describe the man?" },
  { en: "compare", tr: "karşılaştırmak", ex: "Compare these two options." },
  { en: "measure", tr: "ölçmek", ex: "Measure the flour carefully." },
  { en: "weigh", tr: "tartmak", ex: "I weigh myself every morning." },
  { en: "count", tr: "saymak", ex: "Count the calories if you can." },
  { en: "increase", tr: "artırmak", ex: "Increase your water intake." },
  { en: "decrease", tr: "azaltmak", ex: "Decrease the amount of sugar." },
  { en: "include", tr: "dahil etmek", ex: "The price includes breakfast." },
  { en: "replace", tr: "yerine koymak", ex: "Replace soda with water." },
  { en: "continue", tr: "devam etmek", ex: "Continue reading until page ten." },
  { en: "finish", tr: "bitirmek", ex: "I finished my homework." },
  { en: "start", tr: "başlamak", ex: "Start with a short walk." },
  { en: "wait", tr: "beklemek", ex: "Wait for me at the entrance." },
  { en: "return", tr: "dönmek, iade etmek", ex: "I return home at six." },
  { en: "visit", tr: "ziyaret etmek", ex: "We visit my grandmother on Sundays." },
  { en: "invite", tr: "davet etmek", ex: "She invited us to dinner." },
  { en: "join", tr: "katılmak", ex: "Join us for a walk." },
  { en: "share", tr: "paylaşmak", ex: "Share your notes with me." },
  { en: "promise", tr: "söz vermek", ex: "I promise to call you." },
  { en: "believe", tr: "inanmak", ex: "I believe you can do it." },
  { en: "hope", tr: "ummak", ex: "I hope you feel better." },
  { en: "feel", tr: "hissetmek", ex: "I feel much better today." },
  { en: "sound", tr: "kulağa gelmek", ex: "That sounds like a good idea." },
  { en: "look", tr: "bakmak", ex: "Look at the menu first." },
  { en: "listen", tr: "dinlemek", ex: "Listen to the teacher carefully." },
  { en: "watch", tr: "izlemek", ex: "I watch English videos every night." },
  { en: "read", tr: "okumak", ex: "Read one page before bed." },
  { en: "write", tr: "yazmak", ex: "Write down the new words." }
];

let learnedArchive = loadLearned();
let wordPlans = loadWordPlans();
let profile = loadProfile();
let customFoods = loadCustomFoods();
let quiz = null;

const dateInput = document.getElementById("dateInput");
const lists = {
  english: document.getElementById("englishList"),
  water: document.getElementById("waterList"),
  meals: document.getElementById("mealsList"),
  sport: document.getElementById("sportList"),
};

let state = loadState();
let selectedDate = todayString();

function todayString(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function nowTime() {
  return new Date().toLocaleTimeString("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function cleanDateKey(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return "";
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return "";
  }
  return value;
}

function parseDateKey(value) {
  const key = cleanDateKey(value);
  if (!key) return null;
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(value, amount) {
  const date = parseDateKey(value);
  if (!date) return "";
  date.setDate(date.getDate() + amount);
  return todayString(date);
}

function dayDiff(from, to) {
  const start = parseDateKey(from);
  const end = parseDateKey(to);
  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / 86400000);
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function sanitizeLearned(input) {
  const archive = {};
  if (Array.isArray(input)) {
    input.forEach((en) => {
      if (typeof en === "string" && en) archive[en] = null;
    });
    return archive;
  }
  if (input && typeof input === "object") {
    for (const [en, date] of Object.entries(input)) {
      if (typeof en !== "string" || !en) continue;
      archive[en] = typeof date === "string" && date ? date : null;
    }
  }
  return archive;
}

function loadLearned() {
  try {
    const raw = localStorage.getItem(LEARNED_KEY);
    return raw ? sanitizeLearned(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function saveLearned() {
  localStorage.setItem(LEARNED_KEY, JSON.stringify(learnedArchive));
}

function isLearned(en) {
  return Object.prototype.hasOwnProperty.call(learnedArchive, en);
}

function sanitizeWordPlans(input) {
  const plans = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) return plans;
  const known = new Set(WORDS.map((word) => word.en));
  for (const [date, list] of Object.entries(input)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Array.isArray(list)) continue;
    const words = [...new Set(list.filter((en) => known.has(en)))].slice(0, 5);
    if (words.length) plans[date] = words;
  }
  return plans;
}

function loadWordPlans() {
  try {
    const raw = localStorage.getItem(WORD_PLAN_KEY);
    return raw ? sanitizeWordPlans(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function saveWordPlans() {
  localStorage.setItem(WORD_PLAN_KEY, JSON.stringify(wordPlans));
}

function sanitizeProfile(input) {
  const source = input && typeof input === "object" ? input : {};
  const merged = { ...DEFAULT_PROFILE, ...source };
  const num = (value, fallback, min, max) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= min && parsed <= max
      ? parsed
      : fallback;
  };
  const hasDeadline = Object.prototype.hasOwnProperty.call(source, "deadline");
  return {
    gender: merged.gender === "male" ? "male" : "female",
    age: num(merged.age, DEFAULT_PROFILE.age, 10, 100),
    height: num(merged.height, DEFAULT_PROFILE.height, 100, 250),
    weight: num(merged.weight, DEFAULT_PROFILE.weight, 30, 300),
    target: num(merged.target, DEFAULT_PROFILE.target, 30, 300),
    activity: num(merged.activity, DEFAULT_PROFILE.activity, 1.1, 2),
    rate: Number(merged.rate) >= 0 ? Number(merged.rate) : DEFAULT_PROFILE.rate,
    deadline: hasDeadline
      ? cleanDateKey(merged.deadline)
      : DEFAULT_PROFILE.deadline,
  };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    return sanitizeProfile(raw ? JSON.parse(raw) : {});
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

function saveProfile() {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function sanitizeFoods(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((food) => food && typeof food === "object")
    .map((food) => ({
      id: typeof food.id === "string" && food.id ? food.id : uid(),
      name: String(food.name ?? "").trim(),
      kcal: Number(food.kcal),
    }))
    .filter((food) => food.name && Number.isFinite(food.kcal) && food.kcal > 0)
    .map((food) => ({ ...food, kcal: Math.round(food.kcal) }))
    .slice(0, 500);
}

function loadCustomFoods() {
  try {
    const raw = localStorage.getItem(CUSTOM_FOODS_KEY);
    return sanitizeFoods(raw ? JSON.parse(raw) : []);
  } catch {
    return [];
  }
}

function saveCustomFoods() {
  localStorage.setItem(CUSTOM_FOODS_KEY, JSON.stringify(customFoods));
}

function allFoods() {
  return [
    ...FOOD_PRESETS.map((food) => ({ ...food, custom: false })),
    ...customFoods.map((food) => ({ ...food, custom: true })),
  ];
}

function bmr(p) {
  const base = 10 * p.weight + 6.25 * p.height - 5 * p.age;
  return p.gender === "male" ? base + 5 : base - 161;
}

function tdee(p) {
  return bmr(p) * Number(p.activity || 1.2);
}

function estimateSportKcal(name, minutes, weight) {
  const lower = String(name).toLocaleLowerCase("tr");
  const match = MET_TABLE.find((entry) =>
    entry.keys.some((key) => lower.includes(key))
  );
  const met = match ? match.met : 4.0;
  return Math.round(met * Number(weight) * (Number(minutes) / 60));
}

function updateSportEstimate() {
  const el = document.getElementById("sportEstimate");
  if (!el) return;

  const name = document.getElementById("sportName").value.trim();
  const minutes = Number(document.getElementById("sportMinutes").value);
  const entered = Number(document.getElementById("sportKcal").value) || 0;

  if (entered > 0) {
    el.textContent = `Girilen değer kullanılacak: ${entered} kcal.`;
    return;
  }
  if (name && minutes > 0) {
    const estimate = estimateSportKcal(name, minutes, profile.weight);
    el.textContent = `Tahmini: ~${estimate} kcal — yakılanı boş bırakırsan bu değer yazılır.`;
    return;
  }
  el.textContent = SPORT_HINT;
}

function hashString(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function shuffleSeeded(items, seedValue) {
  const copy = [...items];
  let seed = seedValue || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildWordPlan(date) {
  const used = new Set();
  for (const [key, list] of Object.entries(wordPlans)) {
    if (key === date) continue;
    list.forEach((en) => used.add(en));
  }

  const unlearned = WORDS.filter((word) => !isLearned(word.en));
  let candidates = unlearned.filter((word) => !used.has(word.en));

  // Havuz biterse daha önce gösterilen ama öğrenilmeyen kelimeleri tekrar et.
  if (candidates.length < 5) {
    const repeats = unlearned.filter((word) => used.has(word.en));
    candidates = [...candidates, ...repeats];
  }

  // Hepsi öğrenildiyse tekrar için arşivden kelime göster.
  if (candidates.length < 5) {
    const learned = WORDS.filter((word) => isLearned(word.en));
    candidates = [...candidates, ...learned];
  }

  const unique = [];
  const seen = new Set();
  for (const word of candidates) {
    if (seen.has(word.en)) continue;
    seen.add(word.en);
    unique.push(word);
  }

  return shuffleSeeded(unique, hashString(date)).slice(0, 5);
}

function wordsForDate(date) {
  const planned = wordPlans[date];
  if (Array.isArray(planned) && planned.length >= 5) {
    const words = planned
      .map((en) => WORDS.find((word) => word.en === en))
      .filter(Boolean);
    if (words.length >= 5) return words.slice(0, 5);
  }

  const plan = buildWordPlan(date);
  wordPlans[date] = plan.map((word) => word.en);
  saveWordPlans();
  return plan;
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Bu tarayıcı sesli okumayı desteklemiyor.");
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

function emptyDay() {
  return { english: [], water: [], meals: [], sport: [] };
}

function getDay(date = selectedDate) {
  if (!state[date] || typeof state[date] !== "object") {
    state[date] = emptyDay();
  }
  for (const key of Object.keys(emptyDay())) {
    if (!Array.isArray(state[date][key])) state[date][key] = [];
  }
  return state[date];
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function renderList(type, items, titleFn, metaFn, extraFn) {
  const el = lists[type];
  if (!items.length) {
    el.innerHTML = '<li class="empty">Henüz kayıt yok.</li>';
    return;
  }
  el.innerHTML = items
    .map(
      (item) => `
      <li class="entry">
        <div>
          <div class="entry-title">${esc(titleFn(item))}</div>
          <div class="entry-meta">${esc(metaFn(item))}</div>
        </div>
        <div class="entry-actions">
          ${extraFn ? extraFn(item) : ""}
          <button class="del" type="button" data-type="${type}" data-id="${esc(item.id)}" aria-label="Sil">✕</button>
        </div>
      </li>`
    )
    .join("");
}

function formatShortDate(value) {
  const parts = String(value || "").split("-");
  if (parts.length !== 3) return "daha önce";
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(date.getTime())) return "daha önce";
  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function renderWords() {
  const words = wordsForDate(selectedDate);
  const learnedCount = words.filter((w) => isLearned(w.en)).length;
  document.getElementById("wordsPill").textContent =
    `${learnedCount} / ${words.length}`;

  const note = document.getElementById("wordNote");
  if (words.length && learnedCount === words.length) {
    note.textContent =
      "Havuzdaki tüm kelimeler öğrenildi; bugün tekrar günü. 🔁";
  } else if (learnedCount > 0) {
    note.textContent =
      `${learnedCount} kelime bugün işaretlendi. Kalanları tamamlayınca arşive geçer.`;
  } else {
    note.textContent =
      "Kelimeler her gün otomatik değişir; “Öğrendim” dediklerin arşive eklenir.";
  }

  document.getElementById("wordList").innerHTML = words
    .map((word) => {
      const done = isLearned(word.en);
      return `
        <div class="word">
          <div class="word-top">
            <div>
              <div class="word-en">${esc(word.en)}</div>
              <div class="word-tr">${esc(word.tr)}</div>
            </div>
            <div class="word-actions">
              <button class="speak" type="button" data-word="${esc(word.en)}" aria-label="Sesli oku">🔊</button>
              <button class="learn ${done ? "done" : ""}" type="button" data-learn="${esc(word.en)}">
                ${done ? "Öğrendim ✓" : "Öğrendim"}
              </button>
            </div>
          </div>
          <div class="word-ex">${esc(word.ex)}</div>
        </div>`;
    })
    .join("");

  renderArchive();
  renderQuiz();
}

function renderArchive() {
  const learned = WORDS
    .filter((word) => isLearned(word.en))
    .map((word) => ({ ...word, learnedOn: learnedArchive[word.en] || null }))
    .sort((a, b) => {
      if (a.learnedOn && b.learnedOn) return b.learnedOn.localeCompare(a.learnedOn);
      if (a.learnedOn) return -1;
      if (b.learnedOn) return 1;
      return a.en.localeCompare(b.en);
    });

  document.getElementById("archivePill").textContent = String(learned.length);

  const box = document.getElementById("archiveList");
  if (!learned.length) {
    box.innerHTML =
      '<p class="empty">Henüz kelime işaretlemedin. “Öğrendim” dediklerin burada birikir.</p>';
    return;
  }

  box.innerHTML = learned
    .map(
      (word) => `
      <div class="archive-item">
        <div>
          <div class="word-en">${esc(word.en)}</div>
          <div class="word-tr">${esc(word.tr)}</div>
          <div class="word-ex">${esc(word.ex)}</div>
        </div>
        <div class="archive-side">
          <span class="archive-date">${formatShortDate(word.learnedOn)}</span>
          <button class="speak" type="button" data-word="${esc(word.en)}" aria-label="Sesli oku">🔊</button>
          <button class="unlearn" type="button" data-word="${esc(word.en)}">Arşivden çıkar</button>
        </div>
      </div>`
    )
    .join("");
}

function buildQuizOptions(word) {
  const pool = shuffleSeeded(
    WORDS.filter((item) => item.tr !== word.tr),
    hashString(`${word.en}|${quiz ? quiz.index : 0}`)
  );
  const options = [word.tr];
  for (const item of pool) {
    if (options.includes(item.tr)) continue;
    options.push(item.tr);
    if (options.length >= 4) break;
  }
  return shuffleSeeded(options, hashString(`${word.en}|options`));
}

function startQuiz() {
  const learned = WORDS.filter((word) => isLearned(word.en));
  if (!learned.length) {
    quiz = null;
    renderQuiz();
    return;
  }

  const queue = shuffleSeeded(learned, Date.now() >>> 0).slice(0, 10);
  quiz = {
    queue,
    index: 0,
    correct: 0,
    answered: false,
    chosen: null,
    options: null,
  };
  renderQuiz();
}

function renderQuiz() {
  const body = document.getElementById("quizBody");
  const startBtn = document.getElementById("quizStart");
  if (!body || !startBtn) return;

  const learnedCount = WORDS.filter((word) => isLearned(word.en)).length;
  startBtn.disabled = learnedCount === 0;
  startBtn.textContent = quiz ? "Yeniden başlat" : "Quiz başlat";

  if (!learnedCount) {
    body.innerHTML =
      '<p class="empty">Önce “Öğrendim” ile en az bir kelime işaretle.</p>';
    return;
  }

  if (!quiz) {
    body.innerHTML = `<p class="empty">Arşivinde ${learnedCount} kelime var. “Quiz başlat” ile kendini test et.</p>`;
    return;
  }

  const total = quiz.queue.length;
  if (quiz.index >= total) {
    const pct = total ? Math.round((quiz.correct / total) * 100) : 0;
    body.innerHTML = `
      <div class="quiz-result">
        <div class="quiz-scoreline">
          <strong>${quiz.correct} / ${total} doğru</strong>
          <span class="pill">%${pct}</span>
        </div>
        <p class="hint">
          ${pct === 100
            ? "Hepsi doğru! 🎉"
            : pct >= 70
              ? "İyi gidiyorsun. 💪"
              : "Tekrar denemek iyi olur."}
        </p>
        <button class="btn ghost small" id="quizRestart" type="button">Tekrar dene</button>
      </div>`;
    return;
  }

  const word = quiz.queue[quiz.index];
  if (!quiz.options) quiz.options = buildQuizOptions(word);
  const options = quiz.options;
  const correct = quiz.answered && options[quiz.chosen] === word.tr;

  body.innerHTML = `
    <div class="quiz-top">
      <span>Soru ${quiz.index + 1} / ${total}</span>
      <span>Doğru: ${quiz.correct}</span>
    </div>
    <div class="quiz-word">
      ${esc(word.en)}
      <button class="speak" type="button" data-word="${esc(word.en)}" aria-label="Sesli oku">🔊</button>
    </div>
    <div class="quiz-options">
      ${options
        .map((option, index) => {
          let cls = "quiz-option";
          if (quiz.answered) {
            if (option === word.tr) cls += " correct";
            else if (index === quiz.chosen) cls += " wrong";
          }
          return `<button class="${cls}" type="button" data-quiz-option="${index}" ${quiz.answered ? "disabled" : ""}>${esc(option)}</button>`;
        })
        .join("")}
    </div>
    ${
      quiz.answered
        ? `<div class="quiz-feedback ${correct ? "good" : "bad"}">
            <span>${correct ? "Doğru! ✓" : `Yanlış. Doğru cevap: <strong>${esc(word.tr)}</strong>`}</span>
            <span class="word-ex">${esc(word.ex)}</span>
            <button class="btn ghost small" id="quizNext" type="button">
              ${quiz.index + 1 >= total ? "Sonucu gör" : "Sonraki soru"}
            </button>
          </div>`
        : ""
    }`;
}

function fillProfileForm() {
  document.getElementById("profileGender").value = profile.gender;
  document.getElementById("profileAge").value = profile.age;
  document.getElementById("profileHeight").value = profile.height;
  document.getElementById("profileWeight").value = profile.weight;
  document.getElementById("profileTarget").value = profile.target;
  document.getElementById("profileActivity").value = String(profile.activity);
  document.getElementById("profileRate").value = String(profile.rate);
  document.getElementById("profileDeadline").value = profile.deadline || "";
}

function populateMealPresets() {
  const select = document.getElementById("mealPreset");
  const previous = select.value;
  select.innerHTML = '<option value="">Hazır yemek seç (opsiyonel)</option>';

  const all = allFoods();

  const defaultGroup = document.createElement("optgroup");
  defaultGroup.label = "Hazır liste";
  all.forEach((food, index) => {
    if (food.custom) return;
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `${food.name} — ~${food.kcal} kcal`;
    defaultGroup.appendChild(option);
  });
  select.appendChild(defaultGroup);

  if (customFoods.length) {
    const customGroup = document.createElement("optgroup");
    customGroup.label = `Kendi yemeklerim (${customFoods.length})`;
    all.forEach((food, index) => {
      if (!food.custom) return;
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = `${food.name} — ~${food.kcal} kcal`;
      customGroup.appendChild(option);
    });
    select.appendChild(customGroup);
  }

  if ([...select.options].some((option) => option.value === previous)) {
    select.value = previous;
  }
}

function renderCustomFoods() {
  const box = document.getElementById("customFoodList");
  document.getElementById("foodCount").textContent = String(customFoods.length);

  if (!customFoods.length) {
    box.innerHTML = '<span class="food-empty">Henüz kendi yemeğin yok. Yukarıdan ekle.</span>';
    return;
  }

  box.innerHTML = customFoods
    .map(
      (food) => `
      <span class="food-chip">
        <button type="button" class="food-use" data-food="${esc(food.id)}" title="Forma ekle">
          ${esc(food.name)} · ${Number(food.kcal)} kcal
        </button>
        <button type="button" class="food-del" data-food="${esc(food.id)}" aria-label="Listeden çıkar">✕</button>
      </span>`
    )
    .join("");
}

function renderEnergy() {
  const day = getDay();
  const intake = day.meals.reduce((sum, x) => sum + Number(x.kcal || 0), 0);
  const exercise = day.sport.reduce((sum, x) => {
    const entered = Number(x.kcal || 0);
    return sum + (entered > 0 ? entered : estimateSportKcal(x.name, x.minutes, profile.weight));
  }, 0);

  let estimatedExercise = 0;
  day.sport.forEach((x) => {
    const entered = Number(x.kcal || 0);
    if (entered <= 0 || x.estimated) {
      estimatedExercise += entered > 0
        ? entered
        : estimateSportKcal(x.name, x.minutes, profile.weight);
    }
  });

  const base = tdee(profile);
  const out = base + exercise;
  const balance = intake - out;
  const deficit = out - intake;
  const changeGrams = (deficit / 7700) * 1000;
  const left = Number(profile.weight) - Number(profile.target);
  const targetDeficit = Number(profile.rate) || 0;
  const missingMeals = day.meals.filter((x) => !Number(x.kcal)).length;
  const missingSport = day.sport.filter((x) => !Number(x.kcal) || x.estimated).length;

  document.getElementById("energyIn").textContent = `${Math.round(intake)} kcal`;
  document.getElementById("energyOut").textContent = `${Math.round(out)} kcal`;
  document.getElementById("energyBalance").textContent =
    balance <= 0
      ? `${Math.round(Math.abs(balance))} kcal açık`
      : `${Math.round(balance)} kcal fazla`;
  document.getElementById("energyChange").textContent =
    Math.abs(changeGrams) < 1
      ? "0 g"
      : `${changeGrams > 0 ? "−" : "+"}${Math.round(Math.abs(changeGrams))} g`;
  document.getElementById("energyLeft").textContent =
    left > 0 ? `${left.toFixed(1)} kg` : "Hedefe ulaşıldı 🎉";
  document.getElementById("energyTargetDeficit").textContent =
    targetDeficit > 0 ? `${targetDeficit} kcal` : "Koruma";
  document.getElementById("energyPill").textContent =
    `${Number(profile.weight).toFixed(1)} → ${Number(profile.target).toFixed(1)} kg`;

  const fmt = (value) => Math.round(value).toLocaleString("tr-TR");
  const breakdown = [
    `Alınan: ${fmt(intake)} kcal` +
      (day.meals.length
        ? ` (${day.meals.length} öğün${missingMeals ? `, ${missingMeals} kalori eksik` : ""})`
        : " (öğün yok)"),
    `Temel harcama: ${fmt(base)} kcal`,
  ];
  if (exercise > 0) {
    breakdown.push(
      `Spor: ${fmt(exercise)} kcal${estimatedExercise > 0 ? " (tahmini)" : ""}`
    );
  }
  breakdown.push(`Toplam harcanan: ${fmt(out)} kcal`);
  document.getElementById("energyBreakdown").textContent = breakdown.join(" · ");

  let note = `Bazal metabolizma ~${Math.round(bmr(profile))} kcal; aktiviteyle ~${Math.round(base)} kcal.`;
  if (missingMeals) note += ` ${missingMeals} öğünde kalori girilmedi.`;
  if (missingSport) note += ` ${missingSport} sporda kalori girilmedi; MET ile tahmin edildi.`;

  if (left > 0) {
    if (targetDeficit > 0) {
      const days = Math.ceil((left * 7700) / targetDeficit);
      note += ` Hedef hızınla yaklaşık ${days} gün.`;
    } else {
      note += " Şu an koruma modundasın; hedef için hız seç.";
    }
  } else {
    note += " Hedef kiloya ulaşmış görünüyorsun.";
  }

  document.getElementById("energyNote").textContent = note;
}

function waterGoalMl() {
  const byWeight = Math.round(Number(profile.weight) * 35);
  return Number.isFinite(byWeight) && byWeight > 0
    ? Math.max(1500, byWeight)
    : WATER_GOAL;
}

function dayEnergy(dateKey) {
  const raw = state[dateKey];
  if (!raw || typeof raw !== "object") return null;

  const meals = Array.isArray(raw.meals) ? raw.meals : [];
  const sport = Array.isArray(raw.sport) ? raw.sport : [];
  const water = Array.isArray(raw.water) ? raw.water : [];

  const intake = meals.reduce((sum, x) => sum + Number(x.kcal || 0), 0);
  const exercise = sport.reduce((sum, x) => {
    const entered = Number(x.kcal || 0);
    return sum + (entered > 0 ? entered : estimateSportKcal(x.name, x.minutes, profile.weight));
  }, 0);
  const out = tdee(profile) + exercise;

  return {
    meals,
    sport,
    water,
    intake,
    exercise,
    out,
    deficit: out - intake,
    hasKcal: meals.some((x) => Number(x.kcal) > 0),
  };
}

function formatDate(date) {
  return date.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function daysToGoal(leftKg, dailyDeficit) {
  if (leftKg <= 0) return 0;
  if (!(dailyDeficit > 0)) return null;
  return Math.ceil((leftKg * 7700) / dailyDeficit);
}

function cumulativeStats() {
  let totalDeficit = 0;
  let days = 0;
  for (const key of Object.keys(state)) {
    const info = dayEnergy(key);
    if (!info || !info.hasKcal) continue;
    totalDeficit += info.deficit;
    days++;
  }
  return { totalDeficit, days };
}

function renderReview() {
  const day = dayEnergy(selectedDate) || {
    meals: [],
    sport: [],
    water: [],
    intake: 0,
    exercise: 0,
    out: tdee(profile),
    deficit: tdee(profile),
    hasKcal: false,
  };

  const waterTotal = day.water.reduce((sum, x) => sum + Number(x.ml || 0), 0);
  const goal = waterGoalMl();
  const waterPct = goal ? (waterTotal / goal) * 100 : 0;
  const sportMinutes = day.sport.reduce((sum, x) => sum + Number(x.minutes || 0), 0);
  const englishMinutes = getDay().english.reduce(
    (sum, x) => sum + Number(x.minutes || 0),
    0
  );
  const targetDeficit = Number(profile.rate) || 0;
  const rawLeft = Number(profile.weight) - Number(profile.target);
  const { totalDeficit, days } = cumulativeStats();
  const items = [];

  // Su
  if (waterTotal === 0) {
    items.push({ status: "bad", text: `Su kaydı yok. Bugünkü hedef yaklaşık <strong>${goal} ml</strong>.` });
  } else if (waterPct >= 90) {
    items.push({ status: "good", text: `Su: <strong>${waterTotal} / ${goal} ml</strong> (%${Math.round(waterPct)}) — hedefe çok yakın.` });
  } else if (waterPct >= 50) {
    items.push({ status: "warn", text: `Su: <strong>${waterTotal} / ${goal} ml</strong> (%${Math.round(waterPct)}) — hedefin altında, gün içinde tamamla.` });
  } else {
    items.push({ status: "bad", text: `Su: <strong>${waterTotal} / ${goal} ml</strong> (%${Math.round(waterPct)}) — çok az.` });
  }

  // Yemek
  if (day.meals.length === 0) {
    items.push({ status: "bad", text: "Yemek kaydı yok; kalori açığı hesabı eksik kalıyor." });
  } else {
    const missing = day.meals.filter((x) => !Number(x.kcal)).length;
    let text = `Yemek: <strong>${day.meals.length} öğün</strong>, <strong>${Math.round(day.intake)} kcal</strong>.`;
    if (missing > 0) {
      text += ` ${missing} öğünde kalori girilmedi; gerçek toplam daha yüksek olabilir.`;
    }
    items.push({ status: missing > 0 ? "warn" : "good", text });
  }

  // Spor
  if (sportMinutes === 0) {
    items.push({ status: "warn", text: "Spor kaydı yok. 30 dk tempolu yürüyüş bile ~100–150 kcal yakar." });
  } else {
    items.push({
      status: "good",
      text: `Spor: <strong>${sportMinutes} dk</strong>, tahmini <strong>${Math.round(day.exercise)} kcal</strong> yakıldı (MET).`,
    });
  }

  // Enerji
  const balance = day.intake - day.out;
  if (!day.hasKcal) {
    items.push({
      status: "info",
      text: `Enerji dengesi için kalori girilmedi. Tahmini harcama: <strong>${Math.round(day.out)} kcal</strong>.`,
    });
  } else if (balance < 0) {
    const grams = Math.round(((-balance / 7700) * 1000));
    if (-balance > 1000) {
      items.push({
        status: "bad",
        text: `<strong>${Math.round(-balance)} kcal açık</strong> çok yüksek; kas kaybı ve halsizlik riski. 500–750 kcal daha sürdürülebilir.`,
      });
    } else if (targetDeficit && -balance > targetDeficit + 300) {
      items.push({
        status: "warn",
        text: `<strong>${Math.round(-balance)} kcal açık</strong> (≈${grams} g) — hedef hızının üzerinde. Uzun sürede zorlanabilirsin.`,
      });
    } else {
      items.push({
        status: "good",
        text: `<strong>${Math.round(-balance)} kcal açık</strong> (≈${grams} g yağ) — hedefe uygun gidiyorsun.`,
      });
    }
  } else if (balance === 0) {
    items.push({ status: "info", text: "Enerji dengesi tam: aldığın kadar harcadın." });
  } else {
    items.push({
      status: "warn",
      text: `<strong>${Math.round(balance)} kcal fazla</strong> — bugün hedefin üzerinde kaldın.`,
    });
  }

  // Hedef
  if (rawLeft <= 0) {
    items.push({ status: "good", text: "Hedef kiloya ulaşmış görünüyorsun. 🎉" });
  } else if (targetDeficit > 0) {
    const need = daysToGoal(rawLeft, targetDeficit);
    const date = new Date();
    date.setDate(date.getDate() + need);
    items.push({
      status: "info",
      text: `Hedefe <strong>${rawLeft.toFixed(1)} kg</strong> kaldı. Hedef hızla ~<strong>${need} gün</strong> → ${formatDate(date)}.`,
    });
  } else {
    items.push({ status: "warn", text: `Hedefe ${rawLeft.toFixed(1)} kg kaldı ama hız “Korumak” seçili.` });
  }

  // İngilizce
  items.push({
    status: englishMinutes > 0 ? "good" : "info",
    text:
      englishMinutes > 0
        ? `İngilizce: <strong>${englishMinutes} dk</strong> çalışma kaydedildi.`
        : "İngilizce çalışması kaydedilmedi.",
  });

  document.getElementById("reviewList").innerHTML = items
    .map(
      (item) =>
        `<li class="review-item ${item.status}"><span class="dot"></span><span>${item.text}</span></li>`
    )
    .join("");

  // Toplamlar
  const avg = days > 0 ? totalDeficit / days : 0;
  const projectionDeficit = targetDeficit > 0 ? targetDeficit : avg;
  const totalKg = totalDeficit / 7700;

  document.getElementById("totalDeficit").textContent =
    `${totalDeficit >= 0 ? "" : "+"}${Math.round(Math.abs(totalDeficit))} kcal`;
  document.getElementById("totalChange").textContent =
    days === 0
      ? "—"
      : `${totalKg >= 0 ? "−" : "+"}${Math.abs(totalKg).toFixed(2)} kg`;
  document.getElementById("avgDeficit").textContent =
    days === 0 ? "—" : `${Math.round(avg)} kcal`;
  document.getElementById("reviewLeft").textContent =
    rawLeft > 0 ? `${rawLeft.toFixed(1)} kg` : "Hedefe ulaşıldı 🎉";
  document.getElementById("recordedDays").textContent = String(days);
  document.getElementById("proteinGoal").textContent =
    `${Math.round(Number(profile.weight) * 1.6)} g`;

  if (rawLeft <= 0) {
    document.getElementById("goalDate").textContent = "Hedefe ulaşıldı 🎉";
  } else if (projectionDeficit > 0) {
    const need = daysToGoal(rawLeft, projectionDeficit);
    if (need > 1825) {
      document.getElementById("goalDate").textContent = "5 yıldan fazla";
    } else {
      const date = new Date();
      date.setDate(date.getDate() + need);
      document.getElementById("goalDate").textContent = formatDate(date);
    }
  } else {
    document.getElementById("goalDate").textContent = "—";
  }

  document.getElementById("reviewPill").textContent =
    day.meals.length || sportMinutes
      ? `${day.meals.length} öğün · ${sportMinutes} dk`
      : "kayıt bekleniyor";
}

function dayHasAny(day) {
  if (!day || typeof day !== "object") return false;
  return ["english", "water", "meals", "sport"].some(
    (key) => Array.isArray(day[key]) && day[key].length > 0
  );
}

function summarizeHistoryDay(key) {
  const day = state[key];
  const water = Array.isArray(day?.water)
    ? day.water.reduce((sum, item) => sum + Number(item.ml || 0), 0)
    : 0;
  const english = Array.isArray(day?.english)
    ? day.english.reduce((sum, item) => sum + Number(item.minutes || 0), 0)
    : 0;
  const meals = Array.isArray(day?.meals) ? day.meals : [];
  const sport = Array.isArray(day?.sport) ? day.sport : [];
  const mealKcal = meals.reduce((sum, item) => sum + Number(item.kcal || 0), 0);
  const sportMinutes = sport.reduce(
    (sum, item) => sum + Number(item.minutes || 0),
    0
  );
  const sportKcal = sport.reduce((sum, item) => {
    const entered = Number(item.kcal || 0);
    return (
      sum +
      (entered > 0
        ? entered
        : estimateSportKcal(item.name, item.minutes, profile.weight))
    );
  }, 0);
  const hasKcal = meals.some((item) => Number(item.kcal) > 0);
  const missingKcal = meals.filter((item) => !Number(item.kcal)).length;

  return {
    key,
    hasAny: dayHasAny(day),
    water,
    english,
    mealCount: meals.length,
    mealKcal,
    missingKcal,
    sportMinutes,
    sportKcal,
    hasKcal,
    deficit: tdee(profile) + sportKcal - mealKcal,
  };
}

function defaultHistoryRange(forAll = true) {
  const recordedKeys = Object.keys(state)
    .filter((key) => cleanDateKey(key) && dayHasAny(state[key]))
    .sort();
  const today = todayString();
  const first = recordedKeys[0] || today;
  const last = recordedKeys[recordedKeys.length - 1] || today;
  const deadline = cleanDateKey(profile.deadline);
  const fallbackEnd = last > today ? last : today;
  let end = forAll ? deadline || fallbackEnd : fallbackEnd;
  let start = first;
  if (end < start) end = start;
  return { start, end };
}

function historyDayRow(key, info, today) {
  const date = parseDateKey(key);
  const label = `${date.getDate()} ${date.toLocaleDateString("tr-TR", {
    weekday: "short",
  })}`;
  const isFuture = key > today;
  const fmt = (value) => Math.round(value).toLocaleString("tr-TR");
  const tags = [];

  if (info.water > 0) tags.push(`💧 ${fmt(info.water)} ml`);
  if (info.english > 0) tags.push(`📘 ${fmt(info.english)} dk`);
  if (info.mealCount > 0) {
    tags.push(
      `🍽 ${info.mealCount} öğün${
        info.mealKcal > 0 ? ` · ${fmt(info.mealKcal)} kcal` : " · kcal yok"
      }${info.missingKcal ? ` · ${info.missingKcal} eksik` : ""}`
    );
  }
  if (info.sportMinutes > 0) {
    tags.push(
      `🏃 ${fmt(info.sportMinutes)} dk · ${fmt(info.sportKcal)} kcal`
    );
  }
  if (info.hasKcal) {
    tags.push(
      info.deficit >= 0
        ? `⚖️ ${fmt(info.deficit)} kcal açık`
        : `⚖️ ${fmt(-info.deficit)} kcal fazla`
    );
  } else if (info.mealCount > 0) {
    tags.push("⚖️ kalori eksik");
  }

  const body = tags.length
    ? tags.map((tag) => `<span class="history-tag">${esc(tag)}</span>`).join("")
    : `<span class="history-none">${isFuture ? "henüz gelmedi" : "kayıt yok"}</span>`;

  const classes = ["history-day"];
  if (key === today) classes.push("today");
  if (key === selectedDate) classes.push("selected");
  if (isFuture) classes.push("future");
  if (!info.hasAny) classes.push("no-data");

  return `<button class="${classes.join(" ")}" type="button" data-date="${key}">
    <span class="history-date">${esc(label)}</span>
    <span class="history-body">${body}</span>
  </button>`;
}

function renderHistory() {
  const startEl = document.getElementById("historyStart");
  const endEl = document.getElementById("historyEnd");
  const listEl = document.getElementById("historyList");
  const summaryEl = document.getElementById("historySummary");
  const hintEl = document.getElementById("historyHint");
  const pillEl = document.getElementById("historyPill");
  if (!startEl || !endEl || !listEl) return;

  const defaults = defaultHistoryRange(true);
  if (!startEl.value) startEl.value = defaults.start;
  if (!endEl.value) endEl.value = defaults.end;

  let start = cleanDateKey(startEl.value) || defaults.start;
  let end = cleanDateKey(endEl.value) || defaults.end;
  if (end < start) {
    const swap = start;
    start = end;
    end = swap;
  }
  startEl.value = start;
  endEl.value = end;

  const today = todayString();
  const totalDays = Math.max(1, dayDiff(start, end) + 1);
  const summaries = new Map();
  for (let i = 0; i < totalDays; i++) {
    const key = addDays(start, i);
    if (!key) break;
    summaries.set(key, summarizeHistoryDay(key));
  }

  const fmt = (value) => Math.round(value).toLocaleString("tr-TR");
  const groups = [];
  const groupMap = new Map();
  let recorded = 0;
  let kcalDays = 0;
  let totalDeficit = 0;

  for (const [key, info] of summaries) {
    if (info.hasAny) recorded++;
    if (info.hasKcal) {
      kcalDays++;
      totalDeficit += info.deficit;
    }

    const monthKey = key.slice(0, 7);
    let group = groupMap.get(monthKey);
    if (!group) {
      const date = parseDateKey(key);
      group = {
        key: monthKey,
        label: date.toLocaleDateString("tr-TR", {
          month: "long",
          year: "numeric",
        }),
        days: [],
        recorded: 0,
        kcalDays: 0,
        deficit: 0,
      };
      groupMap.set(monthKey, group);
      groups.push(group);
    }

    group.days.push({ key, info });
    if (info.hasAny) group.recorded++;
    if (info.hasKcal) {
      group.kcalDays++;
      group.deficit += info.deficit;
    }
  }

  const totalKg = totalDeficit / 7700;
  const rawLeft = Number(profile.weight) - Number(profile.target);
  const deadline = cleanDateKey(profile.deadline);
  const leftDays = deadline ? dayDiff(today, deadline) : null;

  const deficitText =
    kcalDays === 0
      ? "—"
      : totalDeficit >= 0
        ? `${fmt(totalDeficit)} kcal`
        : `+${fmt(-totalDeficit)} kcal fazla`;
  const changeText =
    kcalDays === 0
      ? "—"
      : `${totalKg >= 0 ? "−" : "+"}${Math.abs(totalKg).toFixed(2)} kg`;
  const leftText =
    rawLeft > 0 ? `${rawLeft.toFixed(1)} kg` : "ulaşıldı 🎉";
  const leftDaysText =
    leftDays === null
      ? "—"
      : leftDays > 0
        ? `${leftDays} gün`
        : leftDays === 0
          ? "bugün"
          : `${Math.abs(leftDays)} gün geçti`;

  summaryEl.innerHTML = `
    <div class="energy-stat"><span>Kayıtlı gün</span><strong>${recorded} / ${totalDays}</strong></div>
    <div class="energy-stat"><span>Toplam açık</span><strong>${deficitText}</strong></div>
    <div class="energy-stat"><span>Tahmini değişim</span><strong>${changeText}</strong></div>
    <div class="energy-stat"><span>Hedefe kalan</span><strong>${leftText}</strong></div>
    <div class="energy-stat"><span>Hedef tarih</span><strong>${deadline ? formatShortDate(deadline) : "—"}</strong></div>
    <div class="energy-stat"><span>Kalan gün</span><strong>${leftDaysText}</strong></div>
  `;

  const openAll = groups.length <= 2;
  listEl.innerHTML = groups
    .map((group) => {
      const open =
        openAll ||
        group.recorded > 0 ||
        group.key === today.slice(0, 7) ||
        group.days.some((item) => item.key === selectedDate);
      const monthMeta =
        group.kcalDays > 0
          ? `${group.recorded}/${group.days.length} gün · ${
              group.deficit >= 0
                ? `${fmt(group.deficit)} kcal açık`
                : `${fmt(-group.deficit)} kcal fazla`
            }`
          : `${group.recorded}/${group.days.length} gün · kalori eksik`;

      return `<details class="history-month" ${open ? "open" : ""}>
        <summary>
          <span class="history-month-name">${esc(group.label)}</span>
          <span class="history-month-meta">${esc(monthMeta)}</span>
        </summary>
        <div class="history-days">
          ${group.days
            .map((item) => historyDayRow(item.key, item.info, today))
            .join("")}
        </div>
      </details>`;
    })
    .join("");

  pillEl.textContent = `${recorded} / ${totalDays} gün`;

  const hintParts = [
    "Bir güne tıklayınca o güne gider. Aylara tıklayarak açıp kapatabilirsin.",
  ];
  if (deadline) {
    hintParts.push(
      `Hedef tarih ${formatShortDate(deadline)}; ${
        leftDays > 0
          ? `${leftDays} gün kaldı.`
          : leftDays === 0
            ? "bugün son gün."
            : `${Math.abs(leftDays)} gün önce geçti.`
      }`
    );
  } else {
    hintParts.push("Hedef tarih için profilden bir tarih seç.");
  }
  hintParts.push("2027’de 29 Şubat yok; en yakın 29 Şubat 2028.");
  hintEl.textContent = hintParts.join(" ");
}

function render() {
  getDay();

  const english = state[selectedDate].english;
  const water = state[selectedDate].water;
  const meals = state[selectedDate].meals;
  const sport = state[selectedDate].sport;

  const waterTotal = water.reduce((sum, x) => sum + Number(x.ml || 0), 0);
  const englishTotal = english.reduce((sum, x) => sum + Number(x.minutes || 0), 0);
  const sportTotal = sport.reduce((sum, x) => sum + Number(x.minutes || 0), 0);

  document.getElementById("sumWater").textContent = `${waterTotal} ml`;
  document.getElementById("sumEnglish").textContent = `${englishTotal} dk`;
  document.getElementById("sumSport").textContent = `${sportTotal} dk`;
  document.getElementById("sumMeals").textContent = String(meals.length);

  const waterGoal = waterGoalMl();
  const missingMealKcal = meals.filter((x) => !Number(x.kcal)).length;
  const estimatedSportCount = sport.filter((x) => !Number(x.kcal) || x.estimated).length;
  document.getElementById("waterPill").textContent = `${waterTotal} / ${waterGoal} ml`;
  document.getElementById("englishPill").textContent = `${englishTotal} dk`;
  document.getElementById("mealsPill").textContent =
    `${meals.length} öğün${missingMealKcal ? ` · ${missingMealKcal} eksik kcal` : ""}`;
  document.getElementById("sportPill").textContent =
    `${sportTotal} dk${estimatedSportCount ? " · tahmini" : ""}`;

  document.getElementById("waterBar").style.width =
    `${Math.min(100, (waterTotal / waterGoal) * 100)}%`;

  renderList(
    "english",
    english,
    (x) => x.activity,
    (x) => `${x.minutes} dk · ${x.time}${x.note ? " · " + x.note : ""}`
  );
  renderList(
    "water",
    water,
    (x) => `${x.ml} ml su`,
    (x) => x.time
  );
  renderList(
    "meals",
    meals,
    (x) => `${x.type}: ${x.text}`,
    (x) => `${x.kcal ? `${x.kcal} kcal` : "kalori girilmedi"} · ${x.time}`,
    (x) => (!Number(x.kcal)
      ? `<button class="add-kcal" type="button" data-type="meals" data-id="${esc(x.id)}">+ kcal</button>`
      : "")
  );
  renderList(
    "sport",
    sport,
    (x) => `${x.name} · ${x.minutes} dk`,
    (x) => {
      const entered = Number(x.kcal || 0);
      const kcal = entered > 0
        ? entered
        : estimateSportKcal(x.name, x.minutes, profile.weight);
      const estimated = entered <= 0 || x.estimated;
      return `${kcal} kcal (${estimated ? "tahmini" : "girilen"}) · ${x.time}`;
    }
  );

  renderWords();
  renderEnergy();
  renderReview();
  renderHistory();
  updateSportEstimate();
}

function addEntry(type, entry) {
  getDay()[type].push({ id: uid(), time: nowTime(), ...entry });
  saveState();
  render();
}

document.getElementById("englishForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const activity = document.getElementById("englishActivity").value.trim();
  const minutes = Number(document.getElementById("englishMinutes").value);
  const note = document.getElementById("englishNote").value.trim();
  if (!activity || !minutes) return;
  addEntry("english", { activity, minutes, note });
  e.target.reset();
  document.getElementById("englishMinutes").value = 15;
});

document.getElementById("waterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const ml = Number(document.getElementById("waterMl").value);
  if (!ml) return;
  addEntry("water", { ml });
});

document.querySelectorAll(".chip[data-ml]").forEach((btn) => {
  btn.addEventListener("click", () => {
    addEntry("water", { ml: Number(btn.dataset.ml) });
  });
});

document.getElementById("mealPreset").addEventListener("change", (e) => {
  if (e.target.value === "") return;
  const food = allFoods()[Number(e.target.value)];
  if (!food) return;
  document.getElementById("mealText").value = food.name;
  document.getElementById("mealKcal").value = food.kcal;
});

document.getElementById("mealsForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const type = document.getElementById("mealType").value;
  const text = document.getElementById("mealText").value.trim();
  const kcal = Number(document.getElementById("mealKcal").value) || 0;
  if (!text) return;
  addEntry("meals", { type, text, kcal });
  document.getElementById("mealText").value = "";
  document.getElementById("mealKcal").value = "";
  document.getElementById("mealPreset").value = "";
});

function addCustomFood() {
  const nameInput = document.getElementById("foodName");
  const kcalInput = document.getElementById("foodKcal");
  const name = nameInput.value.trim();
  const kcal = Number(kcalInput.value);

  if (!name || !Number.isFinite(kcal) || kcal <= 0) {
    alert("Yemek adını ve 0'dan büyük bir kalori değerini gir.");
    return;
  }

  customFoods.push({ id: uid(), name, kcal: Math.round(kcal) });
  saveCustomFoods();
  populateMealPresets();
  renderCustomFoods();
  nameInput.value = "";
  kcalInput.value = "";
  nameInput.focus();
}

document.getElementById("foodAddBtn").addEventListener("click", addCustomFood);

["foodName", "foodKcal"].forEach((id) => {
  document.getElementById(id).addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    event.preventDefault();
    addCustomFood();
  });
});

document.getElementById("customFoodList").addEventListener("click", (e) => {
  const useBtn = e.target.closest(".food-use");
  if (useBtn) {
    const food = customFoods.find((item) => item.id === useBtn.dataset.food);
    if (!food) return;
    document.getElementById("mealText").value = food.name;
    document.getElementById("mealKcal").value = String(food.kcal);
    document.getElementById("mealText").focus();
    return;
  }

  const delBtn = e.target.closest(".food-del");
  if (!delBtn) return;
  customFoods = customFoods.filter((item) => item.id !== delBtn.dataset.food);
  saveCustomFoods();
  populateMealPresets();
  renderCustomFoods();
});

document.getElementById("sportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("sportName").value.trim();
  const minutes = Number(document.getElementById("sportMinutes").value);
  const entered = Number(document.getElementById("sportKcal").value) || 0;
  if (!name || !minutes) return;
  const kcal = entered > 0
    ? entered
    : estimateSportKcal(name, minutes, profile.weight);
  addEntry("sport", { name, minutes, kcal, estimated: entered <= 0 });
  e.target.reset();
  document.getElementById("sportMinutes").value = 30;
  updateSportEstimate();
});

["sportName", "sportMinutes", "sportKcal"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateSportEstimate);
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-kcal");
  if (!btn) return;
  const { type, id } = btn.dataset;
  const entries = getDay()[type];
  if (!Array.isArray(entries)) return;
  const entry = entries.find((x) => x.id === id);
  if (!entry) return;

  const raw = prompt(
    `"${entry.text || entry.name}" için kalori (kcal):`,
    entry.kcal || ""
  );
  if (raw === null) return;

  const kcal = Number(String(raw).replace(",", "."));
  if (!Number.isFinite(kcal) || kcal <= 0) {
    alert("0'dan büyük bir kalori değeri gir.");
    return;
  }

  entry.kcal = Math.round(kcal);
  saveState();
  render();
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".del");
  if (!btn) return;
  const { type, id } = btn.dataset;
  if (!lists[type]) return;
  getDay()[type] = getDay()[type].filter((x) => x.id !== id);
  saveState();
  render();
});

document.addEventListener("click", (e) => {
  const speakBtn = e.target.closest(".speak");
  if (speakBtn) {
    speak(speakBtn.dataset.word);
    return;
  }

  const learnBtn = e.target.closest(".learn");
  if (learnBtn) {
    const word = learnBtn.dataset.learn;
    if (isLearned(word)) {
      delete learnedArchive[word];
    } else {
      learnedArchive[word] = selectedDate;
    }
    quiz = null;
    saveLearned();
    renderWords();
    return;
  }

  const unlearnBtn = e.target.closest(".unlearn");
  if (!unlearnBtn) return;
  delete learnedArchive[unlearnBtn.dataset.word];
  quiz = null;
  saveLearned();
  renderWords();
});

document.getElementById("quizStart").addEventListener("click", startQuiz);

document.getElementById("quizBody").addEventListener("click", (e) => {
  const option = e.target.closest(".quiz-option");
  if (option && quiz && !quiz.answered) {
    quiz.chosen = Number(option.dataset.quizOption);
    quiz.answered = true;
    if (quiz.options[quiz.chosen] === quiz.queue[quiz.index].tr) {
      quiz.correct++;
    }
    renderQuiz();
    return;
  }

  if (e.target.closest("#quizNext")) {
    quiz.index++;
    quiz.answered = false;
    quiz.chosen = null;
    quiz.options = null;
    renderQuiz();
    return;
  }

  if (e.target.closest("#quizRestart")) {
    startQuiz();
  }
});

document.getElementById("historyList").addEventListener("click", (e) => {
  const row = e.target.closest(".history-day");
  if (!row) return;
  const date = cleanDateKey(row.dataset.date);
  if (!date) return;
  selectedDate = date;
  dateInput.value = date;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

["historyStart", "historyEnd"].forEach((id) => {
  document.getElementById(id).addEventListener("change", renderHistory);
});

function setHistoryRange(daysBack) {
  const end = todayString();
  document.getElementById("historyStart").value = addDays(end, -daysBack);
  document.getElementById("historyEnd").value = end;
  renderHistory();
}

document.getElementById("historyWeek").addEventListener("click", () => {
  setHistoryRange(6);
});

document.getElementById("historyMonth").addEventListener("click", () => {
  setHistoryRange(29);
});

document.getElementById("historyAll").addEventListener("click", () => {
  const range = defaultHistoryRange(true);
  document.getElementById("historyStart").value = range.start;
  document.getElementById("historyEnd").value = range.end;
  renderHistory();
});

document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const previousDeadline = cleanDateKey(profile.deadline);
  profile = sanitizeProfile({
    gender: document.getElementById("profileGender").value,
    age: document.getElementById("profileAge").value,
    height: document.getElementById("profileHeight").value,
    weight: document.getElementById("profileWeight").value,
    target: document.getElementById("profileTarget").value,
    activity: document.getElementById("profileActivity").value,
    rate: document.getElementById("profileRate").value,
    deadline: document.getElementById("profileDeadline").value,
  });
  saveProfile();
  fillProfileForm();
  if (previousDeadline !== cleanDateKey(profile.deadline)) {
    document.getElementById("historyStart").value = "";
    document.getElementById("historyEnd").value = "";
  }
  render();
});

dateInput.addEventListener("change", () => {
  selectedDate = dateInput.value || todayString();
  dateInput.value = selectedDate;
  render();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (!confirm("Bu günün tüm kayıtları silinsin mi?")) return;
  state[selectedDate] = emptyDay();
  saveState();
  render();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const payload = {
    app: "gunluk-takip",
    version: 3,
    exportedAt: new Date().toISOString(),
    days: state,
    customFoods,
    learned: learnedArchive,
    wordPlans,
    profile,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `gunluk-takip-yedek-${selectedDate}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

const importFile = document.getElementById("importFile");
document.getElementById("importBtn").addEventListener("click", () => {
  importFile.click();
});

importFile.addEventListener("change", async () => {
  const file = importFile.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Geçersiz dosya");
    }

    const isNewFormat =
      parsed.app === "gunluk-takip" &&
      parsed.days &&
      typeof parsed.days === "object" &&
      !Array.isArray(parsed.days);
    const days = isNewFormat ? parsed.days : parsed;

    if (!days || typeof days !== "object" || Array.isArray(days)) {
      throw new Error("Geçersiz dosya");
    }

    if (!confirm("Mevcut verilerin üzerine yazılsın mı?")) return;

    state = days;
    if (isNewFormat && Array.isArray(parsed.customFoods)) {
      customFoods = sanitizeFoods(parsed.customFoods);
    }
    if (isNewFormat && parsed.learned !== undefined) {
      learnedArchive = sanitizeLearned(parsed.learned);
    }
    if (isNewFormat && parsed.wordPlans !== undefined) {
      wordPlans = sanitizeWordPlans(parsed.wordPlans);
    }
    if (isNewFormat && parsed.profile) {
      profile = sanitizeProfile(parsed.profile);
      saveProfile();
      fillProfileForm();
    }
    quiz = null;
    document.getElementById("historyStart").value = "";
    document.getElementById("historyEnd").value = "";
    getDay();
    saveState();
    saveCustomFoods();
    saveLearned();
    saveWordPlans();
    populateMealPresets();
    renderCustomFoods();
    render();
  } catch {
    alert("Dosya okunamadı. Geçerli bir JSON yedeği seç.");
  } finally {
    importFile.value = "";
  }
});

populateMealPresets();
renderCustomFoods();
fillProfileForm();
dateInput.value = selectedDate;
render();
