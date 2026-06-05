


const slides = document.querySelectorAll(".offer__slide");
const prev = document.querySelector(".offer__slider-prev");
const next = document.querySelector(".offer__slider-next");
const current = document.querySelector("#current");
const total = document.querySelector("#total");

let slideIndex = 0;
if (slides.length < 10) {
    total.textContent = `0${slides.length}`;
} else {
    total.textContent = slides.length;
}
function showSlides(index) {
   
    if (index >= slides.length) {
        slideIndex = 0;
    }
    if (index < 0) {
        slideIndex = slides.length - 1;
    }
    slides.forEach(slide => slide.classList.remove("show"));
    slides[slideIndex].classList.add("show");

    if (slides.length < 10) {
        current.textContent = `0${slideIndex + 1}`;
    } else {
        current.textContent = slideIndex + 1;
    }
}
showSlides(slideIndex);
next.onclick = () => {
    slideIndex++;
    showSlides(slideIndex);
};
prev.onclick = () => {
    slideIndex--;
    showSlides(slideIndex);
};








let seconds = document.querySelector("#seconds")
let minutes = document.querySelector("#minutes")
let hours = document.querySelector("#hours")
let days = document.querySelector("#days")

let deadline = "2026-06-05 15:30"

function getTimer(endTime) {
    let t = Date.parse(endTime) - Date.parse(new Date()) // миллисекунды
    
    
    if (t <= 0) {
        return { t: 0, d: 0, h: 0, m: 0, s: 0 }
    }

    let d = Math.floor(t / 1000 / 60 / 60 / 24) // дни
    let h = Math.floor((t / 1000 / 60 / 60) % 24) // часы
    let m = Math.floor((t / 1000 / 60) % 60) // минуты
    let s = Math.floor((t / 1000) % 60) // секунды
    
    return { t, d, h, m, s }
}

function setTimer(endTime) {
    let interval = setInterval(() => {
        let time = getTimer(endTime)    
        UpdateTimer()
        
        if (time.t <= 0) {
            clearInterval(interval)
            launchCelebration() 
        }
    }, 1000)  
     
    function UpdateTimer() {
        let time = getTimer(endTime)
        seconds.textContent = String(time.s).padStart(2, "0")
        minutes.textContent = String(time.m).padStart(2, "0")
        hours.textContent = String(time.h).padStart(2, "0")
        days.textContent = String(time.d).padStart(2, "0")
    }
    
    UpdateTimer()
}


function launchCelebration() {
  
    let duration = 5 * 1000; 
    let animationEnd = Date.now() + duration;
    let defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    let interval = setInterval(function() {
      let timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      let particleCount = 50 * (timeLeft / duration);
      
    
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}

setTimer(deadline)