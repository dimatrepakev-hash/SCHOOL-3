// Простой тест по профориентации
const questions = [
    {
        text: "Что тебе нравится делать больше всего?",
        answers: [
            { text: "Решать задачи и уравнения", type: "tech" },
            { text: "Ухаживать за животными и людьми", type: "bio" },
            { text: "Читать и обсуждать книги, писать тексты", type: "human" },
            { text: "Считать, анализировать, планировать", type: "econ" }
        ]
    },
    {
        text: "Какой школьный предмет тебе ближе?",
        answers: [
            { text: "Физика / Информатика", type: "tech" },
            { text: "Биология / Химия", type: "bio" },
            { text: "История / Литература", type: "human" },
            { text: "Обществознание / География", type: "econ" }
        ]
    },
    {
        text: "Какой проект ты бы выбрал?",
        answers: [
            { text: "Собрать робота", type: "tech" },
            { text: "Провести биологический эксперимент", type: "bio" },
            { text: "Написать статью в школьную газету", type: "human" },
            { text: "Составить бизнес-план", type: "econ" }
        ]
    },
    {
        text: "Какая профессия кажется тебе интереснее?",
        answers: [
            { text: "Инженер / программист", type: "tech" },
            { text: "Врач / эколог", type: "bio" },
            { text: "Юрист / журналист / учитель", type: "human" },
            { text: "Экономист / менеджер", type: "econ" }
        ]
    },
    {
        text: "Что для тебя важнее в будущей работе?",
        answers: [
            { text: "Технические задачи и изобретения", type: "tech" },
            { text: "Помощь людям и природе", type: "bio" },
            { text: "Общение и творчество", type: "human" },
            { text: "Карьера и доход", type: "econ" }
        ]
    }
];

const results = {
    tech: {
        title: "Физико-математическое направление",
        desc: "Тебе подойдут инженерия, IT, физика, робототехника. Рекомендуем вузы: МФТИ, МИСиС, НГТУ."
    },
    bio: {
        title: "Химико-биологическое направление",
        desc: "Тебе подойдут медицина, биология, экология, биотехнологии. Рекомендуем: МГУ, Первый МГМУ, ННГУ."
    },
    human: {
        title: "Гуманитарное направление",
        desc: "Тебе подойдут юриспруденция, педагогика, журналистика, психология. Рекомендуем: СПбГУ, ВШЭ, ННГУ."
    },
    econ: {
        title: "Социально-экономическое направление",
        desc: "Тебе подойдут экономика, финансы, менеджмент, маркетинг. Рекомендуем: ВШЭ, РЭУ, КФУ."
    }
};

let currentQuestion = 0;
let scores = { tech: 0, bio: 0, human: 0, econ: 0 };

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const resultEl = document.getElementById("quiz-result");
const quizBox = document.getElementById("quiz-box");

function renderQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = `${currentQuestion + 1}/${questions.length}. ${q.text}`;
    answersEl.innerHTML = "";

    q.answers.forEach(answer => {
        const btn = document.createElement("button");
        btn.textContent = answer.text;
        btn.onclick = () => selectAnswer(answer.type);
        answersEl.appendChild(btn);
    });
}

function selectAnswer(type) {
    scores[type]++;
    currentQuestion++;

    if (currentQuestion < questions.length) {
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    let maxType = "tech";
    for (const type in scores) {
        if (scores[type] > scores[maxType]) maxType = type;
    }
    const r = results[maxType];

    quizBox.classList.add("hidden");
    resultEl.classList.remove("hidden");
    resultEl.innerHTML = `
        <h3>Твоё направление: ${r.title}</h3>
        <p>${r.desc}</p>
        <button onclick="restartQuiz()">Пройти заново</button>
    `;
}

function restartQuiz() {
    currentQuestion = 0;
    scores = { tech: 0, bio: 0, human: 0, econ: 0 };
    resultEl.classList.add("hidden");
    quizBox.classList.remove("hidden");
    renderQuestion();
}

renderQuestion();