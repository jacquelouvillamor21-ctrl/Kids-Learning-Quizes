// STUDENT INFORMATION
let studentName = "";
let selectedGrade = 1;
let selectedSubject = "";
let selectedDifficulty = "";
let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
let answered = false;

// QUESTION BANK
// Each grade and subject has sample questions.
// The selected difficulty changes the time limit.

const quizData = {
    1: {
        Science: [
            {q:"Which animal says meow?", a:["Dog","Cat","Cow","Duck"], c:1, p:"🐱"},
            {q:"What do plants need to grow?", a:["Candy","Water","Shoes","Toys"], c:1, p:"🌱"},
            {q:"Which one gives us light during the day?", a:["Moon","Sun","Star","Cloud"], c:1, p:"☀️"}
        ],
        Mathematics: [
            {q:"What is 2 + 3?", a:["4","5","6","7"], c:1, p:"➕"},
            {q:"What is 5 - 2?", a:["1","2","3","4"], c:2, p:"🔢"},
            {q:"How many sides does a triangle have?", a:["2","3","4","5"], c:1, p:"🔺"}
        ],
        English: [
            {q:"What is the opposite of hot?", a:["Warm","Cold","Big","Fast"], c:1, p:"📖"},
            {q:"Which is a vowel?", a:["B","C","A","D"], c:2, p:"🔤"},
            {q:"What is the plural of cat?", a:["Cats","Cates","Cat","Caties"], c:0, p:"🐈"}
        ],
        "General Knowledge": [
            {q:"How many days are in a week?", a:["5","6","7","8"], c:2, p:"📅"},
            {q:"What color is the sky on a clear day?", a:["Green","Blue","Red","Black"], c:1, p:"🌤️"},
            {q:"Where do fish live?", a:["Trees","Water","Desert","Sky"], c:1, p:"🐟"}
        ]
    },

    2: {
        Science: [
            {q:"Which animal lays eggs?", a:["Dog","Chicken","Cat","Cow"], c:1, p:"🐔"},
            {q:"Which part of a plant absorbs water?", a:["Flower","Leaf","Root","Fruit"], c:2, p:"🌿"},
            {q:"Which body part helps us smell?", a:["Eyes","Nose","Ears","Hands"], c:1, p:"👃"}
        ],
        Mathematics: [
            {q:"What is 10 + 5?", a:["12","15","20","10"], c:1, p:"➕"},
            {q:"What is 12 - 4?", a:["6","7","8","9"], c:2, p:"➖"},
            {q:"What is 2 x 3?", a:["5","6","7","8"], c:1, p:"✖️"}
        ],
        English: [
            {q:"Which word is a noun?", a:["Run","Beautiful","Table","Quickly"], c:2, p:"📚"},
            {q:"What is the past tense of walk?", a:["Walking","Walked","Walks","Walker"], c:1, p:"✏️"},
            {q:"Choose the correct spelling.", a:["Apel","Apple","Aple","Appel"], c:1, p:"🍎"}
        ],
        "General Knowledge": [
            {q:"How many months are in a year?", a:["10","11","12","13"], c:2, p:"📆"},
            {q:"What is the capital of the Philippines?", a:["Cebu","Davao","Manila","Butuan"], c:2, p:"🇵🇭"},
            {q:"Which planet do we live on?", a:["Mars","Earth","Venus","Jupiter"], c:1, p:"🌍"}
        ]
    },

    3: {
        Science: [
            {q:"What do humans use to breathe?", a:["Lungs","Stomach","Heart","Bones"], c:0, p:"🫁"},
            {q:"Which animal is a mammal?", a:["Shark","Dolphin","Frog","Snake"], c:1, p:"🐬"},
            {q:"What is water when it freezes?", a:["Steam","Ice","Rain","Cloud"], c:1, p:"🧊"}
        ],
        Mathematics: [
            {q:"What is 25 + 15?", a:["30","35","40","45"], c:2, p:"➕"},
            {q:"What is 6 x 4?", a:["20","22","24","26"], c:2, p:"✖️"},
            {q:"What is 36 ÷ 6?", a:["5","6","7","8"], c:1, p:"➗"}
        ],
        English: [
            {q:"What is the opposite of ancient?", a:["Old","Modern","Past","Early"], c:1, p:"📖"},
            {q:"Which is an adjective?", a:["Run","Beautiful","Quickly","Jump"], c:1, p:"✏️"},
            {q:"Choose the correct sentence.", a:["She are happy.","She is happy.","She am happy.","She be happy."], c:1, p:"😊"}
        ],
        "General Knowledge": [
            {q:"How many continents are there?", a:["5","6","7","8"], c:2, p:"🌎"},
            {q:"Which ocean is the largest?", a:["Atlantic","Indian","Arctic","Pacific"], c:3, p:"🌊"},
            {q:"What is the national flower of the Philippines?", a:["Rose","Sampaguita","Tulip","Sunflower"], c:1, p:"🌼"}
        ]
    },

    4: {
        Science: [
            {q:"What force pulls objects toward Earth?", a:["Magnetism","Gravity","Friction","Sound"], c:1, p:"🌍"},
            {q:"Which organ pumps blood?", a:["Brain","Lungs","Heart","Liver"], c:2, p:"❤️"},
            {q:"What is the main source of energy for Earth?", a:["Moon","Sun","Wind","Stars"], c:1, p:"☀️"}
        ],
        Mathematics: [
            {q:"What is 125 + 75?", a:["150","175","200","225"], c:2, p:"➕"},
            {q:"What is 12 x 5?", a:["50","55","60","65"], c:2, p:"✖️"},
            {q:"What is 144 ÷ 12?", a:["10","11","12","13"], c:2, p:"➗"}
        ],
        English: [
            {q:"What is the synonym of happy?", a:["Sad","Joyful","Angry","Tired"], c:1, p:"😊"},
            {q:"Which word is a verb?", a:["Chair","Running","Blue","Kind"], c:1, p:"🏃"},
            {q:"What is the plural of child?", a:["Childs","Children","Childes","Childrens"], c:1, p:"📚"}
        ],
        "General Knowledge": [
            {q:"Who is known as the national hero of the Philippines?", a:["Andres Bonifacio","Jose Rizal","Emilio Aguinaldo","Apolinario Mabini"], c:1, p:"🇵🇭"},
            {q:"How many sides does a hexagon have?", a:["5","6","7","8"], c:1, p:"⬡"},
            {q:"Which is the largest land animal?", a:["Lion","Elephant","Giraffe","Horse"], c:1, p:"🐘"}
        ]
    },

    5: {
        Science: [
            {q:"What is the process by which plants make food?", a:["Respiration","Photosynthesis","Digestion","Evaporation"], c:1, p:"🌱"},
            {q:"Which planet is called the Red Planet?", a:["Venus","Mars","Saturn","Mercury"], c:1, p:"🔴"},
            {q:"What is the boiling point of water at sea level?", a:["50°C","75°C","100°C","150°C"], c:2, p:"💧"}
        ],
        Mathematics: [
            {q:"What is 15% of 100?", a:["5","10","15","20"], c:2, p:"📊"},
            {q:"What is 3/4 of 20?", a:["10","12","15","18"], c:2, p:"➗"},
            {q:"What is 125 x 4?", a:["400","450","500","550"], c:2, p:"✖️"}
        ],
        English: [
            {q:"What is the synonym of enormous?", a:["Tiny","Huge","Short","Weak"], c:1, p:"📖"},
            {q:"Which sentence uses the correct punctuation?", a:["Where are you.","Where are you?","Where are you!","Where are you,"], c:1, p:"❓"},
            {q:"What is the past tense of teach?", a:["Teached","Teaching","Taught","Teaches"], c:2, p:"✏️"}
        ],
        "General Knowledge": [
            {q:"What is the largest ocean?", a:["Atlantic","Pacific","Indian","Arctic"], c:1, p:"🌊"},
            {q:"How many players are on a basketball team on the court?", a:["4","5","6","7"], c:1, p:"🏀"},
            {q:"Which gas do plants absorb?", a:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"], c:1, p:"🌿"}
        ]
    },

    6: {
        Science: [
            {q:"What is the basic unit of life?", a:["Atom","Cell","Organ","Tissue"], c:1, p:"🔬"},
            {q:"Which part of the cell controls its activities?", a:["Nucleus","Membrane","Cytoplasm","Wall"], c:0, p:"🧫"},
            {q:"What is the closest star to Earth?", a:["Sirius","Sun","Polaris","Vega"], c:1, p:"☀️"}
        ],
        Mathematics: [
            {q:"What is the square root of 144?", a:["10","11","12","13"], c:2, p:"√"},
            {q:"Solve: 8 x (5 + 2)", a:["48","54","56","64"], c:2, p:"🧮"},
            {q:"What is 0.5 expressed as a fraction?", a:["1/4","1/2","1/3","2/3"], c:1, p:"½"}
        ],
        English: [
            {q:"What is the antonym of generous?", a:["Kind","Selfish","Helpful","Friendly"], c:1, p:"📖"},
            {q:"Which is a compound sentence?", a:["I slept.","I ran and she walked.","Because it rained.","Running fast."], c:1, p:"✏️"},
            {q:"What is the correct form: She ___ to school daily.", a:["go","going","goes","gone"], c:2, p:"🏫"}
        ],
        "General Knowledge": [
            {q:"What is the largest planet in our solar system?", a:["Earth","Mars","Jupiter","Saturn"], c:2, p:"🪐"},
            {q:"Which country is known as the Land of the Rising Sun?", a:["China","Japan","Korea","Thailand"], c:1, p:"🇯🇵"},
            {q:"What is the currency of Japan?", a:["Won","Yuan","Yen","Dollar"], c:2, p:"💴"}
        ]
    }
};

// SHOW PAGES
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function goHome() {
    clearInterval(timerInterval);
    showPage("home");
}

function showGrades() {
    const name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter your name first!");
        return;
    }

    studentName = name;
    showPage("grades");
}

