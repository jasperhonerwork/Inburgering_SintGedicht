// Inburgeringsexamen voor Merel

const RIVER_MAP_LETTERED = `
<svg viewBox="0 0 260 220" class="river-map" xmlns="http://www.w3.org/2000/svg">
  <path d="M60,20 L95,14 L135,22 L165,10 L195,26 L212,52 L220,85 L210,115 L222,145 L205,175 L170,195 L130,205 L95,200 L65,185 L45,160 L38,130 L44,100 L30,65 Z" fill="#dce9f7" stroke="#8aa9c9" stroke-width="2"/>
  <path d="M215,90 C180,95 160,100 140,105 C110,112 90,120 60,150" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <path d="M140,105 C120,115 100,118 70,118" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <path d="M140,105 C128,85 118,65 95,35" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <path d="M175,190 C150,175 120,170 90,160 C70,155 55,150 45,140" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <circle cx="60" cy="150" r="9" fill="#ff7a1a"/><text x="60" y="154" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">A</text>
  <circle cx="70" cy="118" r="9" fill="#ff7a1a"/><text x="70" y="122" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">B</text>
  <circle cx="95" cy="35" r="9" fill="#ff7a1a"/><text x="95" y="39" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">C</text>
  <circle cx="45" cy="140" r="9" fill="#ff7a1a"/><text x="45" y="144" font-size="10" text-anchor="middle" fill="#fff" font-weight="700">D</text>
  <text x="195" y="85" font-size="9" fill="#555">Duitsland &#8594;</text>
  <text x="15" y="100" font-size="9" fill="#555">Noordzee</text>
</svg>
<p class="map-caption">Schematisch, niet op schaal</p>`;

const RIVER_MAP_REVEAL = `
<svg viewBox="0 0 260 220" class="river-map" xmlns="http://www.w3.org/2000/svg">
  <path d="M60,20 L95,14 L135,22 L165,10 L195,26 L212,52 L220,85 L210,115 L222,145 L205,175 L170,195 L130,205 L95,200 L65,185 L45,160 L38,130 L44,100 L30,65 Z" fill="#dce9f7" stroke="#8aa9c9" stroke-width="2"/>
  <path d="M215,90 C180,95 160,100 140,105 C110,112 90,120 60,150" fill="none" stroke="#1f9d55" stroke-width="3"/>
  <path d="M140,105 C120,115 100,118 70,118" fill="none" stroke="#ff7a1a" stroke-width="3"/>
  <path d="M140,105 C128,85 118,65 95,35" fill="none" stroke="#d64545" stroke-width="3"/>
  <path d="M175,190 C150,175 120,170 90,160 C70,155 55,150 45,140" fill="none" stroke="#1b2a4a" stroke-width="3"/>
  <text x="195" y="85" font-size="9" fill="#555">Duitsland &#8594;</text>
  <text x="15" y="100" font-size="9" fill="#555">Noordzee</text>
</svg>
<p class="map-legend">
  <span style="color:#1f9d55">&#9632;</span> Waal &nbsp;
  <span style="color:#ff7a1a">&#9632;</span> Lek &nbsp;
  <span style="color:#d64545">&#9632;</span> IJssel &nbsp;
  <span style="color:#1b2a4a">&#9632;</span> Maas
</p>
<p class="map-caption">Schematisch, niet op schaal</p>`;

