//======================================================
// Project Asterism
// Version Final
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

    await startGenshinGlider3D();

    await finishChapter1();

    await startChapter2();

}

//======================
// startGenshinGlider3D
//======================

async function startGenshinGlider3D(){

    return new Promise(async(resolve)=>{

        hide(story);
        show(chapter);

        chapter.innerHTML = "";

        //======================
        // Root UI
        //======================

        const root = document.createElement("div");
        root.id = "genshin3dRoot";

        root.style.position = "absolute";
        root.style.left = "0";
        root.style.top = "0";
        root.style.width = "100%";
        root.style.height = "100%";
        root.style.background = "#87CEEB";
        root.style.overflow = "hidden";

        chapter.appendChild(root);


        //======================
        // Three.js Loader
        //======================

        if (typeof THREE === "undefined") {

            await new Promise((resolve, reject) => {

                const script = document.createElement("script");

                script.src = "https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.min.js";

                script.onload = () => {

                    if (typeof THREE !== "undefined") {
                        resolve();
                    } else {
                        reject(new Error("Three.js loaded but THREE is undefined"));
                    }

                };

                script.onerror = () => {

                    reject(new Error("Failed to load Three.js"));

                };

                document.head.appendChild(script);

            });

        }

        //======================
        // Renderer
        //======================

        const renderer=new THREE.WebGLRenderer({

            antialias:true

        });

        renderer.setPixelRatio(window.devicePixelRatio);

        renderer.setSize(window.innerWidth,window.innerHeight);

        renderer.shadowMap.enabled=true;

        renderer.shadowMap.type=THREE.PCFSoftShadowMap;

        root.appendChild(renderer.domElement);

        //======================
        // Scene
        //======================

        const scene=new THREE.Scene();

        scene.fog=new THREE.Fog(

            0xbfdfff,
            120,
            1200

        );

        //======================
        // Camera
        //======================

        const camera=new THREE.PerspectiveCamera(

            70,
            window.innerWidth/window.innerHeight,
            0.1,
            3000

        );

        //======================
        // Clock
        //======================

        const clock=new THREE.Clock();

        //======================
        // Lights
        //======================

        const ambient=new THREE.AmbientLight(
            0xffffff,
            1.6
        );

        scene.add(ambient);

        const sun=new THREE.DirectionalLight(
            0xffffff,
            2.5
        );

        sun.position.set(
            300,
            500,
            120
        );

        sun.castShadow=true;

        sun.shadow.mapSize.width=4096;
        sun.shadow.mapSize.height=4096;

        scene.add(sun);

        //======================
        // Sky
        //======================

        const skyGeometry=new THREE.SphereGeometry(

            1800,
            64,
            64

        );

        const skyMaterial=new THREE.ShaderMaterial({

            side:THREE.BackSide,

            uniforms:{

                top:{
                    value:new THREE.Color(0x5aa9ff)
                },

                bottom:{
                    value:new THREE.Color(0xdff6ff)
                }

            },

            vertexShader:`

                varying vec3 vPos;

                void main(){

                    vPos=position;

                    gl_Position=projectionMatrix*
                    modelViewMatrix*
                    vec4(position,1.0);

                }

            `,

            fragmentShader:`

                varying vec3 vPos;

                uniform vec3 top;

                uniform vec3 bottom;

                void main(){

                    float h=normalize(vPos).y*0.5+0.5;

                    gl_FragColor=vec4(

                        mix(bottom,top,pow(h,1.2)),

                        1.0

                    );

                }

            `

        });

        const sky=new THREE.Mesh(
            skyGeometry,
            skyMaterial
        );

        scene.add(sky);

        //======================
        // Sun Glow
        //======================

        const sunMesh=new THREE.Mesh(

            new THREE.SphereGeometry(
                35,
                32,
                32
            ),

            new THREE.MeshBasicMaterial({

                color:0xfff6c9

            })

        );

        sunMesh.position.set(
            520,
            420,
            -700
        );

        scene.add(sunMesh);

        //======================
        // Terrain
        //======================

        const world=new THREE.Group();

        scene.add(world);

        const terrainMaterial=new THREE.MeshStandardMaterial({

            color:0x62b96b,
            roughness:.95

        });

        const mountainMaterial=new THREE.MeshStandardMaterial({

            color:0x70836d,
            roughness:1

        });

        //======================
        // Main Island
        //======================

        const island=new THREE.Mesh(

            new THREE.CylinderGeometry(

                220,
                310,
                90,
                64

            ),

            terrainMaterial

        );

        island.position.set(
            0,
            -30,
            0
        );

        island.receiveShadow=true;

        island.castShadow=true;

        world.add(island);

        //======================
        // Mountain Range
        //======================

        for(let i=0;i<36;i++){

            const h=
                70+
                Math.random()*180;

            const m=new THREE.Mesh(

                new THREE.ConeGeometry(

                    30+
                    Math.random()*55,

                    h,

                    8

                ),

                mountainMaterial

            );

            const angle=Math.random()*Math.PI*2;

            const r=120+
                    Math.random()*90;

            m.position.set(

                Math.cos(angle)*r,

                h/2-10,

                Math.sin(angle)*r

            );

            m.castShadow=true;

            m.receiveShadow=true;

            world.add(m);

        }

        //======================
        // Floating Islands
        //======================

        const floatingIslands=[];

        for(let i=0;i<12;i++){

            const group=new THREE.Group();

            const body=new THREE.Mesh(

                new THREE.CylinderGeometry(

                    18+Math.random()*20,
                    32+Math.random()*25,
                    18+Math.random()*10,
                    24

                ),

                terrainMaterial

            );

            body.castShadow=true;
            body.receiveShadow=true;

            group.add(body);

            group.position.set(

                (Math.random()-.5)*900,

                80+Math.random()*240,

                -500+Math.random()*1300

            );

            group.userData.speed=
                .15+
                Math.random()*.25;

            floatingIslands.push(group);

            scene.add(group);

        }

        //======================
        // Cloud Layer
        //======================

        const clouds=[];

        const cloudMaterial=new THREE.MeshLambertMaterial({

            color:0xffffff,
            transparent:true,
            opacity:.85

        });

        for(let i=0;i<140;i++){

            const cloud=new THREE.Group();

            const count=4+Math.floor(Math.random()*5);

            for(let j=0;j<count;j++){

                const p=new THREE.Mesh(

                    new THREE.SphereGeometry(

                        10+Math.random()*18,
                        18,
                        18

                    ),

                    cloudMaterial

                );

                p.position.set(

                    j*12,

                    Math.random()*8,

                    (Math.random()-.5)*12

                );

                cloud.add(p);

            }

            cloud.position.set(

                (Math.random()-.5)*1800,

                90+Math.random()*280,

                (Math.random()-.5)*1800

            );

            cloud.userData.speed=
                .2+
                Math.random()*.3;

            clouds.push(cloud);

            scene.add(cloud);

        }

        //======================
        // Distant Cloud Ocean
        //======================

        const sea=new THREE.Mesh(

            new THREE.CircleGeometry(

                1500,
                96

            ),

            new THREE.MeshBasicMaterial({

                color:0xffffff,
                transparent:true,
                opacity:.45

            })

        );

        sea.rotation.x=-Math.PI/2;

        sea.position.y=-35;

        scene.add(sea);

        //======================
        // Environment Containers
        //======================

        const trees=[];
        const waterfalls=[];
        const rocks=[];
        const windRings=[];
        const windParticles=[];

        let running=true;

        window.__genshinFinished = false;

        //======================
        // Trees
        //======================

        const treeGroup = new THREE.Group();
        world.add(treeGroup);

        for(let i=0;i<180;i++){

            const tree = new THREE.Group();

            const trunk = new THREE.Mesh(

                new THREE.CylinderGeometry(
                    0.8,
                    1.2,
                    8,
                    8
                ),

                new THREE.MeshStandardMaterial({
                    color:0x6b4525
                })

            );

            trunk.position.y=4;

            tree.add(trunk);

            const leaf = new THREE.Mesh(

                new THREE.ConeGeometry(
                    4+Math.random()*2,
                    10+Math.random()*4,
                    8
                ),

                new THREE.MeshStandardMaterial({
                    color:0x43a047
                })

            );

            leaf.position.y=11;

            tree.add(leaf);

            const angle=Math.random()*Math.PI*2;
            const radius=25+Math.random()*160;

            tree.position.set(
                Math.cos(angle)*radius,
                15,
                Math.sin(angle)*radius
            );

            tree.rotation.y=Math.random()*Math.PI*2;

            tree.traverse(m=>{
                if(m.isMesh){
                    m.castShadow=true;
                    m.receiveShadow=true;
                }
            });

            treeGroup.add(tree);

            trees.push(tree);

        }

        //======================
        // Rock Field
        //======================

        const rockMaterial = new THREE.MeshStandardMaterial({

            color:0x8d8d8d,
            roughness:1

        });

        for(let i=0;i<65;i++){

            const rock=new THREE.Mesh(

                new THREE.DodecahedronGeometry(
                    3+Math.random()*8
                ),

                rockMaterial

            );

            const angle=Math.random()*Math.PI*2;
            const radius=40+Math.random()*220;

            rock.position.set(

                Math.cos(angle)*radius,

                2+Math.random()*3,

                Math.sin(angle)*radius

            );

            rock.rotation.set(

                Math.random()*Math.PI,

                Math.random()*Math.PI,

                Math.random()*Math.PI

            );

            rock.castShadow=true;
            rock.receiveShadow=true;

            world.add(rock);

            rocks.push(rock);

        }

        //======================
        // Waterfalls
        //======================

        const waterfallMaterial=new THREE.MeshBasicMaterial({

            color:0x8be9ff,

            transparent:true,

            opacity:.65

        });

        for(let i=0;i<6;i++){

            const mesh=new THREE.Mesh(

                new THREE.PlaneGeometry(
                    12,
                    80
                ),

                waterfallMaterial

            );

            const angle=i/6*Math.PI*2;

            mesh.position.set(

                Math.cos(angle)*180,

                5,

                Math.sin(angle)*180

            );

            mesh.lookAt(0,5,0);

            world.add(mesh);

            waterfalls.push(mesh);

        }

        //======================
        // Wind Rings - Curved Flight Route
        //======================

        const ringGeometry = new THREE.TorusGeometry(
            6,
            .55,
            12,
            48
        );

        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0x66f7ff,
            transparent: true,
            opacity: .9
        });

        // Flight Route
        const routePoints = [];

        for(let i=0;i<55;i++){

            const t = i/54;

            // Smooth curved route
            const x=
                Math.sin(t*Math.PI*2.2)*42+
                Math.sin(t*Math.PI*4)*10;

            const y=
                120+
                Math.sin(t*Math.PI*2)*16+
                Math.sin(t*Math.PI*5)*5;

            const z=200-i*20;

            routePoints.push(
                new THREE.Vector3(x,y,z)
            );

        }

        // Create Rings
        for(let i=0;i<55;i++){

            const ring = new THREE.Mesh(
                ringGeometry,
                ringMaterial.clone()
            );

            ring.position.copy(routePoints[i]);

            ring.rotation.set(0,0,0);

            ring.userData.hit=false;
            ring.userData.index=i;

            scene.add(ring);
            windRings.push(ring);

        }
        //======================
        // Wind Particles
        //======================

        const particleGeometry=new THREE.SphereGeometry(

            .4,
            6,
            6

        );

        for(let i=0;i<700;i++){

            const particle=new THREE.Mesh(

                particleGeometry,

                new THREE.MeshBasicMaterial({

                    color:0xffffff,

                    transparent:true,

                    opacity:.65

                })

            );

            particle.position.set(

                (Math.random()-.5)*1400,

                Math.random()*350,

                (Math.random()-.5)*1400

            );

            particle.userData.speed=

                .6+

                Math.random()*1.5;

            scene.add(particle);

            windParticles.push(particle);

        }


         //======================
         // World Update
         //======================

        function updateWorld(delta){

            const dt = Math.min(delta, 0.033);

            floatingIslands.forEach(island=>{

                island.position.y +=
                    Math.sin(
                        performance.now()*0.001*
                        island.userData.speed
                    )*dt*2;

                island.rotation.y += dt*0.08;

            });

            clouds.forEach(cloud=>{

                cloud.position.x +=
                    cloud.userData.speed*dt*8;

                if(cloud.position.x > 1000){
                    cloud.position.x = -1000;
                }

            });

            waterfalls.forEach((w,i)=>{

                w.material.opacity =
                    0.55+
                    Math.sin(
                        performance.now()*0.004+i
                    )*0.15;

            });

            windParticles.forEach(p=>{

                p.position.z +=
                    p.userData.speed*dt*20;

                if(p.position.z > 700){
                    p.position.z = -700;
                }

            });

        }


        //======================
        // Player
        //======================

        const player = new THREE.Group();

        scene.add(player);

        const body = new THREE.Mesh(

            new THREE.CapsuleGeometry(
                2.4,
                5,
                8,
                16
            ),

            new THREE.MeshStandardMaterial({

                color:0xf2f2f2

            })

        );

        body.castShadow = true;

        player.add(body);

        // Head

        const head = new THREE.Mesh(

            new THREE.SphereGeometry(
                1.5,
                20,
                20
            ),

            new THREE.MeshStandardMaterial({

                color:0xffe0bd

            })

        );

        head.position.y = 5;

        head.castShadow = true;

        player.add(head);

        // Hair

        const hair = new THREE.Mesh(

            new THREE.SphereGeometry(
                1.55,
                20,
                20,
                0,
                Math.PI*2,
                0,
                Math.PI/2
            ),

            new THREE.MeshStandardMaterial({

                color:0xd5c06c

            })

        );

        hair.position.y = 5.2;

        player.add(hair);

        // Wings

        const wingMaterial = new THREE.MeshStandardMaterial({

            color:0xffffff,

            transparent:true,

            opacity:.92,

            side:THREE.DoubleSide

        });

        const leftWing = new THREE.Mesh(

            new THREE.PlaneGeometry(
                10,
                5
            ),

            wingMaterial

        );

        leftWing.position.set(

            -5,
            2,
            0

        );

        leftWing.rotation.y=Math.PI*.35;

        player.add(leftWing);

        const rightWing = leftWing.clone();

        rightWing.position.x=5;

        rightWing.rotation.y=-Math.PI*.35;

        player.add(rightWing);

        player.position.set(

            0,
            120,
            260

        );

        //======================
        // Flight Data
        //======================

        const velocity = new THREE.Vector3();

        const direction = new THREE.Vector3();

        let speed = 35;

        const MIN_SPEED = 30;
        const MAX_SPEED = 65;

        let boost = false;

        let score = 0;

        let remainTime = 30;

        let finished = false;

        //======================
        // Keys
        //======================

        const keys = {

            w:false,
            a:false,
            s:false,
            d:false,
            shift:false

        };

        function keyDown(e){

            switch(e.key.toLowerCase()){

                case "w":

                    keys.w=true;

                    break;

                case "a":

                    keys.a=true;

                    break;

                case "s":

                    keys.s=true;

                    break;

                case "d":

                    keys.d=true;

                    break;

                case "shift":

                    keys.shift=true;

                    break;

            }

        }

        function keyUp(e){

            switch(e.key.toLowerCase()){

                case "w":

                    keys.w=false;

                    break;

                case "a":

                    keys.a=false;

                    break;

                case "s":

                    keys.s=false;

                    break;

                case "d":

                    keys.d=false;

                    break;

                case "shift":

                    keys.shift=false;

                    break;

            }

        }

        document.addEventListener(
            "keydown",
            keyDown
        );

        document.addEventListener(
            "keyup",
            keyUp
        );

        //======================
        // Camera
        //======================

        camera.position.set(

            0,
            135,
            315

        );

        const cameraTarget = new THREE.Vector3();

        //======================
        // HUD
        //======================

        const hud = document.createElement("div");

        hud.style.position="absolute";

        hud.style.left="30px";

        hud.style.top="30px";

        hud.style.color="white";

        hud.style.fontFamily="Orbitron";

        hud.style.fontSize="20px";

        hud.style.lineHeight="1.9";

        hud.style.textShadow="0 0 10px black";

        hud.innerHTML=`

        <div id="ringHUD">

        RINGS : 0 / 55

        </div>

        <div id="timeHUD">

        TIME : 30

        </div>

        `;

        root.appendChild(hud);

        const ringHUD=document.getElementById("ringHUD");

        const timeHUD=document.getElementById("timeHUD");

        //======================
        // Camera Update
        //======================

        function updateCamera(delta){

            cameraTarget.copy(

                player.position

            );

            camera.position.lerp(

                new THREE.Vector3(

                    player.position.x,

                    player.position.y+16,

                    player.position.z+42

                ),

                delta*2.8

            );

            camera.lookAt(

                cameraTarget

            );

        }

        //======================
        // Mouse Control
        //======================

        let mouseX = 0;
        let mouseY = 0;

        window.addEventListener("mousemove",e=>{

            mouseX=(e.clientX/window.innerWidth-.5)*2;

            mouseY=(e.clientY/window.innerHeight-.5)*2;

        });


        //======================
        // Flight Update - Improved Control
        //======================

        function updatePlayer(delta){

            delta=Math.min(delta,0.033);

            // Shift 加速
            boost=keys.shift;

            const targetSpeed=boost?48:38;
            speed+=(targetSpeed-speed)*Math.min(1,delta*2);

            // WASD：A/D 左右，W/S 上下
            const inputX=(keys.d?1:0)-(keys.a?1:0);
            const inputY=(keys.w?1:0)-(keys.s?1:0);

            // 平滑但响应迅速的方向控制
            velocity.x+=(inputX*48-velocity.x)*Math.min(1,delta*5);
            velocity.y+=(inputY*32-velocity.y)*Math.min(1,delta*5);

            player.position.x+=velocity.x*delta;
            player.position.y+=velocity.y*delta;

            // 自动向前滑翔
            player.position.z-=speed*delta;

            // 活动范围
            player.position.x=Math.max(-110,Math.min(110,player.position.x));
            player.position.y=Math.max(75,Math.min(190,player.position.y));

            // 世界跟随
            world.position.z=player.position.z;

            // 角色倾斜
            player.rotation.z=-velocity.x*0.012;
            player.rotation.x=velocity.y*0.008;

            // 滑翔翼动画
            const flap=Math.sin(performance.now()*0.012)*0.16;
            leftWing.rotation.z=flap-0.22;
            rightWing.rotation.z=-flap+0.22;
        }


        //======================
        // Floating Islands Update
        //======================

        function updateFloating(delta){

            floatingIslands.forEach(island=>{

                island.rotation.y+=

                    delta*.08;

                island.position.y+=

                    Math.sin(

                        performance.now()*.0006+

                        island.position.x

                    )*

                    delta*.7;

            });

        }

        //======================
        // Clouds Update
        //======================

        function updateClouds(delta){

            clouds.forEach(c=>{

                c.position.x+=

                    c.userData.speed*

                    delta*18;

                if(c.position.x>1000){

                    c.position.x=-1000;

                }

            });

        }

        //======================
        // Particles Update
        //======================

        function updateParticles(delta){

            windParticles.forEach(p=>{

                p.position.z+=

                    p.userData.speed*

                    delta*40;

                if(

                    p.position.z>

                    player.position.z+180

                ){

                    p.position.z=

                        player.position.z-1200;

                    p.position.x=

                        (Math.random()-.5)*900;

                    p.position.y=

                        Math.random()*320;

                }

            });

        }

        //======================
        // HUD Update
        //======================

        function updateHUD(){

            ringHUD.textContent=

                "RINGS : "+score+" / 55";

            timeHUD.textContent=

                "TIME : "+Math.max(

                    0,

                    Math.ceil(remainTime)

                );

        }

                //======================
        // Rock Generate
        //======================

        const obstacleRocks = [];

        const obstacleMaterial = new THREE.MeshStandardMaterial({

            color:0x727272,
            roughness:1

        });

        function spawnRock(){

            const size =
                3 + Math.random()*7;

            const rock = new THREE.Mesh(

                new THREE.DodecahedronGeometry(size),

                obstacleMaterial.clone()

            );

            rock.castShadow = true;
            rock.receiveShadow = true;

            rock.position.set(

                (Math.random()-.5)*420,

                60+Math.random()*210,

                player.position.z-900-Math.random()*500

            );

            rock.rotation.set(

                Math.random()*Math.PI,

                Math.random()*Math.PI,

                Math.random()*Math.PI

            );

            rock.userData={

                radius:size+2,

                rotateX:(Math.random()-.5)*1.4,

                rotateY:(Math.random()-.5)*1.4,

                rotateZ:(Math.random()-.5)*1.4,

                speed:95+Math.random()*45

            };

            scene.add(rock);

            obstacleRocks.push(rock);

        }

        for(let i=0;i<18;i++){

            spawnRock();

        }

        //======================
        // Damage Data
        //======================

        let hp=3;

        let invincible=0;

        let flash=0;

        const flashPlane=new THREE.Mesh(

            new THREE.PlaneGeometry(2,2),

            new THREE.MeshBasicMaterial({

                color:0xff3030,

                transparent:true,

                opacity:0,

                depthWrite:false

            })

        );

        flashPlane.renderOrder=9999;

        camera.add(flashPlane);

        flashPlane.position.z=-1;

        scene.add(camera);

        //======================
        // Rocks Update
        //======================

        function updateRocks(delta){

            if(invincible>0){

                invincible-=delta;

            }

            if(flash>0){

                flash-=delta;

            }

            flashPlane.material.opacity=Math.max(0,flash*1.6);

            for(let i=obstacleRocks.length-1;i>=0;i--){

                const rock=obstacleRocks[i];

                rock.position.z+=rock.userData.speed*delta;

                rock.rotation.x+=rock.userData.rotateX*delta;
                rock.rotation.y+=rock.userData.rotateY*delta;
                rock.rotation.z+=rock.userData.rotateZ*delta;

                const dx=rock.position.x-player.position.x;
                const dy=rock.position.y-player.position.y;
                const dz=rock.position.z-player.position.z;

                const distSq=
                    dx*dx+
                    dy*dy+
                    dz*dz;

                const hitRadius=
                    rock.userData.radius+4;

                if(

                    distSq<hitRadius*hitRadius &&
                    invincible<=0

                ){

                    hp--;

                    invincible=1.2;

                    flash=.35;

                    speed*=0.55;

                    velocity.multiplyScalar(.18);

                    body.material.color.set(0xff6666);

                }

                if(invincible<=0){

                    body.material.color.set(0xf2f2f2);

                }

                if(

                    rock.position.z>

                    player.position.z+180

                ){

                    scene.remove(rock);

                    obstacleRocks.splice(i,1);

                    spawnRock();

                }

            }

            if(hp<=0 && !finished){

                finished=true;

                running=false;

                if(!window.__genshinFinished){

                    window.__genshinFinished=true;

                    finishGame();

                }

            }

        }

//======================
// Wind Rings - Curved Route Update
//======================

// 根据编号生成连续曲线上的风圈位置


function getWindRingPosition(index){

    const t=index/54;

    const x=
        Math.sin(t*Math.PI*2.2)*42+
        Math.sin(t*Math.PI*4)*10;

    const y=
        120+
        Math.sin(t*Math.PI*2)*16+
        Math.sin(t*Math.PI*5)*5;

    const z=200-index*20;

    return new THREE.Vector3(x,y,z);
}

//======================
// Wind Ring Update
//======================

function updateWindRings(delta){

    const dt = Math.min(delta,0.033);

    for(let i=0;i<windRings.length;i++){

        const ring = windRings[i];

        // 已经命中的风圈
        if(ring.userData.hit){

            ring.rotation.z += dt*8;

            ring.scale.multiplyScalar(1+dt*3);

            ring.material.opacity -= dt*3;

            // 动画结束后放到曲线远端
            if(ring.material.opacity<=0){

                const nextIndex =
                    ring.userData.index+55;

                ring.userData.index=nextIndex;

                ring.position.copy(
                    getWindRingPosition(nextIndex)
                );

                ring.scale.set(1,1,1);

                ring.material.opacity=.9;

                ring.userData.hit=false;

                ring.rotation.set(0,0,0);

            }

            continue;

        }

        // 风圈自身旋转
        ring.rotation.y += dt*1.5;

        ring.rotation.z += dt*.25;

        // 注意：这里不再移动 ring.position.z
        // 玩家主动飞向固定的风圈

        const dx=ring.position.x-player.position.x;
        const dy=ring.position.y-player.position.y;
        const dz=ring.position.z-player.position.z;

        const distanceSquared =
            dx*dx+dy*dy+dz*dz;

        // 碰撞判定
        if(distanceSquared<324){

            ring.userData.hit=true;

            spawnRingBurst(ring.position);

            score++;

            // 不再每次命中都大幅增加速度
            speed=Math.min(MAX_SPEED,speed+0.5);

        }

        // 如果玩家飞过了风圈
        // 将风圈放到曲线路线的远端
        if(ring.position.z>player.position.z+30){

            const nextIndex =
                ring.userData.index+55;

            ring.userData.index=nextIndex;

            ring.position.copy(
                getWindRingPosition(nextIndex)
            );

        }

    }

}

        //======================
        // Timer
        //======================

        function updateTimer(delta){

            if(finished) return;

            remainTime-=delta;

            if(remainTime<=0){

                remainTime=0;

                finished=true;

                running=false;

                if(!window.__genshinFinished){

                    window.__genshinFinished=true;

                    finishGame();

                }

            }

            if(score>=55){

                finished=true;

                running=false;

                if(!window.__genshinFinished){

                    window.__genshinFinished=true;

                    finishGame();

                }

            }

        }
        //======================
        // 4D-1
        // Boost Stream
        //======================

        const boostParticles=[];

        const boostGeometry=new THREE.SphereGeometry(
            .28,
            6,
            6
        );

        for(let i=0;i<140;i++){

            const p=new THREE.Mesh(

                boostGeometry,

                new THREE.MeshBasicMaterial({

                    color:0x8be9ff,

                    transparent:true,

                    opacity:0

                })

            );

            p.visible=false;

            scene.add(p);

            boostParticles.push(p);

        }

        function updateBoostEffect(delta){

            const boosting=

                boost||

                speed>120;

            boostParticles.forEach(p=>{

                if(boosting){

                    if(!p.visible){

                        p.visible=true;

                        p.position.copy(player.position);

                        p.position.x+=(Math.random()-.5)*8;

                        p.position.y+=(Math.random()-.5)*6;

                        p.position.z+=Math.random()*12;

                    }

                    p.material.opacity+=

                        (0.7-p.material.opacity)

                        *delta*8;

                    p.position.z+=

                        speed*delta*1.9;

                    p.position.x+=

                        (Math.random()-.5)*

                        delta*18;

                    p.position.y+=

                        (Math.random()-.5)*

                        delta*12;

                    if(

                        p.position.z>

                        player.position.z+30

                    ){

                        p.position.copy(player.position);

                        p.position.x+=(Math.random()-.5)*8;

                        p.position.y+=(Math.random()-.5)*6;

                        p.position.z-=20+Math.random()*25;

                    }

                }

                else{

                    p.material.opacity-=

                        delta*3;

                    if(

                        p.material.opacity<=0

                    ){

                        p.visible=false;

                    }

                }

            });

        }

        //======================
        // Flight Trail
        //======================

        const trail=[];

        for(let i=0;i<40;i++){

            const t=new THREE.Mesh(

                new THREE.SphereGeometry(

                    .45,

                    6,

                    6

                ),

                new THREE.MeshBasicMaterial({

                    color:0xffffff,

                    transparent:true,

                    opacity:0

                })

            );

            scene.add(t);

            trail.push(t);

        }

        let trailIndex=0;

        function updateTrail(delta){

            const p=trail[trailIndex];

            p.position.copy(player.position);

            p.position.z+=5;

            p.material.opacity=.9;

            p.scale.set(1,1,1);

            trailIndex++;

            if(

                trailIndex>=trail.length

            ){

                trailIndex=0;

            }

            trail.forEach(dot=>{

                dot.material.opacity-=

                    delta*1.8;

                dot.scale.multiplyScalar(

                    1+delta*.8

                );

            });

        }

        //======================
        // Camera Shake
        //======================

        let shakePower=0;

        function updateCameraShake(delta){

            if(boost){

                shakePower=Math.min(

                    .55,

                    shakePower+

                    delta*1.5

                );

            }

            else{

                shakePower=Math.max(

                    0,

                    shakePower-

                    delta*2

                );

            }

            camera.position.x+=

                (Math.random()-.5)*

                shakePower;

            camera.position.y+=

                (Math.random()-.5)*

                shakePower;

        }

        //======================
        // Dynamic FOV
        //======================

        function updateFOV(delta){

            const target=

                70+

                Math.max(

                    0,

                    speed-80

                )*.12;

            camera.fov+=

                (target-camera.fov)

                *delta*3;

            camera.updateProjectionMatrix();

        }

        //======================
        // 4D-2
        // Sky & VFX
        //======================

        const ringBursts=[];

        for(let i=0;i<220;i++){

            const p=new THREE.Mesh(

                new THREE.SphereGeometry(.22,6,6),

                new THREE.MeshBasicMaterial({

                    color:0x8ef7ff,

                    transparent:true,

                    opacity:0

                })

            );

            p.visible=false;

            p.userData={

                vx:0,
                vy:0,
                vz:0,
                life:0

            };

            scene.add(p);

            ringBursts.push(p);

        }

        function spawnRingBurst(position){

            let count=0;

            for(const p of ringBursts){

                if(count>=18) break;

                if(p.visible) continue;

                p.visible=true;

                p.position.copy(position);

                p.material.opacity=1;

                p.scale.set(1,1,1);

                p.userData.life=.75;

                p.userData.vx=(Math.random()-.5)*18;

                p.userData.vy=(Math.random()-.5)*18;

                p.userData.vz=(Math.random()-.5)*18;

                count++;

            }

        }

        //======================
        // Wind Stream
        //======================

        const windLines=[];

        for(let i=0;i<90;i++){

            const line=new THREE.Mesh(

                new THREE.CylinderGeometry(
                    .08,
                    .08,
                    6,
                    6
                ),

                new THREE.MeshBasicMaterial({

                    color:0xd8ffff,

                    transparent:true,

                    opacity:0

                })

            );

            line.rotation.x=Math.PI/2;

            line.visible=false;

            scene.add(line);

            windLines.push(line);

        }

        function updateWindStream(delta){

            const active=

                boost||

                speed>115;

            windLines.forEach(line=>{

                if(active){

                    if(!line.visible){

                        line.visible=true;

                        line.position.copy(player.position);

                        line.position.x+=(Math.random()-.5)*12;

                        line.position.y+=(Math.random()-.5)*8;

                        line.position.z-=Math.random()*40;

                    }

                    line.material.opacity=.45;

                    line.position.z+=speed*delta*2.4;

                    if(line.position.z>

                        player.position.z+25){

                        line.position.copy(player.position);

                        line.position.x+=(Math.random()-.5)*12;

                        line.position.y+=(Math.random()-.5)*8;

                        line.position.z-=50-Math.random()*80;

                    }

                }else{

                    line.material.opacity-=delta*3;

                    if(line.material.opacity<=0){

                        line.visible=false;

                    }

                }

            });

        }

        //======================
        // Burst Update
        //======================

        function updateRingBursts(delta){

            ringBursts.forEach(p=>{

                if(!p.visible) return;

                p.userData.life-=delta;

                p.position.x+=p.userData.vx*delta;

                p.position.y+=p.userData.vy*delta;

                p.position.z+=p.userData.vz*delta;

                p.scale.multiplyScalar(1+delta*2);

                p.material.opacity=p.userData.life;

                if(p.userData.life<=0){

                    p.visible=false;

                }

            });

        }

        //======================
        // Dynamic Sky
        //======================

        function updateSky(delta){

            const t=Math.min(

                1,

                Math.max(

                    0,

                    (player.position.y-60)/240

                )

            );

            sky.material.uniforms.top.value.lerp(

                new THREE.Color(

                    t>.6

                    ?0x346bff

                    :0x5aa9ff

                ),

                delta*.8

            );

            sky.material.uniforms.bottom.value.lerp(

                new THREE.Color(

                    t>.6

                    ?0xc9ecff

                    :0xeaf9ff

                ),

                delta*.8

            );

            sunMesh.scale.setScalar(

                1+

                Math.sin(

                    performance.now()*.0018

                )*.04

            );

        }
        //======================
        // 4D-3
        // Final Camera & Result
        //======================

        let finishTimer=0;
        let cameraRoll=0;

        function updateFinishCamera(delta){

            if(!finished) return;

            finishTimer+=delta;

            cameraRoll+=delta*.8;

            camera.position.lerp(

                new THREE.Vector3(

                    player.position.x,

                    player.position.y+25,

                    player.position.z+75

                ),

                delta*1.8

            );

            camera.lookAt(

                player.position.x,

                player.position.y+8,

                player.position.z-50

            );

            camera.rotation.z=

                Math.sin(cameraRoll)*0.02;

        }

        //======================
        // Animate
        //======================

        function animate(){

            requestAnimationFrame(animate);

            const delta=Math.min(

                clock.getDelta(),

                .03

            );

            if(running){

                updateWorld(delta);

                updateFloating(delta);

                updateClouds(delta);

                updateParticles(delta);

                updatePlayer(delta);

                updateCamera(delta);

                updateBoostEffect(delta);

                updateTrail(delta);

                updateCameraShake(delta);

                updateFOV(delta);

                updateWindStream(delta);

                updateRingBursts(delta);

                updateSky(delta);

                updateWindRings(delta);

                updateRocks(delta);

                updateTimer(delta);

                updateHUD();

            }

            else{

                updateFinishCamera(delta);

            }

            renderer.render(

                scene,

                camera

            );

        }

        animate();

        //======================
        // Result Screen
        //======================

        function finishGame(){

            document.removeEventListener(

                "keydown",

                keyDown

            );

            document.removeEventListener(

                "keyup",

                keyUp

            );

            const mask=document.createElement("div");

            mask.style.position="absolute";
            mask.style.left="0";
            mask.style.top="0";
            mask.style.width="100%";
            mask.style.height="100%";
            mask.style.background="rgba(0,0,0,.55)";
            mask.style.backdropFilter="blur(10px)";
            mask.style.display="flex";
            mask.style.alignItems="center";
            mask.style.justifyContent="center";

            root.appendChild(mask);

            const panel=document.createElement("div");

            panel.style.width="620px";
            panel.style.padding="45px";
            panel.style.border="2px solid rgba(255,255,255,.18)";
            panel.style.borderRadius="22px";
            panel.style.background="rgba(20,30,55,.72)";
            panel.style.textAlign="center";
            panel.style.color="white";
            panel.style.fontFamily="Orbitron";
            panel.style.boxShadow="0 0 50px rgba(0,0,0,.45)";

            const star=

                score>=55
                ?3
                :score>=40
                ?2
                :1;

            panel.innerHTML=`

                <div style="font-size:54px;font-weight:bold;">

                    ${
                        score>=55
                        ?"MISSION COMPLETE"
                        :hp<=0
                        ?"MISSION FAILED"
                        :"MISSION END"
                    }

                </div>

                <div style="font-size:52px;margin:28px 0;color:#ffd54f;">

                    ${"★".repeat(star)}

                </div>

                <div style="font-size:24px;line-height:2;">

                    Rings : ${score} / 55<br>

                    HP : ${Math.max(hp,0)}<br>

                    Time Left : ${Math.max(0,Math.ceil(remainTime))}s

                </div>

                <button id="continueMission"

                style="margin-top:35px;
                width:240px;
                height:58px;
                border:none;
                border-radius:12px;
                background:#6dd5ff;
                color:white;
                font-size:22px;
                cursor:pointer;">

                CONTINUE

                </button>

            `;

            mask.appendChild(panel);

            document
            .getElementById("continueMission")
            .onclick=()=>{

                renderer.dispose();

                root.remove();

                resolve();

            };

        }

    });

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
    },
    {
        subtitle:"这个没有游戏绝对不是因为我懒得做了(复刻王者荣耀是不是太难了些)"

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


// Replaces your old playHonorOfKingsGame(). Uses the same story, chapter, hide and show.
function playHonorOfKingsGame(){
return new Promise(resolve=>{
    hide(story); show(chapter);
    const bar=(label,id,red)=>`<div class="hokHealth">${label}<div class="hokBar${red?" enemy":""}"><div id="${id}"></div></div><b id="${id}Text"></b></div>`;
    chapter.innerHTML=`<div id="hokGame">
        <div class="hokSmall">PROJECT ASTERISM / BATTLE MODE</div><div class="hokTitle">THE FINAL BATTLE</div>
        <div class="hokObjective">DESTROY THE ENEMY CRYSTAL</div>
        <div class="hokStatus">${bar("HERO HP","hokPlayerHP")}${bar("ENEMY CRYSTAL","hokCrystalHP",1)}${bar("ALLY CRYSTAL","hokAllyCrystalHP")}<div class="hokLevel">LV <span id="hokLevel">1</span></div></div>
        <canvas id="bc" width="1000" height="560"></canvas>
        <div class="hokControls">WASD move · J attack · Q burst · E dash · R heal · F ultimate · G blink · B recall · 1/2/3 buy</div></div>`;
    const style=document.createElement("style");
    style.textContent=`#hokGame{position:relative;max-width:1100px;margin:auto;padding:18px;color:#fff;font-family:Arial;background:linear-gradient(145deg,#101c29,#172b35);border:1px solid #d2b46e59;box-shadow:0 0 45px #0009}
    .hokSmall{font-size:10px;letter-spacing:3px;color:#c9ae72}.hokTitle{font-size:25px;font-weight:900;letter-spacing:3px}
    .hokObjective,.hokControls{font-size:12px;color:#f2d18a;padding-top:6px}.hokStatus{display:flex;flex-wrap:wrap;gap:15px;padding:12px 0;font-size:11px}
    .hokHealth{flex:1;min-width:130px}.hokBar{height:9px;background:#333;margin:5px 0;border-radius:8px;overflow:hidden}
    .hokBar div{height:100%;background:#55c987}.hokBar.enemy div{background:#df5555}.hokLevel{font-size:18px;color:#f4d38b;font-weight:bold}
    #bc{display:block;width:100%;background:#1d3b30;border:1px solid #8e7950}`;
    document.head.appendChild(style);
    const cv=document.getElementById("bc"),c=cv.getContext("2d");
    const SIZE=2400,VW=1000,VH=560,keys={},units=[],fx=[];
    const BASE=[{x:220,y:2180},{x:2180,y:220}];
    const LANES=[[BASE[0],{x:220,y:220},BASE[1]],[BASE[0],BASE[1]],[BASE[0],{x:2180,y:2180},BASE[1]]];
    const BUSH=[[520,520],[1880,1880],[950,1200],[1450,1200],[1200,2050],[1200,350]];
    const SHOP=[{n:"Blade",cost:300,stat:"atk",add:45},{n:"Armor",cost:300,stat:"max",add:350},{n:"Boots",cost:250,stat:"spd",add:25}];
    let time=0,wave=2,gold=300,kills=0,deaths=0,msg="Destroy the enemy crystal!",last=0,raf,over=false,camX=0,camY=0;
    const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    function add(o){ const u=Object.assign({max:o.hp,cd:0,range:60,atk:0,spd:0,rate:1,r:12},o); units.push(u); return u; }
    function along(lane,t){ // point at fraction t of a lane
        const p=LANES[lane],seg=p.length-1,i=Math.min(seg-1,Math.floor(t*seg)),k=t*seg-i;
        return {x:p[i].x+(p[i+1].x-p[i].x)*k,y:p[i].y+(p[i+1].y-p[i].y)*k};
    }
    const core=[0,1].map(team=>add({...BASE[team],team,type:"core",hp:team?2500:5000,atk:220,range:260,r:40}));
    for(let team=0;team<2;team++) for(let lane=0;lane<3;lane++){
        let prev=null;
        [.38,.18].forEach(t=>prev=add({...along(lane,team?1-t:t),team,lane,type:"tower",hp:team?1500:2600,atk:team?120:180,range:230,r:24,guard:prev}));
    }
    function hero(team,lane,name){
        return add({x:BASE[team].x,y:BASE[team].y,team,lane,name,type:"hero",hp:team?1100:1600,atk:team?70:110,range:150,spd:190,rate:.8,r:18,step:1,dead:0});
    }
    const me=hero(0,1,"YOU");
    [0,0,2,2].forEach((l,i)=>hero(0,l,"Ally "+(i+1)));
    [0,0,1,2,2].forEach((l,i)=>hero(1,l,"Rival "+(i+1)));
    Object.assign(me,{hp:2200,max:2200,atk:160});
    const skill={q:0,e:0,r:0,f:0,g:0},CD={q:6,e:8,r:18,f:30,g:40};
    let level=1,blue=0,red=0,empower=0;
    function levelUp(){
        if(level>=15)return;
        level++; me.max+=100; me.hp=Math.min(me.max,me.hp+220); me.atk+=25;
    }
    const camps=[[700,1100],[1100,700],[1300,1700],[1700,1300],[620,1620],[1780,780]].map(([x,y])=>
        add({x,y,team:2,type:"monster",hp:900,atk:60,range:90,r:22,home:{x,y}}));

    camps[0].buff="blue"; camps[3].buff="red";
    [[850,850,"Sky Drake","drake"],[1550,1550,"Void Lord","lord"]].forEach(([x,y,name,epic])=>
        add({x,y,team:2,type:"monster",name,epic,hp:2400,atk:100,range:110,r:38,home:{x,y}}));
    const bushOf=u=>BUSH.findIndex(([x,y])=>Math.hypot(u.x-x,u.y-y)<90);
    const visible=(a,b)=>{ const i=bushOf(b); return i<0||bushOf(a)===i; };
    function open(t){ // can this target take damage yet?
        if(t.type==="tower") return !t.guard||t.guard.hp<=0;
        if(t.type==="core") return [0,1,2].some(l=>units.every(u=>!(u.type==="tower"&&u.team===t.team&&u.lane===l&&u.hp>0)));
        return true;
    }
    const foes=(u,range)=>units.filter(t=>t!==u&&t.hp>0&&t.team!==u.team&&dist(u,t)<range+t.r&&visible(u,t)&&open(t)).sort((a,b)=>dist(u,a)-dist(u,b));
    function hit(src,t,n){
        if(t.hp<=0||!open(t))return;
        t.hp-=n; t.angry=src; fx.push({x:t.x,y:t.y,r:20,life:.25,col:"#ffe3a0"});
        if(t.hp>0)return;
        t.hp=0;
        if(t.type==="hero"){ t.dead=6+time/40; if(t===me){deaths++;} if(src===me){kills++;gold+=250;levelUp();msg="You defeated "+t.name+"!";} }
        if(t.type==="monster"){ t.dead=40; if(src===me){
            gold+=120; msg="Jungle camp cleared";
            if(t.buff==="blue"){blue=60;msg="Blue buff: skills recharge faster";}
            if(t.buff==="red"){red=60;msg="Red buff: attacks hit harder";}
            if(t.epic){t.dead=90;gold+=300;levelUp();msg=t.name+" slain!";if(t.epic==="lord")empower=60;}
        } }
        if(t.type==="minion"&&src===me)gold+=45;
        if(t.type==="tower")msg=(t.team?"Enemy":"Allied")+" tower destroyed";
    }
    function move(u,p,dt){
        const d=dist(u,p)||1,s=Math.min(d,u.spd*dt);
        u.x+=(p.x-u.x)/d*s; u.y+=(p.y-u.y)/d*s;
    }
    function lanePoint(u){ // walk the lane waypoint by waypoint
        const p=LANES[u.lane],path=u.team?[...p].reverse():p;
        if(dist(u,path[u.step])<60&&u.step<path.length-1)u.step++;
        return path[u.step];
    }
    function spawnWave(){
        for(let team=0;team<2;team++)for(let lane=0;lane<3;lane++)for(let i=0;i<3;i++)
            add({x:BASE[team].x+i*22,y:BASE[team].y+i*22,team,lane,type:"minion",hp:team===0&&empower>0?900:380,atk:team===0&&empower>0?90:35,range:70,spd:80,step:1});
    }
    function cast(k){
        if(skill[k]>0||me.hp<=0)return;
        skill[k]=CD[k];
        const area=(r,n)=>{ foes(me,r).filter(t=>t.type!=="tower"&&t.type!=="core").forEach(t=>hit(me,t,n)); fx.push({x:me.x,y:me.y,r,life:.35,col:"#8cd8ff"}); };
        if(k==="q")area(190,me.atk*2);
        if(k==="f")area(300,me.atk*4);
        if(k==="r")me.hp=Math.min(me.max,me.hp+600);
        if(k==="e"||k==="g"){
            const jump=k==="g"?260:170;
            const dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0);
            me.x=clamp(me.x+(dx||(dy?0:1))*jump,30,SIZE-30); me.y=clamp(me.y+dy*jump,30,SIZE-30);
        }
    }
    function update(dt){
        time+=dt; wave-=dt; gold+=dt*4;
        if(wave<=0){wave=20;spawnWave();}
        blue-=dt; red-=dt; empower-=dt;
        for(const k in skill)skill[k]=Math.max(0,skill[k]-dt*(blue>0?1.4:1));
        for(const u of units){
            u.cd-=dt;
            if(u.hp<=0){
                if((u.type==="hero"||u.type==="monster")&&(u.dead-=dt)<=0){
                    Object.assign(u,u.home||BASE[u.team]); u.hp=u.max; u.step=1; u.angry=null;
                }
                continue;
            }
            if(u.type==="hero"&&dist(u,BASE[u.team])<200)u.hp=Math.min(u.max,u.hp+u.max*.2*dt);
            if(u===me){
                const dx=(keys.d?1:0)-(keys.a?1:0),dy=(keys.s?1:0)-(keys.w?1:0),l=Math.hypot(dx,dy)||1;
                if(dx||dy){me.recall=0;me.x=clamp(me.x+dx/l*me.spd*dt,30,SIZE-30);me.y=clamp(me.y+dy/l*me.spd*dt,30,SIZE-30);}
                if(me.recall>0&&(me.recall-=dt)<=0){Object.assign(me,BASE[0]);msg="Recalled to base";}
                const t=foes(me,me.range)[0];
                if(keys.j&&t&&me.cd<=0){me.cd=me.rate;me.recall=0;hit(me,t,me.atk*(red>0?1.35:1));}
                continue;
            }
            if(u.type==="monster"){
                const a=u.angry;
                if(a&&a.hp>0&&dist(a,u.home)<220){ if(dist(u,a)<u.range&&u.cd<=0){u.cd=u.rate;hit(u,a,u.atk);} }
                else {u.angry=null;u.hp=u.max;}
                continue;
            }
            let list=foes(u,u.type==="hero"?260:u.type==="minion"?150:u.range).filter(t=>t.type!=="monster");
            if(u.type==="tower"||u.type==="core")list.sort((a,b)=>(a.type==="hero")-(b.type==="hero"));
            const t=list[0],retreat=u.type==="hero"&&u.hp<u.max*(u.back?.9:.3);
            u.back=retreat;
            if(retreat){move(u,BASE[u.team],dt);continue;}
            if(t&&dist(u,t)<u.range+t.r){ if(u.cd<=0){u.cd=u.rate;hit(u,t,u.atk);} }
            else if(u.spd)move(u,t||lanePoint(u),dt);
        }
        for(let i=units.length-1;i>=0;i--)if(units[i].type==="minion"&&units[i].hp<=0)units.splice(i,1);
        for(let i=fx.length-1;i>=0;i--)if((fx[i].life-=dt)<=0)fx.splice(i,1);
        if(core[0].hp<=0||core[1].hp<=0)end(core[1].hp<=0);
        else if(time>=300){
            const left=team=>units.filter(u=>u.type==="tower"&&u.team===team&&u.hp>0).length;
            end(left(0)>=left(1));
        }
    }
    function circle(x,y,r,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
    function text(s,x,y,size=12){ c.fillStyle="#fff"; c.font="bold "+size+"px Arial"; c.textAlign="center"; c.fillText(s,x,y); }
    const colour=u=>u===me?"#5dff8f":["#4d9ee8","#e25c5c","#c99a4b"][u.team];
    function roads(){
        c.strokeStyle="#8d8163";c.lineWidth=110;c.lineJoin="round";
        LANES.forEach(p=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.stroke();});
    }
    function draw(){
        camX=clamp(me.x-VW/2,0,SIZE-VW); camY=clamp(me.y-VH/2,0,SIZE-VH);
        c.fillStyle="#1d3b30";c.fillRect(0,0,VW,VH);
        c.save();c.translate(-camX,-camY);
        c.strokeStyle="#2b6f8f88";c.lineWidth=130;c.beginPath();c.moveTo(500,500);c.lineTo(1900,1900);c.stroke();
        roads();
        BUSH.forEach(([x,y])=>circle(x,y,90,"#2f6b3acc"));
        units.forEach(u=>{
            if(u.hp<=0||(u.team===1&&!visible(me,u)))return;
            if(u.type==="tower"||u.type==="core"){c.fillStyle=colour(u);c.fillRect(u.x-u.r,u.y-u.r,u.r*2,u.r*2);}
            else circle(u.x,u.y,u.r,colour(u));
            c.fillStyle="#222";c.fillRect(u.x-25,u.y-u.r-10,50,5);
            c.fillStyle=colour(u);c.fillRect(u.x-25,u.y-u.r-10,50*u.hp/u.max,5);
            if(u.name)text(u.name,u.x,u.y-u.r-15);
        });
        fx.forEach(e=>{c.strokeStyle=e.col;c.lineWidth=4;c.beginPath();c.arc(e.x,e.y,e.r,0,7);c.stroke();});
        c.restore();
        // minimap
        c.save();c.translate(10,10);c.scale(.07,.07);
        c.fillStyle="#0b1815";c.fillRect(0,0,SIZE,SIZE);roads();
        units.forEach(u=>{if(u.hp>0&&(u.team!==1||visible(me,u)))circle(u.x,u.y,u.type==="minion"?22:55,colour(u));});
        c.strokeStyle="#fff";c.lineWidth=14;c.strokeRect(camX,camY,VW,VH);c.restore();
        const score=t=>units.filter(u=>u.type==="hero"&&u.team===t&&u.hp>0).length;
        text(`Alive ${score(0)} v ${score(1)}   K/D ${kills}/${deaths}   Gold ${Math.floor(gold)}   Time left ${Math.floor(Math.ceil(300-time)/60)}:${String(Math.ceil(300-time)%60).padStart(2,"0")}`,VW/2,22,15);
        text(me.hp>0?msg:"Respawning in "+Math.ceil(me.dead)+"s",VW/2,44);
        Object.keys(skill).forEach((k,i)=>{
            const x=662+i*68;circle(x,505,28,skill[k]?"#333c":"#2c6fb0");
            text(skill[k]?Math.ceil(skill[k]):k.toUpperCase(),x,510,16);
        });
        SHOP.forEach((s,i)=>text(`${i+1}: ${s.n} ${s.cost}g`,70+i*110,545));
    }
    function hud(){
        [["hokPlayerHP",me],["hokCrystalHP",core[1]],["hokAllyCrystalHP",core[0]]].forEach(([id,u])=>{
            document.getElementById(id).style.width=Math.max(0,u.hp/u.max*100)+"%";
            document.getElementById(id+"Text").textContent=Math.ceil(Math.max(0,u.hp))+" / "+u.max;
        });
        document.getElementById("hokLevel").textContent=level;
    }
    function down(e){
        const k=e.key.toLowerCase();
        if(!"wasdjqerfgb123".includes(k)||k.length!==1)return;
        e.preventDefault(); keys[k]=true;
        if(k in skill)cast(k);
        if(k==="b"&&me.hp>0){me.recall=4;msg="Recalling, stay still...";}
        const item=SHOP[+k-1];
        if(item&&gold>=item.cost){gold-=item.cost;me[item.stat]+=item.add;msg="Bought "+item.n;}
    }
    const up=e=>keys[e.key.toLowerCase()]=false;
    function end(win){
        over=true; cancelAnimationFrame(raf);
        removeEventListener("keydown",down); removeEventListener("keyup",up);
        const box=document.createElement("div");
        box.style.cssText="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#07101add";
        box.innerHTML=`<div style="letter-spacing:3px;color:#c9ae72">PROJECT ASTERISM / BATTLE REPORT</div><h1 style="font-size:48px;letter-spacing:8px;color:#f2d18a">${win?"VICTORY":"DEFEAT"}</h1><p>LEVEL ${level} &nbsp;|&nbsp; KILLS ${kills}</p><button style="padding:12px 30px">${win?"CONTINUE":"RETRY"}</button>`;
        document.getElementById("hokGame").appendChild(box);
        box.querySelector("button").onclick=()=>{style.remove();chapter.innerHTML="";resolve(win);};
    }
    function loop(ts){
        update(Math.min((ts-last)/1000||0,.035)); last=ts; draw(); hud();
        if(!over)raf=requestAnimationFrame(loop);
    }
    addEventListener("keydown",down); addEventListener("keyup",up);
    raf=requestAnimationFrame(loop);
});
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

    // Honor of Kings Mini Game
    let battleWon=false;

    while(!battleWon){
        battleWon=await playHonorOfKingsGame();
    }

    // Victory & Birthday Ending
    await showVictory();

    showMissionComplete();

}


