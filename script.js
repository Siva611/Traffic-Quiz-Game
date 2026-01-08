function closePopup(){
    document.getElementById("homePopup").style.display="none";
}

const bg=document.querySelector(".background");
for(let i=0;i<35;i++){
    const s=document.createElement("span");
    s.style.left=Math.random()*100+"%";
    s.style.width=s.style.height=10+Math.random()*20+"px";
    s.style.animationDuration=5+Math.random()*10+"s";
    bg.appendChild(s);
}

// QUESTIONS
const allQuestions = {
    easy: [
        {question:"What does a red traffic light mean?", image:"images/red.png", options:["Go","Slow down","Stop","Turn left"], answer:2},
        {question:"What does a green traffic light indicate?", image:"images/green.png", options:["Stop","Go","Slow","Wait"], answer:1},
        {question:"What does a STOP sign tell drivers to do?", image:"images/stop.png", options:["Stop","Slow Down","Speed Up","Wait"], answer:0},
        {question:"Where should pedestrians cross the road safely?", image:"images/crossing4.webp", options:["Anywhere","At Zebra Crossing","Middle of the road","Near Vehicles"], answer:1},
        {question:"Is wearing a helmet important while riding a bike?", image:"images/helmet.jpg", options:["No","Only at night","Only on highways","Yes"], answer:3}
    ],
    medium: [
        {question:"What should a driver do when the traffic light turns yellow?", image:"images/yellow.png", options:["Speed Up","Stop if safe","Ignore it","Turn around"], answer:1},
        {question:"Who has priority at a pedestrian crossing?", image:"images/zebra crossing.png", options:["Pedestrians","Buses","Cars","Bike"], answer:0},
        {question:"What does a one-way road sign indicate?", image:"images/one way.png", options:["Vehicles can go both ways","Vehicles must stop","Vehicles can move in one direction only","Road is closed"], answer:2},
        {question:"On which side of the road do vehicles drive in India?", image:"images/india.png", options:["Right","Left","Middle","Any side"], answer:1},
        {question:"What should you do when you hear an ambulance siren?", image:"images/ambulance.png", options:["Speed Up","Block the road","Give way and move aside","Ignore it"], answer:2},
        {question:"Why should drivers follow speed limits?", image:"images/speed limit.png", options:["To save fuel","To avoid traffic police","To reduce accidents","For fun"], answer:2}
    ],
    hard: [
        {question:"What does a broken white line on the road mean?", image:"images/white line.png", options:["No parking","Road closed","Overtaking allowed","No entry"], answer:2},
        {question:"What does a solid yellow line on the road indicate?", image:"images/yellow line.png", options:["Free overtaking","No overtaking","Pedestrian zone","Parking area"], answer:1},
        {question:"When is overtaking NOT allowed?", image:"images/no overtaking.webp", options:["Near zebra crossings","On straight road","On highways","On empty roads"], answer:0},
        {question:"What should a driver do at an unguarded railway crossing?", image:"images/railway crossing.png", options:["Speed up","Stop, Look and Proceed carefully","Honk continuously","Ignore the crossing"], answer:1},
        {question:"What is defensive driving?", image:"images/safety.png", options:["Driving fast","Driving without rules","Driving carefully and Anticipating dangers","Driving only at night"], answer:2},
        {question:"What is the punishment for drunk driving?", image:"images/drunk and drive.jpg", options:["Reward","Warning only","Fine or License cancellation","No action"], answer:2}
    ]
    };

// GAME LOGIC 
let quiz = [], index = 0, score = 0, lives = 3, currentLevel = "", answered = false;

const levelSelection = document.getElementById("level-selection");
const quizArea = document.getElementById("quiz-area");
const questionEl = document.getElementById("question");
const questionImg = document.getElementById("question-img");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");
const nextLevelBtn = document.getElementById("next-level-btn");
const resultEl = document.getElementById("result");
const statusEl = document.getElementById("status");

function shuffle(a){ return a.sort(() => Math.random() - 0.5); }

function startLevel(level){
    currentLevel = level;
    quiz = shuffle([...allQuestions[level]]);
    index = 0; score = 0; lives = 3;
    levelSelection.style.display = "none";
    quizArea.style.display = "block";
    restartBtn.style.display = "none";
    homeBtn.style.display = "none";
    nextLevelBtn.style.display = "none";
    resultEl.innerHTML = "";
    loadQuestion();
}

