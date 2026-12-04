// Inburgeringsexamen voor Merel
// TODO(human): vervang of vul vraag 7 (hieronder gemarkeerd) aan met een
// specifieke, persoonlijke grap over Indonesie / haar terugkeer naar NL.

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
    question: "Iemand vraagt: \"gezellig toch?\" Wat is het juiste antwoord, zelfs als het dat niet was?",
    options: [
      "\"Nee, eigenlijk wel saai\"",
      "\"Ja, heel gezellig!\"",
      "\"Wat betekent gezellig precies?\"",
    ],
    correctIndex: 1,
    feedbackCorrect: "Goed zo. 'Gezellig' is verplicht, ook als het miezerig weer was en de koffie koud.",
    feedbackWrong: "Fout antwoord, dit kan sociale schade opleveren. Altijd 'gezellig' zeggen.",
  },
  {
    question: "Het is etenstijd bij een Nederlands gezin. Hoe laat is dat ongeveer?",
    options: [
      "18:00",
      "20:30",
      "Wanneer iedereen toevallig honger heeft",
    ],
    correctIndex: 0,
    feedbackCorrect: "Klopt. 18:00, op de kop af, en daarna is de keuken dicht.",
    feedbackWrong: "Nee, hier wordt om 18:00 gegeten. Punt.",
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
  {
    question: "Wat doe je met hagelslag?",
    options: [
      "Op je brood, bij het ontbijt",
      "Als toetje bij het avondeten",
      "Nooit gezien, geen idee wat dat is",
    ],
    correctIndex: 0,
    feedbackCorrect: "Correct! Chocolade op brood, voor het ontbijt. Volkomen normaal hier.",
    feedbackWrong: "Fout, dit is een essentieel Nederlands ontbijtritueel. Snel bijspijkeren.",
  },
  {
    question: "Hoe begroet je in Nederland iemand die je al jaren niet gezien hebt na een lange tijd in het buitenland?",
    options: [
      "Drie kussen en meteen klagen over het weer",
      "Een formele buiging",
      "Gewoon negeren, is Hollandse gewoonte",
    ],
    correctIndex: 0,
    feedbackCorrect: "Precies. Drie kussen, en binnen tien seconden gaat het over het weer.",
    feedbackWrong: "Nee! Het moet drie kussen zijn, gevolgd door een weerklacht.",
  },
  {
    question: "Je fiets heeft geen licht en het is donker. Wat gebeurt er?",
    options: [
      "Niemand die daar iets van zegt",
      "Grote kans op een boete van de politie",
      "Je mag niet meer fietsen in Nederland",
    ],
    correctIndex: 1,
    feedbackCorrect: "Klopt helemaal. Geen licht, grote kans op een bekeuring. Welkom terug.",
    feedbackWrong: "Fout, dit kost je zomaar een boete. Licht erop, graag.",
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
const horse = document.getElementById("horse");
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
  document.getElementById("btn-next").style.display = "none";
  mascot.textContent = "🧦";
  mascot.classList.remove("happy", "sad");

  const pct = (currentIndex / activeQuestions.length) * 100;
  document.getElementById("progress-fill").style.width = pct + "%";

  const container = document.getElementById("options-container");
  container.innerHTML = "";

  q.options.forEach((optionText, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = optionText;
    btn.addEventListener("click", () => selectOption(i));
    container.appendChild(btn);
  });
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

  if (isCorrect) {
    mascot.textContent = "😄";
    mascot.classList.add("happy");
  } else {
    roundWrongQuestions.push(q);
    mascot.textContent = "😳";
    mascot.classList.add("sad");
    triggerShake();
    triggerHorse();
  }

  document.getElementById("btn-next").style.display = "block";
}

function triggerShake() {
  appCard.classList.remove("shake");
  void appCard.offsetWidth; // forceer reflow zodat de animatie opnieuw start
  appCard.classList.add("shake");
}

function triggerHorse() {
  horse.classList.remove("gallop");
  void horse.offsetWidth;
  horse.classList.add("gallop");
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
  if (e.target.id !== "btn-retry") launchPepernoten(e.clientX, e.clientY);
});