function showGradesPage() {
    showPage("grades");
}

function selectGrade(grade) {
    selectedGrade = grade;
    showPage("subjects");
}

function showSubjectsPage() {
    showPage("subjects");
}

function selectSubject(subject) {
    selectedSubject = subject;
    showPage("difficulty");
}

// START QUIZ
function startQuiz(difficulty) {
    selectedDifficulty = difficulty;

    questions = [...quizData[selectedGrade][selectedSubject]];

    // Shuffle questions
    questions.sort(() => Math.random() - 0.5);

    currentQuestion = 0;
    score = 0;

    showPage("quiz");

    document.getElementById("studentInfo").textContent =
        "Student: " + studentName;

    document.getElementById("quizDetails").textContent =
        "Grade " + selectedGrade + " | " + selectedSubject +
        " | " + selectedDifficulty;

    displayQuestion();
}

// DISPLAY QUESTION
function displayQuestion() {
    clearInterval(timerInterval);

    answered = false;
    timeLeft = selectedDifficulty === "Easy" ? 40 :
               selectedDifficulty === "Medium" ? 30 : 20;

    const q = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        (currentQuestion + 1) + " / " + questions.length;

    document.getElementById("timer").textContent = timeLeft;
    document.getElementById("question").textContent = q.q;
    document.getElementById("questionPicture").textContent = q.p;

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").disabled = true;

    document.getElementById("progress").style.width =
        (currentQuestion / questions.length * 100) + "%";

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.a.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";
        button.onclick = () => checkAnswer(index);

        answersDiv.appendChild(button);
    });

    startTimer();
}

