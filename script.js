/* ============================================================
                MUHAMMAD HUSSAIN ALI PORTFOLIO
                File : script.js
============================================================ */


/* ============================================================
                FOOTER YEAR
    Automatically updates the copyright year.
============================================================ */

function updateFooterYear(doc = document) {

    const footer = doc.querySelector("footer p");

    if (footer) {

        const year = new Date().getFullYear();

        footer.innerHTML = `© ${year} Muhammad Hussain Ali <br> All Rights Reserved.`;

    }

    return footer;

}


/* ============================================================
            ACTIVE NAVIGATION LINK

Highlights the current page automatically.
============================================================ */

function setActiveNavLink(doc = document, win = window) {

    const currentPage = win.location.pathname.split("/").pop();

    const navLinks = doc.querySelectorAll("nav ul li a");

    navLinks.forEach(link => {

        const fileName = link.getAttribute("href");

        if (fileName === currentPage) {

            link.classList.add("active");

        }

    });

    return currentPage;

}


/* ============================================================
            CONTACT FORM VALIDATION
============================================================ */

function validateContactForm(form) {

    const name = form.querySelector("input[type='text']").value.trim();

    const email = form.querySelector("input[type='email']").value.trim();

    const subject = form.querySelectorAll("input")[2].value.trim();

    const message = form.querySelector("textarea").value.trim();

    if (name === "") {

        return { valid: false, message: "Please enter your name." };

    }

    if (email === "") {

        return { valid: false, message: "Please enter your email." };

    }

    if (subject === "") {

        return { valid: false, message: "Please enter the subject." };

    }

    if (message === "") {

        return { valid: false, message: "Please write your message." };

    }

    return { valid: true, message: "Thank you! Your message has been submitted successfully." };

}

function setupContactForm(doc = document, win = window) {

    const form = doc.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const result = validateContactForm(form);

            win.alert(result.message);

            if (result.valid) {

                form.reset();

            }

        });

    }

    return form;

}


/* ============================================================
            DOWNLOAD CV CHECK
============================================================ */

function setupDownloadButton(doc = document) {

    const downloadButton = doc.querySelector(".btn");

    if (downloadButton) {

        downloadButton.addEventListener("click", function () {

            console.log("CV Download Started");

        });

    }

    return downloadButton;

}


/* ============================================================
            PROFILE IMAGE CHECK
============================================================ */

function setupProfileImage(doc = document) {

    const profileImage = doc.querySelector(".home-image img");

    if (profileImage) {

        profileImage.onerror = function () {

            console.log("Profile image not found!");

        };

    }

    return profileImage;

}


/* ============================================================
            WELCOME MESSAGE
============================================================ */

function logWelcomeMessage() {

    console.log("======================================");

    console.log("Welcome to Muhammad Hussain Ali Portfolio");

    console.log("Computer Science Student");

    console.log("Frontend Developer");

    console.log("AI & Computer Vision Enthusiast");

    console.log("======================================");

}


/* ============================================================
                INITIALIZE
============================================================ */

function initPortfolio() {

    updateFooterYear();

    setActiveNavLink();

    setupContactForm();

    setupDownloadButton();

    setupProfileImage();

    logWelcomeMessage();

}


// Run in the browser (skip during automated tests).
if (typeof document !== "undefined" && !(typeof process !== "undefined" && process.env && process.env.JEST_WORKER_ID)) {

    document.addEventListener("DOMContentLoaded", function () {

        console.log("Portfolio Loaded Successfully!");

    });

    initPortfolio();

}


// Export for unit testing (Node / Jest environments).
if (typeof module !== "undefined" && module.exports) {

    module.exports = {

        updateFooterYear,

        setActiveNavLink,

        validateContactForm,

        setupContactForm,

        setupDownloadButton,

        setupProfileImage,

        logWelcomeMessage,

        initPortfolio,

    };

}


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