const QUESTIONS = [
  {
    question: "Iemand nodigt je uit voor 'een kopje koffie, kom gezellig rond 10'. Hoe laat kom je aan?",
    options: [
      "Rond 10 uur, zoals gezegd",
      "Een uur later, dat is toch de bedoeling",
      "Om 9:45, Nederlanders zijn altijd te laat zelf",
    ],
    correctIndex: 0,
    feedbackCorrect: "Correct. In Nederland betekent een tijdsafspraak ook echt die tijd.",
    feedbackWrong: "Fout! Hier is 10 uur echt 10 uur. Wennen, hè?",
  },
  {
    question: "Het regent. Wat doet de gemiddelde Nederlander?",
    options: [
      "Blijft binnen tot het droog is",
      "Pakt de fiets, een jas is genoeg",
      "Belt meteen de noodhulp",
    ],
    correctIndex: 1,
    feedbackCorrect: "Precies. Regen is hier geen reden om iets af te zeggen.",
    feedbackWrong: "Nee! Regen stopt hier helemaal niemand. Zeker niet op de fiets.",
  },
  {
    question: "Het is etenstijd bij een Nederlands gezin. Hoe laat is dat ongeveer?",
    options: [
      "17:30",
      "20:30",
      "Wanneer iedereen toevallig honger heeft",
    ],
    correctIndex: 0,
    feedbackCorrect: "Klopt. 17:30, op de kop af, en daarna is de keuken dicht.",
    feedbackWrong: "Nee, hier wordt om 17:30 gegeten. Punt.",
  },
  {
    question: "Je krijgt de rekening bij een etentje met vrienden. Wat gebeurt er?",
    options: [
      "Iedereen betaalt precies zijn eigen deel, tot op de cent",
      "Een iemand trakteert altijd iedereen",
      "Er wordt nooit over geld gepraat, dat is onbeschoft",
    ],
    correctIndex: 0,
    feedbackCorrect: "Welkom bij 'Dutch paying'. Precies splitten is hier een nationale sport.",
    feedbackWrong: "Mis! Hier wordt vrolijk tot op de cent gesplitst. Wen er maar aan.",
  },

  // --- Geschiedenis ---
  {
    question: "In welke eeuw valt de Nederlandse 'Gouden Eeuw' (bloeiperiode van handel, kunst en wetenschap)?",
    options: ["De 15e eeuw", "De 17e eeuw", "De 19e eeuw"],
    correctIndex: 1,
    feedbackCorrect: "Correct. De 17e eeuw, met schilders als Rembrandt en wereldwijde handel.",
    feedbackWrong: "Nee, dat was de 17e eeuw.",
  },
  {
    question: "De VOC, opgericht in 1602, wordt gezien als 's werelds eerste multinational en de eerste op een beurs genoteerde onderneming. Waar staat VOC voor?",
    options: ["Vereenigde Oostindische Compagnie", "Verenigde Overzeese Coöperatie", "Vrije Ondernemers Confederatie"],
    correctIndex: 0,
    feedbackCorrect: "Klopt. De Vereenigde Oostindische Compagnie, opgericht in 1602.",
    feedbackWrong: "Nee, het is de Vereenigde Oostindische Compagnie.",
  },
  {
    question: "In welk jaar werd Nederland officieel een koninkrijk, met Willem I als eerste koning?",
    options: ["1648", "1795", "1815"],
    correctIndex: 2,
    feedbackCorrect: "Correct. Sinds 1815 is Nederland een koninkrijk.",
    feedbackWrong: "Nee, dat was in 1815.",
  },
  {
    question: "Welke Nederlandse stadhouder werd in 1689 ook koning van Engeland, Schotland en Ierland?",
    options: ["Willem III", "Maurits van Oranje", "Johan de Witt"],
    correctIndex: 0,
    feedbackCorrect: "Correct. Willem III, samen met zijn vrouw Mary II.",
    feedbackWrong: "Nee, dat was Willem III.",
  },
  {
    question: "Op welke dag viert Nederland Bevrijdingsdag?",
    options: ["4 mei", "5 mei", "8 mei"],
    correctIndex: 1,
    feedbackCorrect: "Correct. 5 mei, een dag na Dodenherdenking op 4 mei.",
    feedbackWrong: "Nee, dat is 5 mei.",
  },
  {
    question: "Met welk verdrag was Nederland in 1957 medeoprichter van wat nu de Europese Unie is?",
    options: ["Verdrag van Rome", "Verdrag van Maastricht", "Verdrag van Utrecht"],
    correctIndex: 0,
    feedbackCorrect: "Correct. Het Verdrag van Rome uit 1957, de basis van de EEG.",
    feedbackWrong: "Nee, dat was het Verdrag van Rome.",
  },

  // --- Geografie ---
  {
    question: "Bekijk de kaart van het Nederlandse rivierengebied. Welke rivier is de Lek?",
    mapSvg: RIVER_MAP_LETTERED,
    revealSvg: RIVER_MAP_REVEAL,
    options: ["Rivier A", "Rivier B", "Rivier C", "Rivier D"],
    correctIndex: 1,
    feedbackCorrect: "Correct! Rivier B is de Lek, de voortzetting van de Nederrijn.",
    feedbackWrong: "Helaas, Rivier B was de Lek.",
  },

  // --- Waar of niet waar ---
  {
    question: "Waar of niet waar: de oude klassieke Nederlandse dubbeltje past precies in het gat van een cd of dvd. Een ingenieur bij Philips haalde zijn portemonnee toen ze het hadden over de grootte van het gat, pakte een dubbeltje en stelde die maat voor.",
    options: ["Waar", "Niet waar"],
    correctIndex: 0,
    feedbackCorrect: "Waar! Philips-ontwikkelaar Joop Sinjou legde inderdaad een dubbeltje op tafel om de maat van het gat te bepalen.",
    feedbackWrong: "Toch waar! Philips-ontwikkelaar Joop Sinjou legde een dubbeltje op tafel om de maat van het gat te bepalen.",
  },
  {
    question: "Waar of niet waar: in Nederland zijn er meer fietsen dan inwoners.",
    options: ["Waar", "Niet waar"],
    correctIndex: 0,
    feedbackCorrect: "Waar! Nederland telt al jaren meer fietsen dan mensen.",
    feedbackWrong: "Toch waar! Nederland telt al jaren meer fietsen dan mensen.",
  },

  // --- Schattingsvraag (deze mag na een fout antwoord het juiste antwoord tonen) ---
  {
    type: "estimate",
    question: "Schattingsvraag: hoeveel vierkante kilometer land heeft Nederland door de eeuwen heen ongeveer op de zee gewonnen (ingepolderd)?",
    unit: "km²",
    correctValue: 1650,
    toleranceLow: 1000,
    toleranceHigh: 2500,
    revealAnswerOnWrong: true,
    feedbackCorrect: "Goed geraden! Het is ongeveer 1.650 km², vooral dankzij de Zuiderzeewerken en de IJsselmeerpolders.",
    feedbackWrong: "Mooie poging, maar het juiste antwoord is ongeveer 1.650 km² (vooral dankzij de Zuiderzeewerken en de IJsselmeerpolders). Onthoud dit goed, want deze vraag kom je nog een keer tegen!",
  },
];

const TITLES_BY_ROUNDS = {
  1: "Geslaagd in één keer, perfect ingeburgerd",
  2: "Geslaagd na een strenge waarschuwing van de IND",
  default: "Eindelijk geslaagd, na de nodige meme-schaamte",
};

let currentIndex = 0;
let activeQuestions = [...QUESTIONS];
let roundWrongQuestions = [];
let deportationShown = false;
let roundsTaken = 1;

const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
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
  currentIndex = 0;
  activeQuestions = [...QUESTIONS];
  roundWrongQuestions = [];
  deportationShown = false;
  roundsTaken = 1;
  showScreen("quiz");
  renderQuestion();
});

document.getElementById("btn-retry").addEventListener("click", () => {
  currentIndex = 0;
  activeQuestions = [...QUESTIONS];
  roundWrongQuestions = [];
  deportationShown = false;
  roundsTaken = 1;
  showScreen("intro");
});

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
  const isCorrect = value >= q.toleranceLow && value <= q.toleranceHigh;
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
  } else if (roundWrongQuestions.length === 0) {
    showScreen("loading");
    setTimeout(showResult, 1800);
  } else if (!deportationShown) {
    deportationShown = true;
    startDeportationSequence();
  } else {
    showScreen("meme");
  }
});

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
