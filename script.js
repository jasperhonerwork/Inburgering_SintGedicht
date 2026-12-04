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

const TITLES = [
  { min: 0.0, title: "Nog volop Indonesisch bloed, terug naar de inburgeringsles" },
  { min: 0.4, title: "Aardig op weg, maar let nog op met de hagelslag" },
  { min: 0.7, title: "Bijna een echte Hollander" },
  { min: 0.9, title: "Volledig en met lof ingeburgerd" },
];

let currentIndex = 0;
let score = 0;

const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result"),
};

function showScreen(name) {
  Object.values(screens).forEach((el) => el.classList.remove("active"));
  screens[name].classList.add("active");
}

document.getElementById("total-questions-label").textContent = QUESTIONS.length;
document.getElementById("q-total").textContent = QUESTIONS.length;

document.getElementById("btn-start").addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  showScreen("quiz");
  renderQuestion();
});

document.getElementById("btn-retry").addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  showScreen("intro");
});

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  document.getElementById("q-index").textContent = currentIndex + 1;
  document.getElementById("question-text").textContent = q.question;
  document.getElementById("feedback").textContent = "";
  document.getElementById("btn-next").style.display = "none";

  const pct = (currentIndex / QUESTIONS.length) * 100;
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
  const q = QUESTIONS[currentIndex];
  const buttons = document.querySelectorAll(".option");
  buttons.forEach((b) => b.classList.add("disabled"));

  const isCorrect = selectedIndex === q.correctIndex;
  buttons[selectedIndex].classList.add(isCorrect ? "correct" : "wrong");
  if (!isCorrect) {
    buttons[q.correctIndex].classList.add("correct");
  }

  const feedback = document.getElementById("feedback");
  feedback.textContent = isCorrect ? q.feedbackCorrect : q.feedbackWrong;
  feedback.style.color = isCorrect ? "#1f9d55" : "#d64545";

  if (isCorrect) score++;

  document.getElementById("btn-next").style.display = "block";
}

document.getElementById("btn-next").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < QUESTIONS.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("progress-fill").style.width = "100%";
  const ratio = score / QUESTIONS.length;
  let resultTitle = TITLES[0].title;
  for (const t of TITLES) {
    if (ratio >= t.min) resultTitle = t.title;
  }

  document.getElementById("score-text").textContent = `${score} / ${QUESTIONS.length}`;
  document.getElementById("result-title").textContent = resultTitle;
  showScreen("result");
  launchConfetti();
}

function launchConfetti() {
  const colors = ["#ff7a1a", "#1b2a4a", "#1f9d55", "#d64545", "#ffd166"];
  const container = document.getElementById("confetti");
  container.innerHTML = "";
  for (let i = 0; i < 80; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = 2 + Math.random() * 2 + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    container.appendChild(piece);
  }
  setTimeout(() => { container.innerHTML = ""; }, 4500);
}
