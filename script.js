// Inburgeringsexamen voor Merel

// Omtrek gebaseerd op echte Natural Earth (public domain) coördinaten van Nederland.
const NL_OUTLINE_PATH = "M 227.7,399.9 L 219.2,399.6 L 211.1,399.4 L 206.9,398.7 L 202.4,396.6 L 202.3,396.6 L 200.3,392.3 L 197.8,387.1 L 198.5,383.9 L 206.0,374.9 L 207.1,372.4 L 206.3,371.0 L 207.1,367.1 L 212.9,353.6 L 213.6,348.2 L 211.1,344.4 L 207.3,342.1 L 195.2,338.1 L 189.4,332.5 L 186.7,327.6 L 184.0,326.2 L 180.0,327.9 L 170.0,329.7 L 161.8,327.0 L 152.2,317.7 L 149.9,309.4 L 148.7,303.0 L 146.3,300.8 L 143.1,304.1 L 139.0,309.3 L 130.9,309.9 L 128.6,308.7 L 128.2,305.8 L 127.7,303.1 L 125.5,299.7 L 123.1,297.8 L 112.8,307.3 L 109.0,307.3 L 104.1,303.6 L 101.7,300.0 L 96.5,302.1 L 91.7,306.5 L 93.3,314.9 L 90.8,316.4 L 84.9,315.7 L 78.3,312.2 L 70.9,310.1 L 59.7,304.4 L 44.1,309.1 L 33.3,303.5 L 24.3,302.9 L 18.6,298.5 L 12.6,290.9 L 16.9,286.0 L 21.0,284.3 L 37.5,283.3 L 49.5,286.3 L 71.1,302.7 L 76.6,302.5 L 82.4,300.5 L 79.4,296.0 L 74.0,293.9 L 66.0,289.5 L 59.6,283.3 L 74.6,281.3 L 72.5,278.1 L 70.6,272.7 L 54.7,253.7 L 57.4,248.6 L 61.4,237.6 L 66.4,228.4 L 70.3,225.9 L 76.8,219.5 L 91.0,200.4 L 100.0,184.9 L 106.7,166.5 L 116.5,115.9 L 119.4,107.3 L 124.2,97.8 L 130.1,99.5 L 134.2,102.3 L 148.9,95.1 L 174.0,76.3 L 181.4,60.1 L 188.7,52.6 L 217.6,37.9 L 233.5,33.5 L 258.1,32.4 L 275.9,29.8 L 297.3,28.8 L 305.4,37.9 L 310.1,44.5 L 317.7,48.2 L 329.5,50.7 L 328.8,63.8 L 328.9,89.7 L 328.0,94.3 L 322.7,105.2 L 317.1,124.9 L 315.6,137.7 L 313.9,140.2 L 291.5,140.1 L 288.3,142.4 L 287.9,145.2 L 289.0,148.5 L 288.5,151.8 L 286.7,154.5 L 287.7,158.7 L 291.6,163.6 L 298.6,166.6 L 306.2,166.9 L 310.1,166.3 L 313.0,169.8 L 315.8,175.1 L 315.6,181.9 L 314.5,190.9 L 310.9,199.2 L 300.5,208.9 L 295.9,212.2 L 291.6,214.0 L 289.5,216.5 L 288.5,219.7 L 288.8,222.6 L 296.1,230.3 L 295.9,232.1 L 293.8,236.1 L 291.0,239.9 L 272.0,247.7 L 264.2,247.1 L 259.7,251.0 L 258.3,251.8 L 253.4,248.2 L 242.3,244.0 L 238.2,245.5 L 235.9,247.7 L 228.9,250.5 L 223.9,254.8 L 223.9,260.4 L 232.7,274.7 L 235.8,277.5 L 236.0,282.9 L 240.2,289.6 L 244.6,298.1 L 245.1,303.4 L 244.6,308.9 L 242.3,316.6 L 234.7,334.6 L 234.6,338.1 L 235.2,340.7 L 237.8,341.4 L 239.8,342.8 L 239.2,345.2 L 225.0,357.7 L 223.1,359.9 L 217.1,359.3 L 216.2,361.4 L 217.0,364.7 L 219.4,367.7 L 224.5,369.2 L 228.8,372.4 L 232.3,378.6 L 227.7,399.9 Z M 78.3,312.2 L 77.1,317.4 L 73.8,323.2 L 62.6,331.4 L 50.9,336.9 L 44.9,336.2 L 40.7,333.4 L 38.5,330.4 L 32.3,327.5 L 23.7,326.0 L 18.4,329.2 L 14.5,332.1 L 11.2,331.6 L 8.7,329.2 L 6.8,325.4 L 4.2,313.4 L 10.6,311.2 L 24.5,310.4 L 35.2,314.6 L 49.3,316.6 L 60.1,310.9 L 68.6,315.8 L 78.3,312.2 Z M 54.9,263.5 L 63.1,271.0 L 64.9,273.5 L 65.5,276.0 L 55.0,279.0 L 43.9,269.8 L 36.5,272.0 L 33.7,267.6 L 33.7,264.9 L 41.3,262.6 L 54.9,263.5 Z M 134.1,79.9 L 125.7,89.7 L 120.6,86.9 L 119.1,84.7 L 121.7,77.1 L 134.1,64.4 L 134.1,79.9 Z M 152.9,47.2 L 137.3,57.3 L 135.9,55.7 L 146.0,46.9 L 152.9,47.2 Z M 171.3,36.4 L 163.4,37.5 L 159.8,35.6 L 178.8,30.1 L 190.8,28.5 L 193.0,29.2 L 171.3,36.4 Z M 222.3,26.4 L 205.6,28.6 L 200.0,26.9 L 199.0,25.3 L 203.6,24.4 L 217.8,24.1 L 222.2,25.5 L 222.3,26.4 Z M 256.4,19.2 L 244.6,23.9 L 241.7,22.9 L 242.4,21.6 L 252.8,18.6 L 256.4,19.2 Z M 290.4,9.3 L 282.5,9.8 L 284.8,6.1 L 292.0,3.4 L 296.0,3.4 L 290.4,9.3 Z";

