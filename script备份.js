//======================================================
// Project Asterism
// Version 1.0
//======================================================

const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

const launcher = document.getElementById("launcher");
const boot = document.getElementById("boot");
const story = document.getElementById("story");
const chapter = document.getElementById("chapter");
const ending = document.getElementById("ending");
const credits = document.getElementById("credits");

const bgm = document.getElementById("bgm");



//======================================================
// Config
//======================================================

const PLAYER = "梁庭菲";

const VERSION = "1.0";

let gameStarted = false;

let currentState = "launcher";



//======================================================
// Canvas
//======================================================

function resizeCanvas(){

    canvas.width = innerWidth;

    canvas.height = innerHeight;

}

window.addEventListener(

    "resize",

    resizeCanvas

);

resizeCanvas();



//======================================================
// Star
//======================================================

const stars = [];

const STAR_COUNT = 260;

class Star{

    constructor(){

        this.reset();

    }

    reset(){

        this.x = Math.random()*canvas.width;

        this.y = Math.random()*canvas.height;

        this.r = Math.random()*2+0.4;

        this.a = Math.random();

        this.v = Math.random()*0.08+0.02;

        this.b =

            (Math.random()*0.02+0.005)

            *

            (Math.random()>0.5?1:-1);

    }

    update(){

        this.a += this.b;

        if(this.a>1){

            this.a=1;

            this.b*=-1;

        }

        if(this.a<0.15){

            this.a=.15;

            this.b*=-1;

        }

        this.y += this.v;

        if(this.y>canvas.height){

            this.y=-5;

            this.x=Math.random()*canvas.width;

        }

    }

    draw(){

        ctx.beginPath();

        ctx.fillStyle=

            `rgba(255,255,255,${this.a})`;

        ctx.arc(

            this.x,

            this.y,

            this.r,

            0,

            Math.PI*2

        );

        ctx.fill();

    }

}

for(

    let i=0;

    i<STAR_COUNT;

    i++

){

    stars.push(

        new Star()

    );

}



//======================================================
// Render
//======================================================

function render(){

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    for(

        const star

        of stars

    ){

        star.update();

        star.draw();

    }

    requestAnimationFrame(

        render

    );

}

render();



//======================================================
// Utils
//======================================================

function wait(ms){

    return new Promise(

        resolve=>setTimeout(

            resolve,

            ms

        )

    );

}

function show(section){

    section.classList.remove(

        "hidden"

    );

}

function hide(section){

    section.classList.add(

        "hidden"

    );

}

async function fadeText(

    target,

    html,

    duration=2500

){

    target.innerHTML=html;

    target.classList.remove(

        "fadeOut"

    );

    target.classList.add(

        "fadeIn"

    );

    await wait(duration);

}//======================================================
// State Machine
//======================================================

const STATES = {
    LAUNCHER: "launcher",
    BOOT: "boot",
    LOGIN: "login",
    MISSION: "mission",
    CHAPTER1: "chapter1",
    CHAPTER2: "chapter2",
    CHAPTER3: "chapter3",
    CHAPTER4: "chapter4",
    ENDING: "ending",
    CREDITS: "credits"
};

function setState(state){
    currentState = state;
    console.log("[ASTERISM] State:", state);
}


//======================================================
// Boot Sequence
//======================================================

const bootMessages = [
    "INITIALIZING ASTERISM SYSTEM...",
    "Loading Core Modules...",
    "Loading Visual Assets...",
    "Synchronizing Star Database...",
    "Establishing Connection...",
    "Searching Player Profile...",
    "Player Identified: " + PLAYER,
    "Mission Data Loaded...",
    "SYSTEM ONLINE."
];

async function startBoot(){

    setState(STATES.BOOT);

    hide(launcher);
    show(boot);

    boot.innerHTML = `
        <div class="bootPanel">

            <div class="bootTitle">
                ASTERISM SYSTEM BOOT
            </div>

            <div id="bootConsole"></div>

            <div class="progress">
                <div class="progressBar"
                     id="bootProgress">
                </div>
            </div>

            <div class="bootFooter">
                SYSTEM INITIALIZATION
            </div>

        </div>
    `;

    const consoleBox =
        document.getElementById("bootConsole");

    const progress =
        document.getElementById("bootProgress");

    for(let i=0;i<bootMessages.length;i++){

        const line = document.createElement("div");

        line.className = "bootLine";

        line.textContent = "> " + bootMessages[i];

        consoleBox.appendChild(line);

        progress.style.width =
            ((i+1)/bootMessages.length*100)+"%";

        await wait(650);

    }

    await wait(1200);

    hide(boot);

    await playerLogin();

}


//======================================================
// Player Login
//======================================================

async function playerLogin(){

    setState(STATES.LOGIN);

    show(story);

    story.innerHTML = `
        <div class="systemPanel">

            <div class="systemTitle">
                PLAYER AUTHENTICATION
            </div>

            <div class="systemItem">
                PLAYER IDENTIFIED
            </div>

            <div class="systemValue">
                ${PLAYER}
            </div>

            <div class="systemItem">
                ACCESS LEVEL
            </div>

            <div class="systemValue">
                SPECIAL GUEST
            </div>

            <div class="loginStatus">
                <span class="statusDot"></span>
                AUTHENTICATION SUCCESSFUL
            </div>

        </div>
    `;

    story.classList.add("fadeIn");

    await wait(4000);

    story.classList.remove("fadeIn");

    hide(story);

    await missionBriefing();

}


//======================================================
// Mission Briefing
//======================================================

async function missionBriefing(){

    setState(STATES.MISSION);

    show(story);

    story.innerHTML = `
        <div class="systemPanel">

            <div class="systemTitle">
                NEW MISSION RECEIVED
            </div>

            <div class="systemItem">
                MISSION ID
            </div>

            <div class="systemValue">
                AST-2026-1225
            </div>

            <div class="systemItem">
                OBJECTIVE
            </div>

            <div class="systemMission">
                寻找今天真正重要的人。
            </div>

            <div class="missionDescription">
                A journey across stars,
                memories and time.
            </div>

            <button id="acceptMission">
                ACCEPT MISSION
            </button>

        </div>
    `;

    story.classList.add("fadeIn");

    await new Promise(resolve=>{

        const button =
            document.getElementById("acceptMission");

        button.addEventListener("click",resolve);

    });

    story.classList.remove("fadeIn");

    hide(story);

    await wait(800);

    startChapter1();

}


//======================================================
// Keyboard Interaction
//======================================================

