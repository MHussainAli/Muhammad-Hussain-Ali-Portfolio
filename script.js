/* ============================================================
                MUHAMMAD HUSSAIN ALI PORTFOLIO
                File : script.js
============================================================ */


/* ============================================================
                WEBSITE LOADED
============================================================ */

document.addEventListener("DOMContentLoaded", function () {

    console.log("Portfolio Loaded Successfully!");

});


/* ============================================================
    NOTE: The site header (navigation + active link) and footer
    (copyright year) are rendered by components.js as shared
    layout components. See components.js for those.
============================================================ */


/* ============================================================
            CONTACT FORM VALIDATION
============================================================ */

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = form.querySelector("input[type='text']").value.trim();

        const email = form.querySelector("input[type='email']").value.trim();

        const subject = form.querySelectorAll("input")[2].value.trim();

        const message = form.querySelector("textarea").value.trim();

        if (name === "") {

            alert("Please enter your name.");

            return;

        }

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        if (subject === "") {

            alert("Please enter the subject.");

            return;

        }

        if (message === "") {

            alert("Please write your message.");

            return;

        }

        alert("Thank you! Your message has been submitted successfully.");

        form.reset();

    });

}


/* ============================================================
            DOWNLOAD CV CHECK
============================================================ */

const downloadButton = document.querySelector(".btn");

if (downloadButton) {

    downloadButton.addEventListener("click", function () {

        console.log("CV Download Started");

    });

}


/* ============================================================
            PROFILE IMAGE CHECK
============================================================ */

const profileImage = document.querySelector(".home-image img");

if (profileImage) {

    profileImage.onerror = function () {

        console.log("Profile image not found!");

    };

}


/* ============================================================
            WELCOME MESSAGE
============================================================ */

console.log("======================================");

console.log("Welcome to Muhammad Hussain Ali Portfolio");

console.log("Computer Science Student");

console.log("Frontend Developer");

console.log("AI & Computer Vision Enthusiast");

console.log("======================================");


/* ============================================================
            FUTURE FEATURES

Later you can add:

Dark Mode

Typing Text

Project Filter

EmailJS Contact Form

Scroll To Top Button

GitHub API

Theme Switcher

============================================================ */