const WAAL_PATH = "M 245.2,249.0 L 230.8,243.4 L 215.6,248.3 L 194.4,249.7 L 180.1,242.8 L 152.2,248.3 L 141.2,251.0 L 126.8,252.4 L 115.8,253.8 L 101.4,244.1 L 99.8,238.6 L 84.5,234.5 L 69.3,230.3";
const LEK_PATH = "M 245.2,249.0 L 230.8,243.4 L 225.7,235.9 L 219.8,230.3 L 202.9,233.1 L 190.2,232.4 L 172.5,230.3 L 152.2,233.1 L 139.5,233.8 L 131.0,234.5 L 122.6,237.2 L 111.6,241.4 L 104.0,241.4";
const IJSSEL_PATH = "M 245.2,249.0 L 230.8,243.4 L 225.7,235.9 L 219.8,230.3 L 228.3,231.7 L 236.7,227.6 L 241.8,216.6 L 245.2,208.3 L 241.8,193.1 L 238.4,175.2 L 235.9,157.2 L 224.0,149.7 L 216.4,147.6";

const RIVER_MAP_LETTERED = `
<svg viewBox="0 0 338 400" class="river-map" xmlns="http://www.w3.org/2000/svg">
  <path d="${NL_OUTLINE_PATH}" fill="#dce9f7" stroke="#8aa9c9" stroke-width="1.5"/>
  <path d="${WAAL_PATH}" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <path d="${LEK_PATH}" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <path d="${IJSSEL_PATH}" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <circle cx="152.2" cy="248.3" r="10" fill="#ff7a1a"/><text x="152.2" y="252.3" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">A</text>
  <circle cx="131.0" cy="234.5" r="10" fill="#ff7a1a"/><text x="131.0" y="238.5" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">B</text>
  <circle cx="238.4" cy="175.2" r="10" fill="#ff7a1a"/><text x="238.4" y="179.2" font-size="11" text-anchor="middle" fill="#fff" font-weight="700">C</text>
  <text x="250" y="90" font-size="11" fill="#555">Duitsland &#8594;</text>
  <text x="15" y="190" font-size="11" fill="#555">Noordzee</text>
</svg>
<p class="map-caption">Echte omtrek van Nederland (rivierlopen vereenvoudigd)</p>`;