document.addEventListener("keydown",function(event){

    if(currentState === STATES.LAUNCHER){

        if(event.repeat) return;

        gameStarted = true;

        startBoot();

    }

});


//======================================================
// Mouse Interaction
//======================================================

document.addEventListener("mousemove",function(event){

    const x = event.clientX/window.innerWidth;

    const y = event.clientY/window.innerHeight;

    document.documentElement.style.setProperty(
        "--mouse-x",
        x*100+"%"
    );

    document.documentElement.style.setProperty(
        "--mouse-y",
        y*100+"%"
    );

});//======================================================
// Chapter I - Teyvat
//======================================================

const chapter1Scenes = [

    {
        title: "A New Journey",
        subtitle: "新的旅程，由此开始。",
        description:
            "The world is vast, and so are the possibilities.",
        background: "assets/images/chapter1/1.jpg"
    },

    {
        title: "The Wind Remembers",
        subtitle: "风会记住每一次相遇。",
        description:
            "Even the smallest encounter can become a precious memory.",
        background: "assets/images/chapter1/2.jpg"
    },

    {
        title: "Under The Same Stars",
        subtitle: "即使身处不同的地方，也能仰望同一片星空。",
        description:
            "Some connections are never lost, no matter how far apart.",
        background: "assets/images/chapter1/3.jpg"
    }

];


//======================================================
// Chapter Transition
//======================================================

async function chapterTransition(
    index,
    title,
    subtitle
){

    setState("chapter-transition");

    show(chapter);

    chapter.innerHTML = `
        <div class="chapter">
            <div class="chapterIndex">
                CHAPTER ${index}
            </div>

            <div class="chapterTitle">
                ${title}
            </div>

            <div class="chapterSub">
                ${subtitle}
            </div>

            <div class="chapterLine"></div>
        </div>
    `;

    chapter.classList.add("fadeIn");

    await wait(3500);

    chapter.classList.remove("fadeIn");

    hide(chapter);

}


//======================================================
// Start Chapter I
//======================================================

async function startChapter1(){

    setState(STATES.CHAPTER1);

    await chapterTransition(
        "I",
        "The Beginning",
        "Inspired by Teyvat"
    );

    await playChapterScenes(chapter1Scenes);

    await playWindGliderGame();

    await finishChapter1();

    await startChapter2();

}


//======================================================
// Scene Player
//======================================================

async function playChapterScenes(scenes){

    show(chapter);

    for(let i=0;i<scenes.length;i++){

        const scene = scenes[i];

        chapter.innerHTML = `
            <div class="scene">

                <div class="sceneBackground"
                     style="background-image:url('${scene.background}')">
                </div>

                <div class="sceneMask"></div>

                <div class="sceneContent">

                    <div class="sceneCounter">
                        MEMORY ${String(i+1).padStart(2,"0")}
                        / ${String(scenes.length).padStart(2,"0")}
                    </div>

                    <h2>${scene.title}</h2>

                    <p class="sceneSubtitle">
                        ${scene.subtitle}
                    </p>

                    <p class="sceneDescription">
                        ${scene.description}
                    </p>

                    <button class="continueButton">
                        CONTINUE
                        <span>→</span>
                    </button>

                </div>

            </div>
        `;

        const container =
            chapter.querySelector(".scene");

        await wait(100);

        container.classList.add("show");

        await new Promise(resolve=>{

            const button =
                chapter.querySelector(".continueButton");

            button.addEventListener(
                "click",
                resolve,
                {once:true}
            );

        });

        container.classList.remove("show");

        await wait(1000);

    }

    hide(chapter);

}

//======================================================
// Chapter I - Wind Glider Challenge
//======================================================

