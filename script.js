const text = "WELCOME TO THE NIGHT";

let index = 0;

function typeText() {

    document.getElementById("typing-text").textContent += text.charAt(index);

    index++;

    if (index < text.length) {
        setTimeout(typeText, 100);

    }
}

typeText();

const hiddenElements = document.querySelectorAll(".hidden");

window.addEventListener("scroll" , () => {
    hiddenElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            element.classList.add("show");
        }
    });
});


const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";

    glow.style.top = e.clientY + "px";
});

const navbar = document.querySelector(".nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");    
    }
});

const rain = document.querySelector(".rain");

for (let i = 0; i < 120; i++) {

    const drop = document.createElement("div");

    drop.classList.add("drop");

    drop.style.left = Math.random() * 100 + "vw";

    drop.style.animationDuration =
     Math.random() * 1 + 0.5 + "s";

     drop.style.opacity = Math.random();

     rain.appendChild(drop);
}

const particles = document.querySelector(".particles");

for (let i = 0; i < 50; i++) {  

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDuration =
        Math.random() * 10 + 5 + "s";

    particle.style.opacity = Math.random();

    particle.style.width =
        Math.random() * 5 + 2 + "px";

    particle.style.height =
        particle.style.width;

    particles.appendChild(particle);
}

const hero = document.querySelector(".hero");

document.addEventListener("mousemove", (e) => {

    let x= (e.clientX / window.innerWidth) * 20;

    let y = (e.clientY / window.innerHeight) * 20;

    hero.style.backgroundPosition =
    `${50 - x / 2}%  ${50 - y / 2}%`;
});

const loader = document.querySelector(".loader");

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hidden-loader");
    }, 2500);
});

const musicBtn = document.getElementById("music-btn");

const music = document.getElementById("bg-music");

let playing = false;

musicBtn.addEventListener("click", () => {
    if (!playing) {

        music.play();   

        musicBtn.textContent = "PAUSE";

        playing = true;
    } else {

        music.pause();  
        musicBtn.textContent = "MUSIC";

        playing = false;
    }
});