const RIVER_MAP_REVEAL = `
<svg viewBox="0 0 338 400" class="river-map" xmlns="http://www.w3.org/2000/svg">
  <path d="${NL_OUTLINE_PATH}" fill="#dce9f7" stroke="#8aa9c9" stroke-width="1.5"/>
  <path d="${WAAL_PATH}" fill="none" stroke="#1f9d55" stroke-width="3"/>
  <path d="${LEK_PATH}" fill="none" stroke="#ff7a1a" stroke-width="3"/>
  <path d="${IJSSEL_PATH}" fill="none" stroke="#d64545" stroke-width="3"/>
  <text x="250" y="90" font-size="11" fill="#555">Duitsland &#8594;</text>
  <text x="15" y="190" font-size="11" fill="#555">Noordzee</text>
</svg>
<p class="map-legend">
  <span style="color:#1f9d55">&#9632;</span> Waal &nbsp;
  <span style="color:#ff7a1a">&#9632;</span> Lek &nbsp;
  <span style="color:#d64545">&#9632;</span> IJssel
</p>
<p class="map-caption">Echte omtrek van Nederland (rivierlopen vereenvoudigd)</p>`;

const CATEGORIES = [
  {
    title: "Nederlandse cultuur",
    label: "het dagelijks leven in Nederland",
    icon: "🧀",
    questions: [
      {
        question: "Het regent pijpenstelen. Hoe reageert een geboren en getogen Nederlander hierop?",
        options: [
          "Blijft binnen tot het overdrijft",
          "Pakt gewoon de fiets, een regenjas erover",
          "Belt direct het rampenteam",
        ],
        correctIndex: 1,
        feedbackCorrect: "Precies. Regen is hier geen reden om iets af te zeggen.",
        feedbackWrong: "Nee! Regen stopt hier helemaal niemand. Zeker niet op de fiets.",
      },
      {
        question: "Het is etenstijd bij een Nederlands gezin. Hoe laat is dat ongeveer?",
        options: [
          "17:30",
          "17:45",
          "18:00",
        ],
        correctIndex: 0,
        feedbackCorrect: "Klopt. 17:30, op de kop af, en daarna is de keuken dicht.",
        feedbackWrong: "Nee, hier wordt om 17:30 gegeten. Punt.",
      },
    ],
  },
  {
    title: "Geschiedenis",
    label: "de Nederlandse geschiedenis",
    icon: "📜",
    questions: [
      {
        question: "In welk jaar werd de Republiek der Zeven Verenigde Nederlanden gesticht?",
        options: ["1581", "1648", "1795"],
        correctIndex: 0,
        feedbackCorrect: "Correct. In 1581 zwoeren de Nederlandse gewesten met het Plakkaat van Verlatinghe trouw af aan de Spaanse koning.",
        feedbackWrong: "Nee, dat was in 1581, met het Plakkaat van Verlatinghe.",
      },
    ],
  },
  {
    title: "Geografie",
    label: "de Nederlandse geografie",
    icon: "🗺️",
    questions: [
      {
        question: "Bekijk de kaart van het Nederlandse rivierengebied. Welke rivier is de Lek?",
        mapSvg: RIVER_MAP_LETTERED,
        revealSvg: RIVER_MAP_REVEAL,
        options: ["Rivier A", "Rivier B", "Rivier C"],
        correctIndex: 1,
        feedbackCorrect: "Correct! Rivier B is de Lek, de voortzetting van de Nederrijn.",
        feedbackWrong: "Helaas, Rivier B was de Lek.",
      },
    ],
  },
  {
    title: "Waar of niet waar",
    label: "waar of niet waar",
    icon: "🤔",
    questions: [
      {
        question: "Waar of niet waar: het gat in een cd of dvd is precies zo groot als een ouderwets dubbeltje.",
        options: ["Waar", "Niet waar"],
        correctIndex: 0,
        feedbackCorrect: "Waar! Philips-ontwikkelaar Joop Sinjou bepaalde de maat inderdaad met een dubbeltje.",
        feedbackWrong: "Toch waar! Philips-ontwikkelaar Joop Sinjou bepaalde de maat met een dubbeltje.",
      },
      {
        question: "Waar of niet waar: in Nederland zijn er meer fietsen dan inwoners.",
        options: ["Waar", "Niet waar"],
        correctIndex: 0,
        feedbackCorrect: "Waar! Nederland telt al jaren meer fietsen dan mensen.",
        feedbackWrong: "Toch waar! Nederland telt al jaren meer fietsen dan mensen.",
      },
    ],
  },
  {
    title: "Schattingsvraag",
    label: "een schatting",
    icon: "🔢",
    questions: [
      {
        type: "estimate",
        question: "Schattingsvraag: hoeveel vierkante kilometer land heeft Nederland door de eeuwen heen ongeveer op de zee gewonnen (ingepolderd)?",
        unit: "km²",
        correctValue: 1650,
        revealAnswerOnWrong: true,
        feedbackCorrect: "Goed geraden! Het is ongeveer 1.650 km², vooral dankzij de Zuiderzeewerken en de IJsselmeerpolders.",
        feedbackWrong: "Mooie poging, maar het juiste antwoord is ongeveer 1.650 km² (vooral dankzij de Zuiderzeewerken en de IJsselmeerpolders). Onthoud dit goed, want deze vraag kom je nog een keer tegen!",
      },
    ],
  },
];