function playWindGliderGame(){

    return new Promise(resolve=>{

        const GAME_TIME = 40;

        let timeLeft = GAME_TIME;
        let score = 0;
        let lives = 3;
        let objects = [];
        let keys = {};
        let lastTime = 0;
        let spawnTimer = 0;
        let animationId = null;
        let started = false;
        let finished = false;

        let player = {x:0.5,y:0.78};

        show(chapter);
        setState("chapter1-wind-glider");

        chapter.innerHTML = `
            <div class="gliderGame">

                <div class="gliderStars"></div>

                <div class="gliderHeader">
                    <div>
                        <div class="gliderLabel">MONDSTADT / WIND GLIDER</div>
                        <h1>SKYWARD JOURNEY</h1>
                    </div>
                    <div class="gliderTimer" id="gliderTimer">40</div>
                </div>

                <div class="gliderStats">
                    <span>SCORE <b id="gliderScore">0</b></span>
                    <span>WIND ENERGY <b id="gliderLives">♥ ♥ ♥</b></span>
                </div>

                <div class="gliderField" id="gliderField">

                    <div class="gliderCloud cloudOne"></div>
                    <div class="gliderCloud cloudTwo"></div>

                    <div class="gliderPlayer" id="gliderPlayer">
                        <span>✦</span>
                    </div>

                </div>

                <div class="gliderControls">
                    <span>↑ ↓ ← →</span>
                    <span>STEER YOUR GLIDER</span>
                    <span>W A S D</span>
                </div>

                <div class="gliderIntro" id="gliderIntro">
                    <div class="gliderIntroTag">AN ADVENTURER'S TRIAL</div>
                    <h2>WIND GLIDER</h2>
                    <p>驾驭风场，穿越风之环。</p>
                    <p>Collect stars. Avoid obstacles.</p>
                    <button id="gliderStart">TAKE FLIGHT</button>
                </div>

            </div>
        `;

        const field = document.getElementById("gliderField");
        const playerEl = document.getElementById("gliderPlayer");
        const scoreEl = document.getElementById("gliderScore");
        const livesEl = document.getElementById("gliderLives");
        const timerEl = document.getElementById("gliderTimer");
        const intro = document.getElementById("gliderIntro");

        function updatePlayer(){

            playerEl.style.left = player.x * 100 + "%";
            playerEl.style.top = player.y * 100 + "%";

        }

        function keyDown(e){

            const key = e.key.toLowerCase();

            if([
                "arrowup","arrowdown",
                "arrowleft","arrowright",
                "w","a","s","d"
            ].includes(key)){
                e.preventDefault();
                keys[key] = true;
            }

        }

        function keyUp(e){

            keys[e.key.toLowerCase()] = false;

        }

        function spawnObject(){

            const roll = Math.random();

            let type = "ring";

            if(roll > 0.72) type = "star";
            if(roll > 0.9) type = "obstacle";

            const el = document.createElement("div");

            el.className = "gliderObject glider-" + type;

            el.textContent =
                type === "ring" ? "◎" :
                type === "star" ? "✦" : "✧";

            field.appendChild(el);

            objects.push({
                el,
                type,
                x:0.08 + Math.random()*0.84,
                y:-0.08,
                checked:false
            });

        }

        function updateObjects(dt){

            const speed = 0.32 + (GAME_TIME-timeLeft)*0.003;

            for(let i=objects.length-1;i>=0;i--){

                const obj = objects[i];

                obj.y += speed*dt;

                obj.el.style.left = obj.x*100 + "%";
                obj.el.style.top = obj.y*100 + "%";

                const dx = player.x-obj.x;
                const dy = player.y-obj.y;

                const distance = Math.sqrt(dx*dx+dy*dy);

                if(!obj.checked && distance < 0.085){

                    obj.checked = true;

                    if(obj.type === "ring"){
                        score += 100;
                    }

                    if(obj.type === "star"){
                        score += 200;
                    }

                    if(obj.type === "obstacle"){

                        lives--;

                        livesEl.textContent =
                            "♥ ".repeat(lives) || "—";

                        playerEl.classList.add("gliderDamage");

                        setTimeout(()=>{
                            playerEl.classList.remove("gliderDamage");
                        },300);

                        if(lives <= 0){
                            endGame();
                            return;
                        }

                    }

                    scoreEl.textContent = score;

                    obj.el.remove();
                    objects.splice(i,1);

                    continue;

                }

                if(obj.y > 1.12){

                    if(obj.type === "ring" && !obj.checked){
                        // 错过风之环不扣生命
                    }

                    obj.el.remove();
                    objects.splice(i,1);

                }

            }

        }

        function endGame(){

            if(finished) return;

            finished = true;

            cancelAnimationFrame(animationId);

            document.removeEventListener("keydown",keyDown);
            document.removeEventListener("keyup",keyUp);

            const rank =
                score >= 2500 ? "MASTER OF THE WIND" :
                score >= 1500 ? "SKILLED GLIDER" :
                "WIND APPRENTICE";

            chapter.innerHTML = `
                <div class="gliderResult">

                    <div class="gliderResultTag">
                        MONDSTADT / FLIGHT REPORT
                    </div>

                    <div class="gliderResultIcon">✦</div>

                    <h1>FLIGHT COMPLETE</h1>

                    <div class="gliderResultScore">${score}</div>
                    <div class="gliderResultLabel">TOTAL SCORE</div>

                    <div class="gliderRank">${rank}</div>

                    <p>愿风指引你的旅途。</p>
                    <p class="gliderEnglish">
                        MAY THE WIND GUIDE YOUR WAY.
                    </p>

                    <button id="gliderContinue">
                        CONTINUE JOURNEY →
                    </button>

                </div>
            `;

            document.getElementById("gliderContinue")
                .addEventListener("click",resolve,{once:true});

        }

        function gameLoop(timestamp){

            if(finished || !started) return;

            if(!lastTime) lastTime = timestamp;

            const dt = Math.min((timestamp-lastTime)/1000,0.05);

            lastTime = timestamp;

            timeLeft -= dt;

            timerEl.textContent =
                Math.max(0,Math.ceil(timeLeft));

            const moveSpeed = 0.72*dt;

            if(keys.arrowleft || keys.a) player.x -= moveSpeed;
            if(keys.arrowright || keys.d) player.x += moveSpeed;
            if(keys.arrowup || keys.w) player.y -= moveSpeed;
            if(keys.arrowdown || keys.s) player.y += moveSpeed;

            player.x = Math.max(0.04,Math.min(0.96,player.x));
            player.y = Math.max(0.12,Math.min(0.9,player.y));

            updatePlayer();

            spawnTimer += dt;

            if(spawnTimer > 0.72){
                spawnTimer = 0;
                spawnObject();
            }

            updateObjects(dt);

            if(timeLeft <= 0){
                endGame();
                return;
            }

            animationId = requestAnimationFrame(gameLoop);

        }

        function startGame(){

            if(started || finished) return;

            started = true;

            intro.classList.add("gliderIntroHide");

            updatePlayer();

            document.addEventListener("keydown",keyDown);
            document.addEventListener("keyup",keyUp);

            lastTime = 0;

            animationId = requestAnimationFrame(gameLoop);

        }

        updatePlayer();

        document.getElementById("gliderStart")
            .addEventListener("click",startGame);

    });

}

//======================================================
// Chapter I Complete
//======================================================

async function finishChapter1(){

    setState("chapter1-complete");

    show(chapter);

    chapter.innerHTML = `
        <div class="chapterComplete">

            <div class="completeLabel">
                AREA EXPLORED
            </div>

            <h1>
                TEYVAT
            </h1>

            <p>
                The journey continues...
            </p>

        </div>
    `;

    chapter.classList.add("fadeIn");

    await wait(2500);

    chapter.classList.remove("fadeIn");

    hide(chapter);

}//======================================================
// Chapter II - Astral Express
//======================================================

const chapter2Scenes = [

    {
        title: "A Journey Beyond Stars",
        subtitle: "列车驶向银河深处。",
        description:
            "Every destination holds a story waiting to be discovered.",
        background: "assets/images/chapter2/1.jpg"
    },

    {
        title: "The Universe Is Vast",
        subtitle: "宇宙辽阔，未来亦是如此。",
        description:
            "There are countless worlds beyond the horizon.",
        background: "assets/images/chapter2/2.jpg"
    },

    {
        title: "A Moment Among Stars",
        subtitle: "愿每一段旅程，都有值得珍藏的回忆。",
        description:
            "Some moments are worth carrying across the universe.",
        background: "assets/images/chapter2/3.jpg"
    }

];


//======================================================
// Start Chapter II
//======================================================

async function startChapter2(){

    setState(STATES.CHAPTER2);

    await chapterTransition(
        "II",
        "Across The Galaxy",
        "Inspired by Astral Express"
    );

    await playChapterScenes(chapter2Scenes);

    await playTrainGame();

    await playTrainChat();

    await finishChapter2();

    await startChapter3();

}


//======================================================
// Chapter II - Astral Express Mini Game
//======================================================