//======================================================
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

        showCreatorMessage();;

    };

}


//======================================================
// Fireworks - Birthday Ending
//======================================================

function createFireworks(){

    const oldCanvas = document.getElementById("birthdayFireworks");
    if(oldCanvas) oldCanvas.remove();

    if(window.__asterismFireworksFrame){
        cancelAnimationFrame(window.__asterismFireworksFrame);
    }

    const canvas = document.createElement("canvas");
    canvas.id = "birthdayFireworks";
    ending.prepend(canvas);

    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let rockets = [];
    let particles = [];
    let lastLaunch = 0;

    const colors = [
        "#ffd36e",
        "#ff6b9d",
        "#79fff8",
        "#a98bff",
        "#ffffff",
        "#ff9f43"
    ];

    function resize(){
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    resize();

    window.__asterismFireworksResize = resize;
    window.addEventListener("resize", resize);

    function launchRocket(){

        const x = width * (0.12 + Math.random() * 0.76);
        const targetY = height * (0.12 + Math.random() * 0.42);

        rockets.push({
            x:x,
            y:height + 10,
            targetY:targetY,
            speed:280 + Math.random()*150,
            color:colors[Math.floor(Math.random()*colors.length)]
        });

    }

    function explode(x,y,color){

        const count = 65 + Math.floor(Math.random()*45);

        for(let i=0;i<count;i++){

            const angle = Math.random()*Math.PI*2;
            const speed = 55 + Math.random()*230;

            particles.push({
                x:x,
                y:y,
                vx:Math.cos(angle)*speed,
                vy:Math.sin(angle)*speed,
                life:1,
                decay:0.35+Math.random()*0.45,
                radius:1.5+Math.random()*2.5,
                color:color
            });

        }

        // Extra bright center sparks
        for(let i=0;i<12;i++){

            const angle = Math.random()*Math.PI*2;
            const speed = 30+Math.random()*100;

            particles.push({
                x:x,
                y:y,
                vx:Math.cos(angle)*speed,
                vy:Math.sin(angle)*speed,
                life:1,
                decay:0.7,
                radius:2+Math.random()*2,
                color:"#ffffff"
            });

        }

    }

    let previousTime = performance.now();

    function animate(now){

        const delta = Math.min((now-previousTime)/1000,0.035);
        previousTime = now;

        ctx.clearRect(0,0,width,height);

        // Launch new fireworks continuously
        lastLaunch += delta;

        if(lastLaunch > 0.48){
            launchRocket();
            lastLaunch = 0;
        }

        // Update rockets
        for(let i=rockets.length-1;i>=0;i--){

            const rocket = rockets[i];

            rocket.y -= rocket.speed*delta;

            ctx.beginPath();
            ctx.arc(rocket.x,rocket.y,3,0,Math.PI*2);
            ctx.fillStyle = rocket.color;
            ctx.shadowBlur = 18;
            ctx.shadowColor = rocket.color;
            ctx.fill();

            // Rocket trail
            ctx.beginPath();
            ctx.moveTo(rocket.x,rocket.y+5);
            ctx.lineTo(rocket.x,rocket.y+30);
            ctx.strokeStyle = rocket.color;
            ctx.globalAlpha = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;

            if(rocket.y <= rocket.targetY){

                explode(rocket.x,rocket.y,rocket.color);
                rockets.splice(i,1);

            }

        }

        // Update explosion particles
        for(let i=particles.length-1;i>=0;i--){

            const p = particles[i];

            p.x += p.vx*delta;
            p.y += p.vy*delta;

            p.vy += 95*delta;
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.life -= p.decay*delta;

            if(p.life <= 0){
                particles.splice(i,1);
                continue;
            }

            ctx.globalAlpha = Math.max(0,p.life);
            ctx.beginPath();
            ctx.arc(
                p.x,
                p.y,
                p.radius,
                0,
                Math.PI*2
            );

            ctx.fillStyle = p.color;
            ctx.shadowBlur = 14;
            ctx.shadowColor = p.color;
            ctx.fill();

        }

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        window.__asterismFireworksFrame =
            requestAnimationFrame(animate);

    }

    // Start with several fireworks
    for(let i=0;i<4;i++){
        launchRocket();
    }

    window.__asterismFireworksFrame =
        requestAnimationFrame(animate);

}


// Stop fireworks when leaving birthday screen
function stopFireworks(){

    if(window.__asterismFireworksFrame){
        cancelAnimationFrame(window.__asterismFireworksFrame);
        window.__asterismFireworksFrame = null;
    }

    if(window.__asterismFireworksResize){
        window.removeEventListener(
            "resize",
            window.__asterismFireworksResize
        );
        window.__asterismFireworksResize = null;
    }

}


//======================================================
// Creator's Message
//======================================================

async function showCreatorMessage(){

    setState("creatorMessage");
    show(ending);

    ending.innerHTML=`
        <div class="creatorMessage" style="
            width:min(760px,88%);
            margin:auto;
            padding:55px 30px;
            text-align:center;
            color:#e8e8f0;
            animation:fadeIn 1.2s ease;
        ">

            <div style="
                color:#b7a0ff;
                letter-spacing:5px;
                font-size:12px;
                margin-bottom:28px;
            ">
                PROJECT ASTERISM / PERSONAL MESSAGE
            </div>

            <div style="
                font-size:30px;
                letter-spacing:3px;
                margin-bottom:35px;
            ">
                A MESSAGE FOR YOU
            </div>

            <div style="
                width:55px;
                height:1px;
                background:#b7a0ff;
                margin:0 auto 35px;
            "></div>

            <div style="
                font-size:16px;
                line-height:2.3;
                color:#d5d3df;
            ">
                其实，这个项目从来不只是为了做一个生日网页。<br>
                <br>
                我想把那些熟悉的游戏，音乐和故事，<br>
                拼成一段只属于你的旅程。<br>
                <br>
                制作过程中有过不少麻烦，<br>
                有些地方甚至不得不推倒重来，<br>
                这整个断断续续的过程持续了两个月。<br>
                但我还是希望，最后呈现在你面前的，<br>
                是一个值得你花时间体验的小小世界。<br>
                <br>
                感谢你在我初中生活中留下的美好。<br>
                <br>
                <span style="color:#c9b5ff;">
                    希望未来的你，依然能保持好奇，保留童心<br>
                    勇敢地探索那些尚未抵达的地方。
                </span>

            </div>

            <div style="
                margin-top:35px;
                color:#a9a5b8;
                font-size:14px;
                line-height:2;
                font-style:italic;
            ">
                Thank you for being part of this little universe.
                <br>
                And may your next journey be even brighter.
            </div>

            <button id="messageContinue" style="
                margin-top:45px;
                padding:13px 35px;
                border:1px solid #a98aff;
                background:transparent;
                color:#e8dcff;
                letter-spacing:2px;
                cursor:pointer;
                transition:0.3s;
            ">
                VIEW DEVELOPER CREDITS
            </button>

        </div>
    `;

    document.getElementById("messageContinue").onclick=()=>{
        ending.classList.remove("fadeIn");
        hide(ending);
        showCredits();
    };

}

//======================================================
// Developer Credits
//======================================================

function showCredits(){

    setState(STATES.CREDITS);
    stopFireworks();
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
                    zzc × CodeX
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
// ASTERISM DEBUG JUMP MENU
//======================================================

const skipButton=document.getElementById("skipButton");

const jumpMenu=document.createElement("div");
jumpMenu.id="asterismJumpMenu";
jumpMenu.innerHTML=`
    <div class="jumpPanel">
        <div class="jumpHeader">
            <span>ASTERISM / DEBUG MENU</span>
            <button id="closeJumpMenu">×</button>
        </div>
        <div class="jumpOptions">
            <button data-jump="boot">01 / Boot</button>
            <button data-jump="login">02 / Login</button>
            <button data-jump="mission">03 / Mission</button>
            <button data-jump="chapter1">04 / Chapter I - Genshin</button>
            <button data-jump="chapter2">05 / Chapter II - Star Rail</button>
            <button data-jump="chapter3">06 / Chapter III - Phigros</button>
            <button data-jump="chapter4">07 / Chapter IV - Honor of Kings</button>
            <button data-jump="victory">08 / Victory</button>
            <button data-jump="birthday">09 / Birthday Reveal</button>
            <button data-jump="credits">10 / Credits</button>
        </div>
    </div>
`;

document.body.appendChild(jumpMenu);

const jumpStyle=document.createElement("style");
jumpStyle.textContent=`
#asterismJumpMenu{
    position:fixed;
    inset:0;
    z-index:999999;
    display:none;
    align-items:center;
    justify-content:center;
    background:#000b;
    backdrop-filter:blur(8px);
}
#asterismJumpMenu.active{display:flex}
.jumpPanel{
    width:min(420px,90vw);
    max-height:85vh;
    overflow:auto;
    padding:22px;
    background:#101b2a;
    border:1px solid #b99b60;
    box-shadow:0 0 45px #000;
}
.jumpHeader{
    display:flex;
    justify-content:space-between;
    align-items:center;
    color:#e4c47e;
    letter-spacing:2px;
    font-size:12px;
    margin-bottom:18px;
}
.jumpHeader button{
    background:none;
    border:0;
    color:white;
    font-size:25px;
    cursor:pointer;
}
.jumpOptions{
    display:grid;
    gap:8px;
}
.jumpOptions button{
    padding:12px;
    text-align:left;
    background:#1d2c3e;
    border:1px solid #35465a;
    color:#eee;
    cursor:pointer;
    transition:.2s;
}
.jumpOptions button:hover{
    background:#b99b60;
    color:#111;
}
`;
document.head.appendChild(jumpStyle);

if(skipButton){
    skipButton.style.display="block";
    skipButton.textContent="☰ JUMP MENU";
    skipButton.style.pointerEvents="auto";
    skipButton.addEventListener("click",()=>{
        jumpMenu.classList.add("active");
    });
}

document.getElementById("closeJumpMenu").onclick=()=>{
    jumpMenu.classList.remove("active");
};

jumpMenu.addEventListener("click",e=>{
    if(e.target===jumpMenu)jumpMenu.classList.remove("active");
});

jumpMenu.querySelectorAll("[data-jump]").forEach(btn=>{
    btn.addEventListener("click",async()=>{
        const target=btn.dataset.jump;
        jumpMenu.classList.remove("active");

        // Stop the current visual state
        hide(boot);
        hide(story);
        hide(chapter);
        hide(ending);
        hide(credits);

        switch(target){
            case "boot":
                show(boot);
                setState(STATES.LAUNCHER);
                break;

            case "login":
                show(story);
                setState(STATES.LOGIN);
                break;

            case "mission":
                show(story);
                setState(STATES.MISSION);
                break;

            case "chapter1":
                startChapter1();
                break;

            case "chapter2":
                startChapter2();
                break;

            case "chapter3":
                startChapter3();
                break;

            case "chapter4":
                startChapter4();
                break;

            case "victory":
                await showVictory();
                break;

            case "birthday":
                showMissionComplete();
                break;

            case "credits":
                showCredits();
                break;
        }
    });
});
//======================================================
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