const QUESTIONS = CATEGORIES.flatMap((cat) => cat.questions);

const TITLES_BY_ROUNDS = {
  1: "Geslaagd in één keer, perfect ingeburgerd",
  2: "Geslaagd na een strenge waarschuwing van de IND",
  default: "Eindelijk geslaagd, na de nodige meme-schaamte",
};

let currentIndex = 0;
let categoryIndex = 0;
let activeQuestions = [...CATEGORIES[0].questions];
let roundWrongQuestions = [];
let deportationShown = false;
let roundsTaken = 1;
let inRetryMode = false;

const screens = {
  intro: document.getElementById("screen-intro"),
  category: document.getElementById("screen-category"),
  quiz: document.getElementById("screen-quiz"),
  faarGate: document.getElementById("screen-faar-gate"),
  faarQuestion: document.getElementById("screen-faar-question"),
  loading: document.getElementById("screen-loading"),
  deportation: document.getElementById("screen-deportation"),
  phoneBlocked: document.getElementById("screen-phone-blocked"),
  grapje: document.getElementById("screen-grapje"),
  meme: document.getElementById("screen-meme"),
  result: document.getElementById("screen-result"),
};

const appCard = document.getElementById("app");
const mascot = document.getElementById("mascot");

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
}

document.getElementById("total-questions-label").textContent = QUESTIONS.length;
document.getElementById("q-total").textContent = QUESTIONS.length;

document.getElementById("btn-start").addEventListener("click", () => {
  roundWrongQuestions = [];
  deportationShown = false;
  roundsTaken = 1;
  inRetryMode = false;
  enterCategory(0);
});

document.getElementById("btn-retry").addEventListener("click", () => {
  sessionStorage.removeItem("examResult");
  showScreen("intro");
});

document.getElementById("btn-category-continue").addEventListener("click", () => {
  showScreen("quiz");
  renderQuestion();
});

function enterCategory(idx) {
  if (idx >= CATEGORIES.length) {
    showScreen("faarGate");
    return;
  }
  categoryIndex = idx;
  currentIndex = 0;
  activeQuestions = CATEGORIES[idx].questions;

  const cat = CATEGORIES[idx];
  const n = cat.questions.length;
  const intro = idx === 0 ? "Eerst" : "Nu";
  document.getElementById("category-icon").textContent = cat.icon;
  document.getElementById("category-title").textContent = cat.title;
  document.getElementById("category-text").textContent =
    `${intro} krijg je ${n} ${n === 1 ? "vraag" : "vragen"} over ${cat.label}.`;
  showScreen("category");
}

