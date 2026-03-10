const quizData = [
  {
    question:
      "Bagian manakah dari sistem saraf yang mengendalikan gerakan sadar seperti melambaikan tangan?",
    options: [
      "Saraf Simpatis",
      "Saraf Somatis",
      "Saraf Otonom",
      "Saraf Parasimpatis",
    ],
    correct: 1,
  },
  {
    question:
      "Saat Anda merasa ketakutan dan jantung berdetak kencang, sistem saraf apa yang aktif?",
    options: [
      "Saraf Parasimpatis",
      "Saraf Somatis",
      "Saraf Simpatis",
      "Saraf Periferal Pusat",
    ],
    correct: 2,
  },
  {
    question: "Mekanisme 'Rest and Digest' dikendalikan oleh sistem saraf...",
    options: [
      "Otonom - Parasimpatis",
      "Otonom - Simpatis",
      "Somatis - Sensorik",
      "Somatis - Motorik",
    ],
    correct: 0,
  },
  {
    question:
      "Berdasarkan QS. Al-Alaq: 15-16, bagian otak manakah yang terkait dengan ubun-ubun (pusat kendali moral)?",
    options: [
      "Cerebellum",
      "Prefrontal Cortex",
      "Hipotalamus",
      "Medulla Oblongata",
    ],
    correct: 1,
  },
  {
    question: "Apa efek saraf parasimpatis terhadap sistem pencernaan?",
    options: [
      "Menghentikan pencernaan",
      "Memperlambat pencernaan",
      "Mengaktifkan pencernaan",
      "Tidak berpengaruh",
    ],
    correct: 2,
  },
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const quizContentEl = document.getElementById("quiz-content");
const quizResultEl = document.getElementById("quiz-result");
const scoreTextEl = document.getElementById("score-text");

function loadQuiz() {
  const currentQuizData = quizData[currentQuestion];
  questionEl.innerText = `${currentQuestion + 1}. ${currentQuizData.question}`;
  optionsEl.innerHTML = "";

  currentQuizData.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.innerText = option;
    button.classList.add(
      "w-full",
      "text-left",
      "p-4",
      "rounded-2xl",
      "bg-slate-800/80",
      "hover:bg-teal-600",
      "hover:text-white",
      "transition-all",
      "border",
      "border-white/5",
      "font-medium",
    );
    button.onclick = () => selectOption(index);
    optionsEl.appendChild(button);
  });
}

function selectOption(index) {
  if (index === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuiz();
  } else {
    showResults();
  }
}

function showResults() {
  quizContentEl.classList.add("hidden");
  quizResultEl.classList.remove("hidden");
  scoreTextEl.innerText = `Skor Anda: ${score} / ${quizData.length}`;

  if (score === quizData.length) {
    scoreTextEl.innerHTML +=
      "<br><span class='text-teal-400 text-lg'>Luar Biasa! Anda memahami materi dengan sangat baik.</span>";
  } else if (score >= 3) {
    scoreTextEl.innerHTML +=
      "<br><span class='text-blue-400 text-lg'>Bagus! Anda sudah cukup paham.</span>";
  } else {
    scoreTextEl.innerHTML +=
      "<br><span class='text-amber-400 text-lg'>Silakan baca kembali materi untuk hasil yang lebih baik.</span>";
  }
}

function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  quizContentEl.classList.remove("hidden");
  quizResultEl.classList.add("hidden");
  loadQuiz();
}

window.onload = () => {
    loadQuiz();
};