function playTrainGame(){

    return new Promise(resolve=>{

        const GAME_TIME = 30;
        const LANES = [0,1,2];

        let timeLeft = GAME_TIME;
        let score = 0;
        let lives = 3;
        let currentLane = 1;
        let objects = [];
        let lastTime = 0;
        let spawnTimer = 0;
        let gameOver = false;
        let animationId;

        show(chapter);

        chapter.innerHTML = `
            <div class="trainGame">

                <div class="trainStars"></div>

                <div class="trainHeader">
                    <div>
                        <div class="trainLabel">ASTRAL EXPRESS</div>
                        <div class="trainTitle">STAR RAIL RUN</div>
                    </div>
                    <div class="trainTimer" id="trainTimer">30</div>
                </div>

                <div class="trainStats">
                    <span>SCORE <b id="trainScore">0</b></span>
                    <span>HULL <b id="trainLives">♥ ♥ ♥</b></span>
                </div>

                <div class="trainTrack" id="trainTrack">

                    <div class="trainLane"></div>
                    <div class="trainLane"></div>
                    <div class="trainLane"></div>

                    <div class="trainPlayer" id="trainPlayer">
                        <div class="trainPlayerGlow"></div>
                        <div class="trainEmoji">🚄</div>
                    </div>

                </div>

                <div class="trainControls">
                    <span>← → / A D</span>
                    <span>CHANGE TRACK</span>
                </div>

                <div class="trainIntro" id="trainIntro">
                    <div class="trainIntroTitle">READY TO DEPART?</div>
                    <p>收集星星，避开陨石。</p>
                    <p>Collect stars. Avoid asteroids.</p>
                    <button id="trainStart">BOARD THE EXPRESS</button>
                </div>

            </div>
        `;

        const track = document.getElementById("trainTrack");
        const player = document.getElementById("trainPlayer");
        const scoreText = document.getElementById("trainScore");
        const livesText = document.getElementById("trainLives");
        const timerText = document.getElementById("trainTimer");
        const intro = document.getElementById("trainIntro");

        let trackWidth = track.clientWidth;
        let trackHeight = track.clientHeight;

        function laneX(lane){
            return trackWidth * (lane + 0.5) / 3;
        }

        function updatePlayer(){
            player.style.left = laneX(currentLane) + "px";
        }

        function movePlayer(direction){
            if(gameOver) return;

            currentLane = Math.max(
                0,
                Math.min(2,currentLane + direction)
            );

            updatePlayer();
        }

        function keyHandler(e){
            if(["ArrowLeft","ArrowRight","a","A","d","D"].includes(e.key)){
                e.preventDefault();
            }

            if(e.key === "ArrowLeft" || e.key.toLowerCase() === "a"){
                movePlayer(-1);
            }

            if(e.key === "ArrowRight" || e.key.toLowerCase() === "d"){
                movePlayer(1);
            }
        }

        function spawnObject(){

            const isStar = Math.random() < 0.68;

            const lane = Math.floor(Math.random()*3);

            const element = document.createElement("div");

            element.className = isStar
                ? "trainObject trainStar"
                : "trainObject trainAsteroid";

            element.textContent = isStar ? "✦" : "☄";

            track.appendChild(element);

            objects.push({
                element,
                lane,
                y: -35,
                type: isStar ? "star" : "asteroid",
                hit: false
            });
        }

        function updateObjects(dt){

            const speed = 230 + (GAME_TIME - timeLeft) * 5;

            for(let i=objects.length-1;i>=0;i--){

                const obj = objects[i];

                obj.y += speed * dt;

                obj.element.style.left = laneX(obj.lane) + "px";
                obj.element.style.top = obj.y + "px";

                const playerY = trackHeight - 80;

                if(
                    !obj.hit &&
                    obj.lane === currentLane &&
                    obj.y > playerY - 25 &&
                    obj.y < playerY + 35
                ){

                    obj.hit = true;

                    if(obj.type === "star"){
                        score += 10;
                        scoreText.textContent = score;
                    }else{
                        lives--;
                        livesText.textContent =
                            "♥ ".repeat(lives) || "—";

                        player.classList.add("trainDamage");

                        setTimeout(()=>{
                            player.classList.remove("trainDamage");
                        },250);
                    }

                    obj.element.remove();
                    objects.splice(i,1);

                    if(lives <= 0){
                        endGame();
                        return;
                    }

                    continue;
                }

                if(obj.y > trackHeight + 50){
                    obj.element.remove();
                    objects.splice(i,1);
                }
            }
        }

        function endGame(){

            if(gameOver) return;

            gameOver = true;

            cancelAnimationFrame(animationId);

            document.removeEventListener("keydown",keyHandler);

            chapter.innerHTML = `
                <div class="trainResult">
                    <div class="trainLabel">ASTRAL EXPRESS / ARRIVAL REPORT</div>
                    <h1>JOURNEY COMPLETE</h1>
                    <div class="trainResultScore">${score}</div>
                    <p>STARS COLLECTED</p>
                    <div class="trainResultLine"></div>
                    <h2>下一站：未知的惊喜</h2>
                    <p>The journey is far from over.</p>
                    <button id="trainContinue">CONTINUE JOURNEY →</button>
                </div>
            `;

            document.getElementById("trainContinue")
                .addEventListener("click",()=>{
                    resolve();
                },{once:true});
        }

        function gameLoop(timestamp){

            if(gameOver) return;

            if(!lastTime) lastTime = timestamp;

            const dt = Math.min((timestamp-lastTime)/1000,0.05);

            lastTime = timestamp;

            timeLeft -= dt;

            timerText.textContent = Math.max(0,Math.ceil(timeLeft));

            spawnTimer += dt;

            const spawnInterval = Math.max(
                0.48,
                0.9 - (GAME_TIME-timeLeft)*0.012
            );

            if(spawnTimer >= spawnInterval){
                spawnTimer = 0;
                spawnObject();
            }

            updateObjects(dt);

            if(timeLeft <= 0){
                endGame();
                return;
            }

            animationId = requestAnimationFrame(gameLoop);
        }

        document.addEventListener("keydown",keyHandler);

        document.getElementById("trainStart").addEventListener("click",()=>{

            intro.classList.add("trainIntroHide");

            updatePlayer();

            lastTime = 0;

            animationId = requestAnimationFrame(gameLoop);

        },{once:true});

        window.addEventListener("resize",()=>{
            trackWidth = track.clientWidth;
            trackHeight = track.clientHeight;
            updatePlayer();
        });

    });

}

//======================================================
// Chapter II Complete
//======================================================
//======================================================
// Chapter II - Astral Express Crew Messages
//======================================================

