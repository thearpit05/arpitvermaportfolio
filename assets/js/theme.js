/*==============================
        THEME TOGGLE
==============================*/

"use strict";

const themeToggle = document.getElementById("theme-toggle");

const body = document.body;


/*==============================
    LOAD SAVED THEME
==============================*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {

    body.classList.add("light-theme");

    if (themeToggle) {

        themeToggle.innerHTML =
            '<i class="fas fa-sun"></i>';

    }

} else {

    body.classList.remove("light-theme");

    if (themeToggle) {

        themeToggle.innerHTML =
            '<i class="fas fa-moon"></i>';

    }

}


/*==============================
        TOGGLE THEME
==============================*/

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("light-theme");

        if (body.classList.contains("light-theme")) {

            localStorage.setItem("theme", "light");

            themeToggle.innerHTML =
                '<i class="fas fa-sun"></i>';

        } else {

            localStorage.setItem("theme", "dark");

            themeToggle.innerHTML =
                '<i class="fas fa-moon"></i>';

        }

    });

}


/*==============================
    SYSTEM THEME (FIRST VISIT)
==============================*/

if (!savedTheme) {

    const prefersLight = window.matchMedia(
        "(prefers-color-scheme: light)"
    ).matches;

    if (prefersLight) {

        body.classList.add("light-theme");

        localStorage.setItem("theme", "light");

        if (themeToggle) {

            themeToggle.innerHTML =
                '<i class="fas fa-sun"></i>';

        }

    }

}


/*==============================
    SYSTEM THEME CHANGE
==============================*/

window.matchMedia("(prefers-color-scheme: dark)")
.addEventListener("change", (e) => {

    if (localStorage.getItem("theme")) return;

    if (e.matches) {

        body.classList.remove("light-theme");

        if (themeToggle) {

            themeToggle.innerHTML =
                '<i class="fas fa-moon"></i>';

        }

    } else {

        body.classList.add("light-theme");

        if (themeToggle) {

            themeToggle.innerHTML =
                '<i class="fas fa-sun"></i>';

        }

    }

});


/*==============================
        CONSOLE
==============================*/

console.log(
    "%cTheme Loaded Successfully 🌙",
    "color:#00e5ff;font-size:14px;font-weight:bold;"
);