// TIMER
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            checkAnswer(-1);
        }
    }, 1000);
}

// SOUND EFFECTS
function playSound(type) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const audio = new AudioContext();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();

        oscillator.connect(gain);
        gain.connect(audio.destination);

        oscillator.frequency.value = type === "correct" ? 700 : 200;
        gain.gain.value = 0.1;

        oscillator.start();
        oscillator.stop(audio.currentTime + 0.2);

        oscillator.onended = () => audio.close();
    } catch (error) {
        console.log("Sound is not available.");
    }
}

// CHECK ANSWER
function checkAnswer(selected) {
    if (answered) return;

    answered = true;
    clearInterval(timerInterval);

    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");
    const feedback = document.getElementById("feedback");

    buttons.forEach(button => button.disabled = true);

    if (selected === q.c) {
        score++;
        feedback.textContent = "🎉 Correct! Great job!";
        feedback.style.color = "green";
        buttons[selected].classList.add("correct");
        playSound("correct");
    } else {
        feedback.textContent = selected === -1 ?
            "⏰ Time is up! Correct answer: " + q.a[q.c] :
            "❌ Incorrect! Correct answer: " + q.a[q.c];

        feedback.style.color = "red";

        if (selected !== -1) {
            buttons[selected].classList.add("wrong");
        }

        buttons[q.c].classList.add("correct");
        playSound("wrong");
    }

    document.getElementById("nextBtn").disabled = false;
}

// NEXT QUESTION
function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// SHOW RESULT
function showResult() {
    clearInterval(timerInterval);
    document.getElementById("progress").style.width = "100%";

    showPage("result");

    document.getElementById("resultName").textContent =
        "Well done, " + studentName + "!";

    document.getElementById("finalScore").textContent =
        score + " / " + questions.length;

    let message = "";

    if (score === questions.length) {
        message = "🌟 Perfect Score! Excellent work!";
    } else if (score >= questions.length / 2) {
        message = "👏 Good job! Keep learning and improving!";
    } else {
        message = "💪 Don't give up! Practice makes perfect!";
    }

    document.getElementById("feedbackResult").textContent = message;

    saveScore();
}

// SAVE LEADERBOARD
function saveScore() {
    let leaderboard = JSON.parse(
        localStorage.getItem("quizLeaderboard")
    ) || [];

    leaderboard.push({
        name: studentName,
        grade: selectedGrade,
        subject: selectedSubject,
        difficulty: selectedDifficulty,
        score: score,
        total: questions.length,
        date: new Date().toLocaleDateString()
    });

    leaderboard.sort((a, b) => {
        return (b.score / b.total) - (a.score / a.total);
    });

    leaderboard = leaderboard.slice(0, 10);

    localStorage.setItem(
        "quizLeaderboard",
        JSON.stringify(leaderboard)
    );
}

// SHOW LEADERBOARD
function showLeaderboard() {
    const leaderboard = JSON.parse(
        localStorage.getItem("quizLeaderboard")
    ) || [];

    const list = document.getElementById("leaderboardList");
    list.innerHTML = "";

    if (leaderboard.length === 0) {
        list.textContent = "No scores yet. Play a quiz first!";
    } else {
        leaderboard.forEach((player, index) => {
            const item = document.createElement("div");
            item.className = "leaderboard-item";

            item.textContent =
                (index + 1) + ". " + player.name +
                " | Grade " + player.grade +
                " | " + player.subject +
                " | Score: " + player.score + "/" + player.total;

            list.appendChild(item);
        });
    }

    showPage("leaderboard");
}

// PLAY AGAIN
function playAgain() {
    showPage("difficulty");
}