function playTrainChat(){

    return new Promise(async resolve=>{

        const messages = [
            {
                name:"三月七",
                role:"摄影师 / 列车乘员",
                image: "assets/images/characters/march_7th.png",
                avatar:"七",
                style:"march",
                text:"哇！终于到了！这一路可真不容易！"
            },
            {
                name:"丹恒",
                role:"智库管理员",
                image: "assets/images/characters/dan_heng.png",
                avatar:"恒",
                style:"dan",
                text:"目的地已经确认。不过，今天的任务似乎还没有结束。"
            },
            {
                name:"帕姆",
                role:"列车长",
                image: "assets/images/characters/pom_pom.png",
                avatar:"帕",
                style:"pom",
                text:"等等！帕姆收到了一份特别的乘客通知！"
            }
        ];

        show(chapter);
        setState("chapter2-crew-chat");

        chapter.innerHTML = `
            <div class="trainChatScreen">
                <div class="trainChatStars"></div>
                <div class="trainChatTop">
                    <span>ASTRAL EXPRESS</span>
                    <span>INTERNAL COMMUNICATIONS　/　03:17</span>
                </div>

                <div class="trainChatWindow">
                    <div class="trainChatHeading">
                        <div class="trainChatSignal"></div>
                        <div>
                            <div class="trainChatTitle">列车组通讯记录</div>
                            <div class="trainChatSub">CREW CHANNEL　·　DESTINATION: UNKNOWN</div>
                        </div>
                        <div class="trainChatLock">SECURE</div>
                    </div>

                    <div class="trainChatLog" id="trainChatLog">
                        <div class="trainChatSystem">— 列车已抵达目的地，通讯频道已连接 —</div>
                    </div>

                    <div class="trainChatActions">
                        <span id="trainChatCounter">INCOMING MESSAGE　01 / 03</span>
                        <button id="trainChatNext">查看消息　→</button>
                    </div>
                </div>

                <div class="trainChatFooter">EXPRESS NETWORK　·　ALL SYSTEMS NOMINAL</div>
            </div>
        `;

        const log = document.getElementById("trainChatLog");
        const nextButton = document.getElementById("trainChatNext");
        const counter = document.getElementById("trainChatCounter");

        function waitForClick(){
            return new Promise(done=>{
                nextButton.addEventListener("click",done,{once:true});
            });
        }

        for(let i=0;i<messages.length;i++){

            await waitForClick();

            const m = messages[i];
            const item = document.createElement("div");
            item.className = `trainChatMessage ${m.style}`;

            item.innerHTML = `
                <div class="trainChatAvatar">
                    <img src="${m.image}" alt="${m.name}">
                </div>
                <div class="trainChatBubble">
                    <div class="trainChatMeta">
                        <strong>${m.name}</strong>
                        <span>${m.role}</span>
                    </div>
                    <p>${m.text}</p>
                </div>
            `;

            log.appendChild(item);
            log.scrollTop = log.scrollHeight;

            if(i < messages.length-1){
                counter.textContent = `INCOMING MESSAGE　0${i+2} / 03`;
                nextButton.textContent = "下一条消息　→";
            }else{
                counter.textContent = "ATTACHMENT RECEIVED";
                nextButton.textContent = "打开特别通知　→";
            }
        }

        await waitForClick();

        chapter.innerHTML = `
            <div class="trainNoticeScreen">
                <div class="trainNoticeStars"></div>
                <div class="trainNoticeCard">
                    <div class="trainNoticeTop">
                        <span>帕姆的特别通知</span>
                        <span>SPECIAL PASSENGER NOTICE</span>
                    </div>
                    <div class="trainNoticeSeal">✦</div>
                    <div class="trainNoticeLabel">ASTRAL EXPRESS　/　PASSENGER RECORD</div>
                    <h1>特别乘客抵达</h1>
                    <div class="trainNoticeDivider"></div>
                    <div class="trainNoticeField">PASSENGER</div>
                    <div class="trainNoticeName">梁庭菲</div>
                    <div class="trainNoticeField">TODAY'S MISSION</div>
                    <p class="trainNoticeMission">让一位特别的乘客，<br>度过值得纪念的一天。</p>
                    <div class="trainNoticeStamp">APPROVED BY POM-POM</div>
                    <button id="trainNoticeContinue">确认通知　→</button>
                </div>
            </div>
        `;

        await new Promise(done=>{
            document.getElementById("trainNoticeContinue")
                .addEventListener("click",done,{once:true});
        });

        chapter.innerHTML = `
            <div class="trainBirthdayScreen">
                <div class="trainBirthdayGlow"></div>
                <div class="trainBirthdayLabel">A MESSAGE FROM THE ASTRAL EXPRESS</div>
                <div class="trainBirthdayStar">✦</div>
                <h1>生日快乐，梁庭菲！</h1>
                <p>愿你此后的每一段旅程，<br>都有星光相伴，也总能遇见惊喜。</p>
                <div class="trainBirthdayEnglish">MAY YOUR JOURNEY ALWAYS BE FILLED WITH STARS.</div>
                <button id="trainBirthdayContinue">继续旅程　→</button>
            </div>
        `;

        await new Promise(done=>{
            document.getElementById("trainBirthdayContinue")
                .addEventListener("click",done,{once:true});
        });

        resolve();

    });

}

async function finishChapter2(){

    setState("chapter2-complete");

    show(chapter);

    chapter.innerHTML = `
        <div class="chapterComplete">

            <div class="completeLabel">
                DESTINATION REACHED
            </div>

            <h1>
                ASTRAL EXPRESS
            </h1>

            <p>
                Next stop: The Rhythm of Memories
            </p>

        </div>
    `;

    chapter.classList.add("fadeIn");

    await wait(2800);

    chapter.classList.remove("fadeIn");

    hide(chapter);

}//======================================================
// Chapter III - Rhythm
//======================================================

const chapter3Scenes = [
    {
        title: "Feel The Beat",
        subtitle: "让每一次跳动，都成为独特的节奏。",
        description: "Every beat is a moment. Every moment is yours.",
        background: "assets/images/chapter3/1.jpg"
    },
    {
        title: "Beyond The Rhythm",
        subtitle: "跟随音乐，突破节奏的边界。",
        description: "Find your rhythm. Create your own universe.",
        background: "assets/images/chapter3/2.jpg"
    }
];