function loadQuestion(){
    answered = false;
    nextBtn.disabled = true;
    submitBtn.style.display = "none";
    feedbackEl.innerText = "";
    questionImg.style.display = "block";

    const q = quiz[index];
    statusEl.innerHTML = ` ${"❤️".repeat(lives)} | Question ${index+1}/${quiz.length}`;
    questionEl.innerText = q.question;
    questionImg.src = q.image;

    answersEl.innerHTML = "";

    q.options.forEach((opt,i)=>{
        const b = document.createElement("button");
        b.className = "option-btn";
        b.innerText = opt;
        b.dataset.index = i;
    
        b.onclick = () => {
            answersEl.querySelectorAll(".option-btn")
                .forEach(btn => btn.classList.remove("selected"));
            b.classList.add("selected");
        };
    
        answersEl.appendChild(b);
    });
    checkBtn.style.display = "inline-block";
    nextBtn.disabled = true;

}


const checkBtn = document.getElementById("check-btn");

function checkAnswer(){
    if(answered){
        return; // already checked
    }

    const selectedBtn = answersEl.querySelector(".selected");
    if(!selectedBtn){
        feedbackEl.innerText = "⚠️ Please select an answer!";
        feedbackEl.style.color = "#ffcc00";
        return;
    }

    answered = true;
    const correct = quiz[index].answer;
    const buttons = answersEl.querySelectorAll(".option-btn");

    buttons.forEach(b => b.disabled = true);

    if(Number(selectedBtn.dataset.index) === correct){
        selectedBtn.classList.add("correct");
        score++;
        feedbackEl.innerText = "Correct ✅";
    }else{
        selectedBtn.classList.add("wrong");
        buttons[correct].classList.add("correct");
        feedbackEl.innerText = "Wrong ❌";
        lives--;
    }

    // Enable Next or Submit
    if(lives <= 0){
        submitQuiz();
    }else if(index === quiz.length - 1){
        submitBtn.style.display = "inline-block";
    }else{
        nextBtn.disabled = false;
    }
}


function nextQuestion(){
    if(index < quiz.length - 1){
        index++;
        loadQuestion();
    }
}


function submitQuiz() {
  
    const check = document.getElementById("check-btn");

    questionImg.style.display = "none";
    questionEl.innerText = "";
    statusEl.innerHTML = "";  

   
    answersEl.innerHTML = "";
    feedbackEl.innerText = "";
    // nextBtn.disabled = true;
    nextBtn.style.display = "none";
    submitBtn.style.display = "none";
    fullscreen.style.display = "none";
    check.style.display = "inline-block";
    check.style.display = "none";

    // Remove fullscreen button (if exists)
    const fsBtn = document.querySelector(".fullscreen");
    if (fsBtn) fsBtn.style.display = "none";

    // ⭐ STAR RATING
    const percentage = (score / quiz.length) * 100;
    let stars = "";
    if (percentage >= 80) stars = "⭐⭐⭐ Excellent!";
    else if (percentage >= 50) stars = "⭐⭐ Good!";
    else stars = "⭐ Keep Practicing!";

    // Centered result at the top
    resultEl.style.textAlign = "center";
    resultEl.style.margin = "30px auto 50px"; // top and bottom spacing
    resultEl.innerHTML = `
        <div style="font-size:28px;margin-bottom:10px;">🏁 Quiz Completed</div>
        <div style="font-size:24px;">Score: ${score} / ${quiz.length}</div>
        <div style="font-size:30px;margin-top:10px;">${stars}</div>
        ${lives <= 0 ? "<div style='margin-top:10px;'>💔 Lives Exhausted</div>" : ""}
    `;
    restartBtn.style.display = "inline-block";
    homeBtn.style.display = "inline-block";
    nextLevelBtn.style.display = (lives > 0 && score > quiz.length / 2) ? "inline-block" : "none";
}

function nextLevel(){
    if(currentLevel === "easy") startLevel("medium");
    else if(currentLevel === "medium") startLevel("hard");
    else{
        alert("🏆 Congratulations! You have successfully completed all levels of the Traffic Quiz!");
        goHome();
        return;
    }

    nextBtn.style.display = "inline-block";
    nextBtn.disabled = true;
}




function restartQuiz(){
    startLevel(currentLevel);

    nextBtn.style.display = "inline-block";
    nextBtn.disabled = true; 
}

function goHome(){
    quizArea.style.display = "none";
    levelSelection.style.display = "block";

    restartBtn.style.display = "none";
    homeBtn.style.display = "none";
    nextLevelBtn.style.display = "none";

    
    resultEl.innerHTML = "";

   
    nextBtn.style.display = "inline-block";
    nextBtn.disabled = true;
}


function toggleFull(){
    if(!document.fullscreenElement)
        document.documentElement.requestFullscreen();
    else
        document.exitFullscreen();
}