function renderQuestion() {
  const q = activeQuestions[currentIndex];
  document.getElementById("q-index").textContent = currentIndex + 1;
  document.getElementById("q-total").textContent = activeQuestions.length;
  document.getElementById("question-text").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("question-reveal").innerHTML = "";
  document.getElementById("question-extra").innerHTML = q.mapSvg || "";
  document.getElementById("btn-next").style.display = "none";
  mascot.textContent = "🧦";
  mascot.classList.remove("happy", "sad");

  const pct = (currentIndex / activeQuestions.length) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  if (q.type === "estimate") {
    renderEstimateInput(container, q);
    return;
  }

  q.options.forEach((optionText, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = optionText;
    btn.addEventListener("click", () => selectOption(i));
    container.appendChild(btn);
  });
}

function renderEstimateInput(container, q) {
  const wrapper = document.createElement("div");
  wrapper.className = "estimate-wrapper";

  const input = document.createElement("input");
  input.type = "number";
  input.className = "estimate-input";
  input.placeholder = `Jouw schatting in ${q.unit}`;

  const submitBtn = document.createElement("button");
  submitBtn.className = "btn";
  submitBtn.textContent = "Antwoord geven";
  submitBtn.addEventListener("click", () => {
    const value = Number(input.value);
    if (input.value === "" || Number.isNaN(value)) return;
    submitBtn.disabled = true;
    input.disabled = true;
    submitEstimate(value, q);
  });

  wrapper.appendChild(input);
  wrapper.appendChild(submitBtn);
  container.appendChild(wrapper);
}

function submitEstimate(value, q) {
  const isCorrect = value === q.correctValue;
  const feedback = document.getElementById("feedback");
  feedback.textContent = isCorrect ? q.feedbackCorrect : q.feedbackWrong;
  feedback.style.color = isCorrect ? "#1f9d55" : "#d64545";

  if (isCorrect) {
    mascot.textContent = "😄";
    mascot.classList.add("happy");
  } else {
    roundWrongQuestions.push(q);
    mascot.textContent = "😳";
    mascot.classList.add("sad");
    triggerShake();
  }

  document.getElementById("btn-next").style.display = "block";
}

function selectOption(selectedIndex) {
  const q = activeQuestions[currentIndex];
  const buttons = document.querySelectorAll(".option");
  buttons.forEach((b) => b.classList.add("disabled"));

  const isCorrect = selectedIndex === q.correctIndex;
  buttons[selectedIndex].classList.add(isCorrect ? "correct" : "wrong");

  const feedback = document.getElementById("feedback");
  feedback.textContent = isCorrect ? q.feedbackCorrect : q.feedbackWrong;
  feedback.style.color = isCorrect ? "#1f9d55" : "#d64545";

  if (q.revealSvg) {
    document.getElementById("question-reveal").innerHTML = q.revealSvg;
  }

  if (isCorrect) {
    mascot.textContent = "😄";
    mascot.classList.add("happy");
  } else {
    roundWrongQuestions.push(q);
    mascot.textContent = "😳";
    mascot.classList.add("sad");
    triggerShake();
  }

  document.getElementById("btn-next").style.display = "block";
}

function triggerShake() {
  appCard.classList.remove("shake");
  void appCard.offsetWidth; // forceer reflow zodat de animatie opnieuw start
  appCard.classList.add("shake");
}

document.getElementById("btn-next").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < activeQuestions.length) {
    renderQuestion();
  } else if (!inRetryMode) {
    enterCategory(categoryIndex + 1);
  } else {
    finishPass();
  }
});

const OOM_JASPER_ICON = "🧔";
const FAAR_OPTIONS = [
  { label: "Opa en oma", icon: "👴👵" },
  { label: "Tante Veer", icon: "😎" },
  { label: "Tante Stef", icon: "🤗" },
  { label: "Oom Jasper", icon: OOM_JASPER_ICON },
];
// Grotere pool dan er knoppen zijn, zodat een knop altijd naar een vrije plek kan
// springen in plaats van op een andere knop te gaan staan.
const FAAR_POSITIONS = [
  { top: "8%", left: "6%", rotate: "-6deg" },
  { top: "4%", left: "58%", rotate: "4deg" },
  { top: "58%", left: "4%", rotate: "5deg" },
  { top: "62%", left: "55%", rotate: "-4deg" },
  { top: "30%", left: "32%", rotate: "3deg" },
  { top: "6%", left: "30%", rotate: "-3deg" },
];