function playRhythmGame() {
    const layer = document.getElementById("chapter");

    // 重新显示音游容器
    show(layer);
    const TOTAL_NOTES = 60;
    const APPROACH_TIME = 2.2;
    const PERFECT_WINDOW = 0.085;
    const GREAT_WINDOW = 0.16;
    const GOOD_WINDOW = 0.23;

    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    let judgedCount = 0;
    let started = false;
    let finished = false;
    let holdingNote = null;
    let holdStartTime = 0;
    let startTime = 0;
    let animationId = null;
    let lastFeedback = "";

    const chart = [];
    const noteElements = new Map();

    // 50 个单音 + 5 组双押 = 60 个音符
    let noteId = 0;

    for (let i = 0; i < 50; i++) {
        const hitTime = 2.8 + i * 0.82;
        const isHold = [5, 12, 19, 27, 34, 41, 47].includes(i);

        chart.push({
            id: noteId++,
            hitTime,
            duration: isHold ? 1.15 : 0,
            lane: Math.sin(i * 1.7) * 0.32,
            judged: false,
            holding: false,
            type: isHold ? "hold" : "tap",
            group: `single-${i}`
        });
    }

    // 5 组双押，额外增加 10 个音符
    for (let i = 0; i < 5; i++) {
        const hitTime = 4.0 + i * 7.7;
        const group = `double-${i}`;

        chart.push({
            id: noteId++,
            hitTime,
            duration: 0,
            lane: -0.25,
            judged: false,
            holding: false,
            type: "double",
            group
        });

        chart.push({
            id: noteId++,
            hitTime,
            duration: 0,
            lane: 0.25,
            judged: false,
            holding: false,
            type: "double",
            group
        });
    }

    chart.sort((a, b) => a.hitTime - b.hitTime);
    // 避免普通音符、双押与长按时间重叠
    for (let pass = 0; pass < 60; pass++) {
        let changed = false;

        const holds = chart.filter(note => note.type === "hold");

        holds.forEach(hold => {
            const holdStart = hold.hitTime;
            const holdEnd = holdStart + hold.duration;

            // 找出长按期间出现的其他音符
            const conflicts = chart.filter(note =>
                note.type !== "hold" &&
                note.hitTime >= holdStart &&
                note.hitTime <= holdEnd + 0.15
            );

            if (conflicts.length > 0) {
                const groups = [...new Set(
                    conflicts.map(note => note.group)
                )];

                groups.forEach(group => {
                    const groupNotes = chart.filter(
                        note => note.group === group
                    );

                    groupNotes.forEach(note => {
                        note.hitTime = holdEnd + 0.3;
                    });
                });

                changed = true;
            }
        });

        if (!changed) break;
    }

    chart.sort((a, b) => a.hitTime - b.hitTime);
    layer.innerHTML = `
        <div class="rhythmLayer">
            <div class="rhythmHeader">
                <div>
                    <div class="rhythmTitle">CHAPTER III · RHYTHM</div>
                    <div class="rhythmSubtitle">ASTRAL SYNCHRONIZATION SYSTEM</div>
                </div>
                <div class="rhythmScore">
                    <span id="rhythmScore">0000000</span>
                    <small>SCORE</small>
                </div>
            </div>

            <div class="phStage" id="phStage">
                <div class="phLane"></div>

                <div class="phJudgeLine" id="phJudgeLine">
                    <span></span>
                </div>

                <div id="phNotes"></div>

                <div class="phCenterText">
                    <div id="phFeedback">READY</div>
                    <div id="phCombo">0 COMBO</div>
                </div>

                <div class="phStartArea" id="phStartArea">
                    <button id="rhythmStart">START</button>
                    <div>PRESS SPACE TO PLAY</div>
                </div>
            </div>

            <div class="rhythmFooter">
                <span id="phProgress">0 / ${TOTAL_NOTES}</span>
                <span>SPACE / CLICK · HOLD LONG NOTES</span>
                <span id="phMaxCombo">MAX COMBO: 0</span>
            </div>
        </div>
    `;

    const stage = document.getElementById("phStage");
    const notesContainer = document.getElementById("phNotes");
    const judgeLine = document.getElementById("phJudgeLine");
    const feedback = document.getElementById("phFeedback");
    const comboText = document.getElementById("phCombo");
    const scoreText = document.getElementById("rhythmScore");
    const progressText = document.getElementById("phProgress");
    const maxComboText = document.getElementById("phMaxCombo");
    const startButton = document.getElementById("rhythmStart");
    const startArea = document.getElementById("phStartArea");

    function createNoteElements() {
        chart.forEach(note => {
            const el = document.createElement("div");
            el.className = `phNote ${note.type === "hold" ? "phHold" : ""} ${note.type === "double" ? "phDouble" : ""}`;

            if (note.type === "hold") {
                const tail = document.createElement("div");
                tail.className = "phHoldTail";
                el.appendChild(tail);
            }

            notesContainer.appendChild(el);
            noteElements.set(note.id, el);

            el.addEventListener("click", () => {
                if (started && !finished) judgeInput();
            });
        });
    }

    function getElapsed() {
        return (performance.now() - startTime) / 1000;
    }

    function updateNotePositions(elapsed) {
    const rect = stage.getBoundingClientRect();
    const cx = rect.width / 2;

    // 固定水平判定线
    const judgeY = rect.height * 0.82;

    // 音符从屏幕上方落向判定线
    const travelDistance = rect.height * 0.78;

    judgeLine.style.position = "absolute";
    judgeLine.style.left = "50%";
    judgeLine.style.top = `${judgeY}px`;
    judgeLine.style.width = "88%";
    judgeLine.style.transform = "translate(-50%, -50%) rotate(0deg)";

    chart.forEach(note => {
        const el = noteElements.get(note.id);

        if (!el || note.judged) {
            if (el) el.style.display = "none";
            return;
        }

        const progress =
            (elapsed - (note.hitTime - APPROACH_TIME)) / APPROACH_TIME;

        if (progress < 0 || progress > 1.12) {
            el.style.display = "none";
            return;
        }

        el.style.display = "block";

        // lane 决定横向位置，progress 决定下落位置
        const x = cx + note.lane * rect.width;
        const y = judgeY - (1 - progress) * travelDistance;

        el.style.position = "absolute";
        el.style.left = `${x}px`;
        el.style.top = `${y}px`;
        el.style.transform = "translate(-50%, -50%) rotate(0deg)";

        // 长条音符向上延伸
        if (note.type === "hold") {
            const tail = el.querySelector(".phHoldTail");

            if (tail) {
                tail.style.height =
                    `${note.duration / APPROACH_TIME * travelDistance}px`;
            }
        }
    });
}

    function showFeedback(text, color) {
        feedback.textContent = text;
        feedback.style.color = color;
        feedback.classList.remove("phFeedbackPop");
        void feedback.offsetWidth;
        feedback.classList.add("phFeedbackPop");
    }

    function updateScore(points) {
        score += points;
        scoreText.textContent = String(score).padStart(7, "0");
    }

    function markJudged(note, result, points) {
        if (note.judged) return;

        note.judged = true;
        judgedCount++;

        const el = noteElements.get(note.id);
        if (el) el.style.display = "none";

        if (result === "MISS") {
            combo = 0;
            showFeedback("MISS", "#ff536c");
        } else {
            combo++;
            maxCombo = Math.max(maxCombo, combo);
            updateScore(points);
            showFeedback(result, result === "PERFECT" ? "#ffe78a" : "#8deaff");
        }

        comboText.textContent = `${combo} COMBO`;
        maxComboText.textContent = `MAX COMBO: ${maxCombo}`;
        progressText.textContent = `${judgedCount} / ${TOTAL_NOTES}`;
    }

    function judgeInput() {
        if (!started || finished || holdingNote) return;

        const elapsed = getElapsed();

        const available = chart.filter(note =>
            !note.judged &&
            !note.holding &&
            Math.abs(note.hitTime - elapsed) <= GOOD_WINDOW
        );

        if (!available.length) {
            showFeedback("MISS", "#ff536c");
            combo = 0;
            comboText.textContent = "0 COMBO";
            return;
        }

        available.sort((a, b) => Math.abs(a.hitTime - elapsed) - Math.abs(b.hitTime - elapsed));

        const first = available[0];
        const groupNotes = available.filter(note =>
            note.group === first.group &&
            Math.abs(note.hitTime - first.hitTime) < 0.025
        );

        const error = Math.abs(first.hitTime - elapsed);

        if (error <= PERFECT_WINDOW) {
            lastFeedback = "PERFECT";
        } else if (error <= GREAT_WINDOW) {
            lastFeedback = "GREAT";
        } else {
            lastFeedback = "GOOD";
        }

        // 长条音符：按下开始，松开结束
        const hold = groupNotes.find(note => note.type === "hold");

        if (hold) {
            hold.holding = true;
            holdingNote = hold;
            holdStartTime = elapsed;
            showFeedback("HOLD!", "#8deaff");
            const el = noteElements.get(hold.id);
            if (el) el.classList.add("phHolding");
            return;
        }

        groupNotes.forEach(note => markJudged(note, lastFeedback, lastFeedback === "PERFECT" ? 1000 : lastFeedback === "GREAT" ? 700 : 400));
    }

    function releaseHold() {
        if (!holdingNote || finished) return;

        const elapsed = getElapsed();
        const required = holdingNote.duration;
        const held = elapsed - holdStartTime;

        if (held >= required * 0.82) {
            markJudged(holdingNote, "PERFECT", 1500);
        } else {
            markJudged(holdingNote, "MISS", 0);
        }

        holdingNote.holding = false;
        holdingNote = null;
    }

    function updateMisses(elapsed) {
        chart.forEach(note => {
            if (note.judged || note.holding) return;

            if (elapsed > note.hitTime + GOOD_WINDOW) {
                markJudged(note, "MISS", 0);
            }
        });
    }

    function finishGame() {
        if (finished) return;
        finished = true;

        if (animationId) cancelAnimationFrame(animationId);
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("keyup", onKeyUp);

        layer.innerHTML = `
            <div class="rhythmLayer">
                <div class="phResult">
                    <div class="phResultTag">CHAPTER III CLEAR</div>
                    <h1>RHYTHM SYNCHRONIZED</h1>
                    <div class="phResultScore">${String(score).padStart(7, "0")}</div>
                    <div class="phResultLabel">FINAL SCORE</div>
                    <div class="phResultCombo">MAX COMBO · ${maxCombo}</div>
                    <button id="rhythmContinue" class="phContinue">CONTINUE</button>
                </div>
            </div>
        `;

        document.getElementById("rhythmContinue").onclick = () => {
            hide(chapter);
            startChapter4();
        };
    }

    function gameLoop() {
        if (!started || finished) return;

        const elapsed = getElapsed();

        updateNotePositions(elapsed);
        updateMisses(elapsed);

        if (judgedCount >= TOTAL_NOTES && elapsed > chart[chart.length - 1].hitTime + 1) {
            finishGame();
            return;
        }

        animationId = requestAnimationFrame(gameLoop);
    }

    function onKeyDown(event) {
        if (event.code !== "Space" && event.code !== "Enter") return;
        if (event.repeat) return;

        if (!started) return;
        event.preventDefault();
        judgeInput();
    }

    function onKeyUp(event) {
        if (event.code === "Space" || event.code === "Enter") {
            releaseHold();
        }
    }

    function startGame() {
        if (started || finished) return;

        started = true;
        startArea.style.display = "none";
        startTime = performance.now();

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("keyup", onKeyUp);

        gameLoop();
    }

    createNoteElements();
    startButton.addEventListener("click", startGame);
}
//======================================================
// Start Chapter III
//======================================================

