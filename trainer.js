(() => {
  const questions = [
    {
      title: "Квадрат суммы",
      prompt: "Как правильно раскрыть скобки?",
      expression: "(a + b)<sup>2</sup>",
      options: ["a<sup>2</sup> + 2ab + b<sup>2</sup>", "a<sup>2</sup> − 2ab + b<sup>2</sup>", "a<sup>2</sup> + b<sup>2</sup>", "a<sup>2</sup> + ab + b<sup>2</sup>"],
      correct: 0,
      explanation: "У квадрата суммы средний член положительный: (a + b)² = a² + 2ab + b²."
    },
    {
      title: "Квадрат разности",
      prompt: "Выбери правильное тождество:",
      expression: "(a − b)<sup>2</sup>",
      options: ["a<sup>2</sup> + 2ab + b<sup>2</sup>", "a<sup>2</sup> − 2ab + b<sup>2</sup>", "a<sup>2</sup> − b<sup>2</sup>", "a<sup>2</sup> − ab + b<sup>2</sup>"],
      correct: 1,
      explanation: "У квадрата разности только средний член отрицательный: (a − b)² = a² − 2ab + b²."
    },
    {
      title: "Разность квадратов",
      prompt: "Во что раскладывается выражение?",
      expression: "a<sup>2</sup> − b<sup>2</sup>",
      options: ["(a − b)<sup>2</sup>", "(a + b)<sup>2</sup>", "(a − b)(a + b)", "(a<sup>2</sup> − b)(a<sup>2</sup> + b)"],
      correct: 2,
      explanation: "Разность квадратов равна произведению разности и суммы: a² − b² = (a − b)(a + b)."
    },
    {
      title: "Куб суммы",
      prompt: "Как выглядит раскрытие куба суммы?",
      expression: "(a + b)<sup>3</sup>",
      options: ["a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup>", "a<sup>3</sup> + a<sup>2</sup>b + ab<sup>2</sup> + b<sup>3</sup>", "a<sup>3</sup> + 3ab + b<sup>3</sup>", "a<sup>3</sup> − 3a<sup>2</sup>b + 3ab<sup>2</sup> − b<sup>3</sup>"],
      correct: 0,
      explanation: "Коэффициенты куба суммы идут по схеме 1—3—3—1, и все знаки положительные."
    },
    {
      title: "Куб разности",
      prompt: "Выбери формулу куба разности:",
      expression: "(a − b)<sup>3</sup>",
      options: ["a<sup>3</sup> − b<sup>3</sup>", "a<sup>3</sup> − 3a<sup>2</sup>b + 3ab<sup>2</sup> − b<sup>3</sup>", "a<sup>3</sup> + 3a<sup>2</sup>b + 3ab<sup>2</sup> + b<sup>3</sup>", "a<sup>3</sup> − 3ab + b<sup>3</sup>"],
      correct: 1,
      explanation: "В кубе разности знаки чередуются: плюс, минус, плюс, минус."
    },
    {
      title: "Сумма кубов",
      prompt: "Разложи сумму кубов на множители:",
      expression: "a<sup>3</sup> + b<sup>3</sup>",
      options: ["(a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)", "(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>)", "(a + b)<sup>3</sup>", "(a + b)(a<sup>2</sup> + b<sup>2</sup>)"],
      correct: 0,
      explanation: "Для суммы кубов: a³ + b³ = (a + b)(a² − ab + b²)."
    },
    {
      title: "Разность кубов",
      prompt: "Разложи разность кубов:",
      expression: "a<sup>3</sup> − b<sup>3</sup>",
      options: ["(a + b)(a<sup>2</sup> − ab + b<sup>2</sup>)", "(a − b)(a<sup>2</sup> + ab + b<sup>2</sup>)", "(a − b)<sup>3</sup>", "(a + b)(a<sup>2</sup> + b<sup>2</sup>)"],
      correct: 1,
      explanation: "Для разности кубов: a³ − b³ = (a − b)(a² + ab + b²)."
    },
    {
      title: "Средний член",
      prompt: "Какой коэффициент стоит перед ab в квадрате суммы?",
      expression: "(a + b)<sup>2</sup> = a<sup>2</sup> + ?ab + b<sup>2</sup>",
      options: ["1", "2", "3", "−2"],
      correct: 1,
      explanation: "Средний член — удвоенное произведение: 2ab."
    },
    {
      title: "Обратное раскрытие",
      prompt: "Как свернуть выражение в квадрат разности?",
      expression: "x<sup>2</sup> − 10x + 25",
      options: ["(x + 5)<sup>2</sup>", "(x − 5)<sup>2</sup>", "(x − 10)<sup>2</sup>", "(x − 25)<sup>2</sup>"],
      correct: 1,
      explanation: "25 = 5², а −10x = −2 · x · 5, поэтому выражение равно (x − 5)²."
    },
    {
      title: "Проверка формулы",
      prompt: "Чему равно (x + 2)²?",
      expression: "(x + 2)<sup>2</sup>",
      options: ["x<sup>2</sup> + 2x + 4", "x<sup>2</sup> + 4x + 4", "x<sup>2</sup> − 4x + 4", "x<sup>2</sup> + 4"],
      correct: 1,
      explanation: "По формуле квадрата суммы: x² + 2 · x · 2 + 2² = x² + 4x + 4."
    }
  ];

  const questionNumber = document.querySelector("[data-question-number]");
  const totalQuestions = document.querySelector("[data-total-questions]");
  const scoreElement = document.querySelector("[data-score]");
  const progressBar = document.querySelector("[data-progress-bar]");
  const quizCard = document.querySelector("[data-quiz-card]");
  const resultCard = document.querySelector("[data-result-card]");
  const questionTitle = document.querySelector("[data-question-title]");
  const questionPrompt = document.querySelector("[data-question-prompt]");
  const questionExpression = document.querySelector("[data-question-expression]");
  const answers = document.querySelector("[data-answers]");
  const feedback = document.querySelector("[data-feedback]");
  const status = document.querySelector("[data-status]");
  const nextButton = document.querySelector("[data-next]");
  const finalScore = document.querySelector("[data-final-score]");
  const resultMessage = document.querySelector("[data-result-message]");
  const restartButton = document.querySelector("[data-restart]");
  const topicFilter = document.querySelector("[data-topic-filter]");
  const topicStart = document.querySelector("[data-topic-start]");
  const topicName = document.querySelector("[data-topic-name]");
  const finalTotal = document.querySelector("[data-final-total]");

  const topicLabels = {
    all: "все темы",
    squares: "квадраты и разность квадратов",
    cubes: "кубы: сумма и разность",
  };

  let order = [];
  let current = 0;
  let score = 0;
  let answered = false;

  const questionTopic = (question) => {
    const title = question.title.toLowerCase();
    return title.includes("куб") ? "cubes" : "squares";
  };

  const getSelectedQuestions = () => {
    const selectedTopic = topicFilter?.value || "all";
    return selectedTopic === "all" ? questions : questions.filter((question) => questionTopic(question) === selectedTopic);
  };

  const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);

  const start = () => {
    const availableQuestions = getSelectedQuestions();
    order = shuffle(availableQuestions).slice(0, 10);
    current = 0;
    score = 0;
    scoreElement.textContent = "0";
    totalQuestions.textContent = String(order.length);
    finalTotal.textContent = String(order.length);
    topicName.textContent = topicLabels[topicFilter?.value || "all"];
    resultCard.classList.remove("is-visible");
    quizCard.hidden = false;
    renderQuestion();
  };

  const renderQuestion = () => {
    const question = order[current];
    answered = false;
    questionNumber.textContent = String(current + 1);
    totalQuestions.textContent = String(order.length);
    progressBar.style.width = `${((current + 1) / order.length) * 100}%`;
    questionTitle.textContent = question.title;
    questionPrompt.textContent = question.prompt;
    questionExpression.innerHTML = question.expression;
    feedback.className = "feedback";
    feedback.textContent = "";
    status.textContent = "Выбери один ответ";
    nextButton.hidden = true;
    answers.innerHTML = "";

    shuffle(question.options.map((text, index) => ({ text, index }))).forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      button.innerHTML = option.text;
      button.dataset.index = String(option.index);
      button.addEventListener("click", () => chooseAnswer(button, question));
      answers.appendChild(button);
    });
  };

  const chooseAnswer = (selectedButton, question) => {
    if (answered) return;
    answered = true;
    const selected = Number(selectedButton.dataset.index);
    const allButtons = [...answers.querySelectorAll(".answer-button")];
    allButtons.forEach((button) => {
      button.disabled = true;
      if (Number(button.dataset.index) === question.correct) button.classList.add("is-correct");
    });

    if (selected === question.correct) {
      score += 1;
      scoreElement.textContent = String(score);
      status.textContent = "Правильно";
      selectedButton.classList.add("is-correct");
      feedback.innerHTML = `<strong>Верно.</strong> ${question.explanation}`;
    } else {
      selectedButton.classList.add("is-wrong");
      status.textContent = "Почти — правильный ответ отмечен зелёным";
      feedback.innerHTML = `<strong>Разбор:</strong> ${question.explanation}`;
    }
    feedback.classList.add("is-visible");
    nextButton.hidden = false;
    nextButton.textContent = current === order.length - 1 ? "Показать результат →" : "Следующий вопрос →";
  };

  const finish = () => {
    quizCard.hidden = true;
    resultCard.classList.add("is-visible");
    finalScore.textContent = String(score);
    const topic = topicLabels[topicFilter?.value || "all"];
    resultMessage.textContent = score >= 9 ? `Отлично. Тема «${topic}» уже хорошо знакома.` : score >= 6 ? `Хороший результат по теме «${topic}». Повтори ошибки и попробуй ещё раз.` : `Начало положено. Повтори тему «${topic}» и возвращайся к тренировке.`;
  };

  nextButton.addEventListener("click", () => {
    if (!answered) return;
    if (current === order.length - 1) finish();
    else { current += 1; renderQuestion(); }
  });
  topicStart.addEventListener("click", start);
  topicFilter.addEventListener("change", () => {
    try { localStorage.setItem("faxtifar-trainer-topic", topicFilter.value); } catch (_) {}
    start();
  });
  restartButton.addEventListener("click", start);
  try {
    const savedTopic = localStorage.getItem("faxtifar-trainer-topic");
    if (savedTopic && topicLabels[savedTopic]) topicFilter.value = savedTopic;
  } catch (_) {}
  start();
})();
