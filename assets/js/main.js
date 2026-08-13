"use strict";

/*==============================
        PRELOADER
==============================*/

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");
    if (preloader) {

        preloader.classList.add("hide");

        setTimeout(() => {

            preloader.style.display = "none";

        }, 600);

    }

});


/*==============================
        STICKY NAVBAR
==============================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 60) {

        navbar.classList.add("sticky");

    } else {

        navbar.classList.remove("sticky");

    }

});


/*==============================
        SCROLL PROGRESS
==============================*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    if (!progressBar) return;

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.pageYOffset / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


/*==============================
        BACK TO TOP
==============================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (!backToTop) return;

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/*==============================
        MOBILE MENU
==============================*/

const navToggle = document.querySelector(".navbar-toggler");

const navMenu = document.querySelector(".navbar-menu");

if (navToggle && navMenu) {

    navToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

    });

}


/*==============================
    CLOSE MENU AFTER CLICK
==============================*/

document.querySelectorAll(".navbar-menu a").forEach(link => {

    link.addEventListener("click", () => {

        if (navMenu) {

            navMenu.classList.remove("active");

        }

    });

});


/*==============================
        ACTIVE NAV LINKS
==============================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".navbar-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (

            link.getAttribute("href") === "#" + current

        ) {

            link.classList.add("active");

        }

    });

});


/*==============================
        SMOOTH SCROLL
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(

            this.getAttribute("href")

        );

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/*==============================
        TYPED JS
==============================*/

if (typeof Typed !== "undefined" && document.querySelector("#typing")) {

    new Typed("#typing", {

        strings: [
            "Full Stack Developer",
            "UI/UX Designer",
            "Python Developer",
            "AI Enthusiast"
        ],

        typeSpeed: 70,
        backSpeed: 45,
        backDelay: 1500,
        loop: true

    });

}


/*==============================
        AOS
==============================*/

if (typeof AOS !== "undefined") {

    AOS.init({

        duration: 900,

        easing: "ease-in-out",

        once: true,

        mirror: false

    });

}


/*==============================
        COUNTER
==============================*/

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

const counter = entry.target;

const target = +counter.dataset.target;

let count = 0;

const speed = target / 120;

const update = () => {

count += speed;

if (count < target) {

counter.innerText = Math.ceil(count);

requestAnimationFrame(update);

} else {

counter.innerText = target;

}

};

update();

counterObserver.unobserve(counter);

}

});

},

{

threshold:0.6

}

);

counters.forEach(counter=>{

counterObserver.observe(counter);

});


/*==============================
        YEAR
==============================*/

const year=document.getElementById("year");

if(year){

year.textContent=new Date().getFullYear();

}


/*==============================
    CONSOLE MESSAGE
==============================*/

console.log(

"%cPortfolio Developed Successfully 🚀",

"color:#00e5ff;font-size:18px;font-weight:bold;"

);

document.querySelectorAll(".track").forEach(track => {

    const original = track.innerHTML;

    while(track.scrollWidth < window.innerWidth * 3){
        track.innerHTML += original;
    }

});