async function startChapter3(){

    setState(STATES.CHAPTER3);

    await chapterTransition(
        "III",
        "The Rhythm of Life",
        "Inspired by Phigros"
    );

    await playChapterScenes(chapter3Scenes);

    await playRhythmGame();

}//======================================================
// Chapter IV - Victory
//======================================================

const chapter4Scenes = [
    {
        title: "The Final Battle",
        subtitle: "每一次挑战，都是新的开始。",
        description: "Strength is not measured by victories alone.",
        background: "assets/images/chapter4/1.jpg"
    },
    {
        title: "The Moment of Glory",
        subtitle: "所有努力，终将闪耀。",
        description: "Every step forward deserves to be celebrated.",
        background: "assets/images/chapter4/2.jpg"
    }
];


//======================================================
// Victory Animation
//======================================================

async function showVictory(){

    setState("victory");

    show(ending);

    ending.innerHTML = `
        <div class="victory">
            <div class="victorySmall">MATCH RESULT</div>

            <div class="victoryTitle">
                VICTORY
            </div>

            <div class="victorySub">
                ALL MISSIONS COMPLETED
            </div>

            <div class="victoryDivider"></div>

            <p>You've made it through every challenge.</p>

            <button id="victoryContinue">
                CLAIM YOUR REWARD
            </button>
        </div>
    `;

    ending.classList.add("fadeIn");

    await new Promise(resolve=>{
        document.getElementById("victoryContinue")
            .addEventListener("click",resolve,{once:true});
    });

    ending.classList.remove("fadeIn");
    hide(ending);

}


//======================================================
// Start Chapter IV
//======================================================

