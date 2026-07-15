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
                FOOTER YEAR
    Automatically updates the copyright year.
============================================================ */

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = `© ${year} Muhammad Hussain Ali <br> All Rights Reserved.`;

}


/* ============================================================
            ACTIVE NAVIGATION LINK

Highlights the current page automatically.
============================================================ */

const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    const fileName = link.getAttribute("href");

    if (fileName === currentPage) {

        link.classList.add("active");

    }

});


/* ============================================================
            CONTACT FORM VALIDATION
============================================================ */

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        try {

            const nameInput = form.querySelector("input[type='text']");

            const emailInput = form.querySelector("input[type='email']");

            const subjectInput = form.querySelectorAll("input")[2];

            const messageInput = form.querySelector("textarea");

            if (!nameInput || !emailInput || !subjectInput || !messageInput) {

                throw new Error("Contact form is missing one or more expected fields.");

            }

            const name = nameInput.value.trim();

            const email = emailInput.value.trim();

            const subject = subjectInput.value.trim();

            const message = messageInput.value.trim();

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

        } catch (error) {

            console.error("Contact form could not be submitted:", error);

            alert("Sorry, something went wrong. Please try again later.");

        }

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

    profileImage.addEventListener("error", function () {

        // Prevent the handler from firing again for the fallback.

        profileImage.onerror = null;

        console.error("Profile image failed to load:", profileImage.src);

        // Degrade gracefully instead of showing a broken-image icon.

        profileImage.classList.add("image-error");

        profileImage.alt = "Profile image unavailable";

    });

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