document.getElementById("btn-faar-no").addEventListener("click", finishPass);
document.getElementById("btn-faar-yes").addEventListener("click", () => {
  showScreen("faarQuestion");
  renderFaarQuestion();
});
document.getElementById("btn-faar-next").addEventListener("click", finishPass);

function placeFaarButton(btn, posIndex) {
  const pos = FAAR_POSITIONS[posIndex];
  btn.dataset.posIndex = posIndex;
  btn.style.top = pos.top;
  btn.style.left = pos.left;
  btn.style.transform = `rotate(${pos.rotate})`;
}

function renderFaarQuestion() {
  const container = document.getElementById("faar-answers");
  container.innerHTML = "";
  document.getElementById("faar-feedback").textContent = "";
  document.getElementById("btn-faar-next").style.display = "none";

  const shuffled = [...FAAR_OPTIONS].sort(() => Math.random() - 0.5);

  shuffled.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "faar-option";
    btn.innerHTML = `<span class="faar-icon">${opt.icon}</span><span>${opt.label}</span>`;
    placeFaarButton(btn, i);
    btn.addEventListener("click", () => handleFaarClick(btn, container));
    container.appendChild(btn);
  });
}

function handleFaarClick(btn, container) {
  const isOomJasper = btn.textContent.includes("Oom Jasper");

  if (isOomJasper) {
    document.querySelectorAll(".faar-option").forEach((b) => (b.style.pointerEvents = "none"));
    document.getElementById("faar-feedback").textContent = `Goedzo Faar, dat klopt helemaal! ${OOM_JASPER_ICON}`;
    document.getElementById("btn-faar-next").style.display = "block";
    return;
  }

  btn.innerHTML = `<span class="faar-icon">${OOM_JASPER_ICON}</span><span>Oom Jasper</span>`;

  const occupied = Array.from(container.querySelectorAll(".faar-option"))
    .filter((b) => b !== btn)
    .map((b) => Number(b.dataset.posIndex));
  const freeIndexes = FAAR_POSITIONS.map((_, i) => i).filter((i) => !occupied.includes(i));
  const chosenIndex = freeIndexes[Math.floor(Math.random() * freeIndexes.length)];

  btn.classList.remove("jumping");
  void btn.offsetWidth; // forceer reflow zodat de botsanimatie opnieuw start
  btn.classList.add("jumping");
  placeFaarButton(btn, chosenIndex);
}

function finishPass() {
  if (roundWrongQuestions.length === 0) {
    showScreen("loading");
    setTimeout(showResult, 1800);
  } else if (!deportationShown) {
    deportationShown = true;
    startDeportationSequence();
  } else {
    showScreen("meme");
  }
}

function startDeportationSequence() {
  showScreen("deportation");
  let secondsLeft = 9;
  const countdownEl = document.getElementById("countdown");
  countdownEl.textContent = secondsLeft;
  const timer = setInterval(() => {
    secondsLeft--;
    countdownEl.textContent = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(timer);
      showScreen("phoneBlocked");
      setTimeout(() => showScreen("grapje"), 3000);
    }
  }, 1000);
}

document.getElementById("btn-naar-herkansing").addEventListener("click", startRetryRound);
document.getElementById("btn-naar-herkansing-meme").addEventListener("click", startRetryRound);

function startRetryRound() {
  roundsTaken++;
  inRetryMode = true;
  activeQuestions = [...roundWrongQuestions];
  roundWrongQuestions = [];
  currentIndex = 0;
  showScreen("quiz");
  renderQuestion();
}

function showResult() {
  document.getElementById("progress-fill").style.width = "100%";
  const resultTitle = TITLES_BY_ROUNDS[roundsTaken] || TITLES_BY_ROUNDS.default;

  document.getElementById("score-text").textContent = roundsTaken;
  document.getElementById("result-title").textContent = resultTitle;
  showScreen("result");
  launchPepernoten();
  sessionStorage.setItem("examResult", JSON.stringify({ roundsTaken }));
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let lines = [];
  words.forEach((word) => {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  });
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return y + lines.length * lineHeight;
}