async function startChapter4(){

    setState(STATES.CHAPTER4);

    await chapterTransition(
        "IV",
        "The Final Victory",
        "Inspired by Honor of Kings"
    );

    await playChapterScenes(chapter4Scenes);

    await showVictory();

    await showMissionComplete();

}//======================================================
// Mission Complete - Final Reveal
//======================================================

//======================================================
// Mission Complete - FIXED
//======================================================

function showMissionComplete(){

    setState(STATES.ENDING);

    show(ending);

    ending.innerHTML = `
        <div class="completePanel">

            <div class="completeLabel">
                PROJECT ASTERISM / FINAL REPORT
            </div>

            <div class="completeTitle">
                MISSION COMPLETE
            </div>

            <div class="completeDivider"></div>

            <div class="completeText">
                After travelling across worlds,<br>
                crossing the galaxy,<br>
                following the rhythm,<br>
                and overcoming every challenge...
            </div>

            <div class="completeQuestion">
                We finally found the answer.
            </div>

            <div class="completeName">
                ${PLAYER}
            </div>

            <div class="completeText">
                The most important person in this journey<br>
                has always been you.
            </div>

            <button id="revealBirthday">
                REVEAL FINAL MESSAGE
            </button>

        </div>
    `;

    ending.classList.add("fadeIn");

    const button = document.getElementById("revealBirthday");

    button.onclick = function(){

        button.disabled = true;

        ending.classList.remove("fadeIn");

        showBirthday();

    };

}


//======================================================
// Birthday - FIXED
//======================================================

function showBirthday(){

    setState("birthday");

    show(ending);

    ending.innerHTML = `
        <div class="birthday">

            <div class="birthdaySmall">
                TODAY IS YOUR DAY
            </div>

            <div class="birthdayTitle">
                HAPPY
            </div>

            <div class="birthdayTitle birthdayGold">
                BIRTHDAY
            </div>

            <div class="birthdayName">
                ${PLAYER}
            </div>

            <div class="birthdayDivider"></div>

            <div class="birthdayText">
                愿你所遇皆美好，所行皆坦途。<br>
                May every new chapter bring you<br>
                happiness, courage and wonder.
            </div>

            <div class="birthdayFooter">
                A NEW YEAR. A NEW JOURNEY.
            </div>

            <button id="birthdayContinue">
                VIEW DEVELOPER CREDITS
            </button>

        </div>
    `;

    ending.classList.add("fadeIn");

    createFireworks();

    document.getElementById("birthdayContinue").onclick = function(){

        ending.classList.remove("fadeIn");

        hide(ending);

        showCredits();

    };

}


//======================================================
// Fireworks
//======================================================

function createFireworks(){

    const layer = document.getElementById("effectLayer");

    layer.innerHTML = "";

    for(let i=0;i<9;i++){

        const firework = document.createElement("div");

        firework.className = "firework";

        firework.style.left =
            (10+Math.random()*80)+"%";

        firework.style.top =
            (10+Math.random()*65)+"%";

        firework.style.animationDelay =
            (Math.random()*2)+"s";

        layer.appendChild(firework);

    }

}


//======================================================
// Developer Credits
//======================================================

function showCredits(){

    setState(STATES.CREDITS);

    show(credits);

    credits.innerHTML = `
        <div class="credits">

            <div class="creditTitle">
                PROJECT ASTERISM
            </div>

            <div class="creditSubtitle">
                DEVELOPER CREDITS
            </div>

            <div class="creditBlock">
                <div class="creditRole">
                    PROGRAMMING
                </div>
                <div class="creditName">
                    OpenAI × zzc
                </div>
            </div>

            <div class="creditBlock">
                <div class="creditRole">
                    CREATIVE DESIGN
                </div>
                <div class="creditName">
                    zzc
                </div>
            </div>

            <div class="creditBlock">
                <div class="creditRole">
                    TO:
                </div>
                <div class="creditName">
                    ${PLAYER}
                </div>
            </div>

            <div class="versionEnd">
                VERSION ${VERSION}
                <br>
                PROJECT ASTERISM · 2026
            </div>

            <button id="restartGame">
                RETURN TO TITLE
            </button>

        </div>
    `;

    credits.classList.add("fadeIn");

    document.getElementById("restartGame")
        .addEventListener("click",()=>{
            location.reload();
        });

}


//======================================================
// Skip Button
//======================================================

const skipButton = document.getElementById("skipButton");

if(skipButton){

    skipButton.addEventListener("click",()=>{

        if(currentState === STATES.LAUNCHER) return;

        if(currentState === STATES.CREDITS) return;

        // 跳过按钮仅用于跳过当前场景的等待，
        // 不直接跳过整个生日流程。

        const button = document.querySelector(
            ".continueButton, #acceptMission, #victoryContinue, #revealBirthday, #birthdayContinue"
        );

        if(button) button.click();

    });

}//======================================================
// Final Integration - Startup & Music
//======================================================

let musicStarted = false;

function startBackgroundMusic(){

    if(musicStarted || !bgm) return;

    musicStarted = true;

    bgm.volume = 0.35;

    bgm.play().catch(error=>{
        console.warn("[ASTERISM] Music could not start:",error);
        musicStarted = false;
    });

}


// Keyboard startup
// Part 2 已经负责键盘启动，这里只负责音乐。

document.addEventListener("keydown",function(){

    if(gameStarted && currentState !== STATES.LAUNCHER){
        startBackgroundMusic();
    }

});


// Mouse startup
document.addEventListener("click",function(){

    if(currentState !== STATES.LAUNCHER) return;

    if(gameStarted) return;

    gameStarted = true;

    startBackgroundMusic();

    startBoot();

});


// Mobile startup
document.addEventListener("touchstart",function(){

    if(currentState !== STATES.LAUNCHER) return;

    if(gameStarted) return;

    gameStarted = true;

    startBackgroundMusic();

    startBoot();

},{passive:true});


//======================================================
// Initial UI
//======================================================

hide(boot);
hide(story);
hide(chapter);
hide(ending);
hide(credits);

if(skipButton){
    skipButton.style.display = "none";
}

console.log(
    "%cPROJECT ASTERISM",
    "color:#d9b76e;font-size:24px;font-weight:bold;"
);

console.log(
    "%cSystem initialized. Waiting for player...",
    "color:#8fcfff;font-size:13px;"
);
// ASTERISM DEBUG
document.addEventListener("click", function(event) {
    if (event.target.closest("#revealBirthday")) {
        console.log("REVEAL BUTTON CLICKED");
        console.log("Current State:", currentState);

        showBirthday();
    }
}, true);