/* =========================
   TRAVELSCAPE CAROUSEL V5
========================= */

const slides =
document.querySelectorAll(".slide");

const dots =
document.querySelectorAll(".dot");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const currentSlideText =
document.getElementById("currentSlide");

const totalSlidesText =
document.getElementById("totalSlides");

const themeToggle =
document.getElementById("themeToggle");

const carousel =
document.querySelector(".carousel-container");

/* =========================
   VARIABLES
========================= */

let currentIndex = 0;

let autoPlay;

/* =========================
   TOTAL SLIDES
========================= */

totalSlidesText.textContent =
String(slides.length).padStart(2,"0");

/* =========================
   SHOW SLIDE
========================= */

function showSlide(index){

    if(index >= slides.length){

        currentIndex = 0;

    }else if(index < 0){

        currentIndex =
        slides.length - 1;

    }else{

        currentIndex = index;
    }

    slides.forEach(slide=>{

        slide.classList.remove(
            "active"
        );

    });

    dots.forEach(dot=>{

        dot.classList.remove(
            "active"
        );

    });

    slides[currentIndex]
    .classList.add("active");

    dots[currentIndex]
    .classList.add("active");

    currentSlideText.textContent =
    String(currentIndex + 1)
    .padStart(2,"0");
}

/* =========================
   NEXT SLIDE
========================= */

function nextSlide(){

    showSlide(currentIndex + 1);
}

/* =========================
   PREVIOUS SLIDE
========================= */

function prevSlide(){

    showSlide(currentIndex - 1);
}

/* =========================
   BUTTON EVENTS
========================= */

nextBtn.addEventListener(
"click",
()=>{

    nextSlide();

    restartAutoPlay();

});

prevBtn.addEventListener(
"click",
()=>{

    prevSlide();

    restartAutoPlay();

});

/* =========================
   DOT EVENTS
========================= */

dots.forEach((dot,index)=>{

    dot.addEventListener(
    "click",
    ()=>{

        showSlide(index);

        restartAutoPlay();

    });

});

/* =========================
   AUTOPLAY
========================= */

function startAutoPlay(){

    autoPlay =
    setInterval(()=>{

        nextSlide();

    },5000);
}

function stopAutoPlay(){

    clearInterval(autoPlay);
}

function restartAutoPlay(){

    stopAutoPlay();

    startAutoPlay();
}

/* =========================
   PAUSE ON HOVER
========================= */

carousel.addEventListener(
"mouseenter",
stopAutoPlay
);

carousel.addEventListener(
"mouseleave",
startAutoPlay
);

/* =========================
   KEYBOARD SUPPORT
========================= */

document.addEventListener(
"keydown",
(event)=>{

    if(event.key === "ArrowRight"){

        nextSlide();

        restartAutoPlay();
    }

    if(event.key === "ArrowLeft"){

        prevSlide();

        restartAutoPlay();
    }

});

/* =========================
   MOBILE SWIPE SUPPORT
========================= */

let startX = 0;
let endX = 0;

carousel.addEventListener(
"touchstart",
(e)=>{

    startX =
    e.touches[0].clientX;

}
);

carousel.addEventListener(
"touchend",
(e)=>{

    endX =
    e.changedTouches[0].clientX;

    if(startX - endX > 50){

        nextSlide();

        restartAutoPlay();

    }

    if(endX - startX > 50){

        prevSlide();

        restartAutoPlay();

    }

}
);

/* =========================
   THEME TOGGLE
========================= */

const savedTheme =
localStorage.getItem(
"travelTheme"
);

if(savedTheme === "dark"){

    document.body.classList.add(
    "dark"
    );

    themeToggle.innerHTML =
    '<i class="fa-solid fa-sun"></i>';
}

themeToggle.addEventListener(
"click",
()=>{

    document.body.classList.toggle(
    "dark"
    );

    const isDark =
    document.body.classList.contains(
    "dark"
    );

    if(isDark){

        localStorage.setItem(
        "travelTheme",
        "dark"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }else{

        localStorage.setItem(
        "travelTheme",
        "light"
        );

        themeToggle.innerHTML =
        '<i class="fa-solid fa-moon"></i>';
    }

});

/* =========================
   INITIALIZE
========================= */

showSlide(0);

startAutoPlay();