function downloadCertificate() {
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fff8ef";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#ff7a1a";
  ctx.lineWidth = 10;
  ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "#1b2a4a";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
  ctx.setLineDash([]);

  ctx.textAlign = "center";

  ctx.font = "60px serif";
  ctx.fillText("🏅", canvas.width / 2, 110);

  // Titel
  ctx.fillStyle = "#1b2a4a";
  ctx.font = "700 42px Georgia, serif";
  ctx.fillText("Certificaat van Slaging", canvas.width / 2, 170);

  ctx.fillStyle = "#888";
  ctx.font = "italic 20px Georgia, serif";
  ctx.fillText("(Semi-officieel)", canvas.width / 2, 200);

  ctx.fillStyle = "#3a3a3a";
  ctx.font = "20px Georgia, serif";
  ctx.fillText("hiermee wordt officieel verklaard dat", canvas.width / 2, 250);

  ctx.fillStyle = "#e2660a";
  ctx.font = "700 56px Georgia, serif";
  ctx.fillText("Merel", canvas.width / 2, 320);

  const resultTitle = document.getElementById("result-title").textContent;
  ctx.fillStyle = "#3a3a3a";
  ctx.font = "22px Georgia, serif";
  wrapCanvasText(ctx, resultTitle, canvas.width / 2, 365, 760, 28);

  ctx.fillStyle = "#1b2a4a";
  ctx.font = "700 20px Georgia, serif";
  ctx.fillText(`Aantal pogingen: ${roundsTaken}`, canvas.width / 2, 420);

  ctx.fillStyle = "#e2660a";
  ctx.font = "italic 24px Georgia, serif";
  const rhymeLines = [
    "Geslaagd! Berg je telefoon nu maar op,",
    "en pak je gedicht weer erbij op de kop —",
    "want daar, tussen de regels, wacht nog meer plezier,",
    "lees maar fijn verder... Sinterklaas is hier!",
  ];
  rhymeLines.forEach((line, i) => {
    ctx.fillText(line, canvas.width / 2, 490 + i * 34);
  });

  ctx.fillStyle = "#888";
  ctx.font = "italic 18px Georgia, serif";
  ctx.fillText("Getekend, Sint & Piet — en de rest van de familie.", canvas.width / 2, 650);

  const link = document.createElement("a");
  link.download = "certificaat-inburgering-merel.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

document.getElementById("btn-download-certificate").addEventListener("click", downloadCertificate);

// Als je terugkomt van de "waarom Nederland geweldig is"-pagina na te zijn geslaagd,
// meteen het diploma tonen in plaats van opnieuw bij het intro te beginnen.
const savedResult = sessionStorage.getItem("examResult");
if (savedResult) {
  try {
    const data = JSON.parse(savedResult);
    roundsTaken = data.roundsTaken || 1;
    document.getElementById("progress-fill").style.width = "100%";
    document.getElementById("score-text").textContent = roundsTaken;
    document.getElementById("result-title").textContent =
      TITLES_BY_ROUNDS[roundsTaken] || TITLES_BY_ROUNDS.default;
    showScreen("result");
  } catch (e) {
    sessionStorage.removeItem("examResult");
  }
}

function launchPepernoten(originX, originY) {
  const container = document.getElementById("confetti");
  const fromClick = originX !== undefined;
  const count = fromClick ? 14 : 70;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece pepernoot";
    piece.style.left = fromClick ? `${originX + (Math.random() * 60 - 30)}px` : Math.random() * 100 + "vw";
    piece.style.top = fromClick ? `${originY}px` : "-10px";
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";
    piece.style.animationDelay = Math.random() * 0.4 + "s";
    container.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

// Klik ergens op het intro- of resultaatscherm voor een handvol pepernoten
screens.intro.addEventListener("click", (e) => launchPepernoten(e.clientX, e.clientY));
screens.result.addEventListener("click", (e) => {
  if (e.target.id !== "btn-retry" && e.target.id !== "btn-story") launchPepernoten(e.clientX, e.clientY);
});
