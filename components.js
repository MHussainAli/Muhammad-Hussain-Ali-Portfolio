/* ============================================================
                MUHAMMAD HUSSAIN ALI PORTFOLIO
                File : components.js

    Shared layout components (header, navigation and footer).

    These blocks used to be copy-pasted into every HTML page.
    They now live here as a single source of truth and are
    injected into the [data-shared-header] and [data-shared-footer]
    mount points present on each page.
============================================================ */


/* ------------------------------------------------------------
    Navigation links (single source of truth).
    Add, remove or reorder pages here and every page updates.
------------------------------------------------------------ */

const NAV_LINKS = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About" },
    { href: "education.html", label: "Education" },
    { href: "skills.html", label: "Skills" },
    { href: "experience.html", label: "Experience" },
    { href: "projects.html", label: "Projects" },
    { href: "contact.html", label: "Contact" },
];

const SITE_OWNER = "Muhammad Hussain Ali";


/* ------------------------------------------------------------
    Helpers
------------------------------------------------------------ */

function getCurrentPage() {
    const page = window.location.pathname.split("/").pop();
    return page === "" ? "index.html" : page;
}

function buildHeader() {
    const currentPage = getCurrentPage();

    const items = NAV_LINKS.map(({ href, label }) => {
        const isActive = href === currentPage;
        const activeClass = isActive ? ' class="active"' : "";
        return `<li><a href="${href}"${activeClass}>${label}</a></li>`;
    }).join("");

    return `
        <a href="index.html" class="logo">Portfolio.</a>
        <nav>
            <ul>${items}</ul>
        </nav>
    `;
}

function buildFooter() {
    const year = new Date().getFullYear();
    return `<p>&copy; ${year} ${SITE_OWNER} <br> All Rights Reserved.</p>`;
}


/* ------------------------------------------------------------
    Mount shared components into their placeholders.
------------------------------------------------------------ */

function renderSharedComponents() {
    const header = document.querySelector("[data-shared-header]");
    if (header) {
        header.innerHTML = buildHeader();
    }

    const footer = document.querySelector("[data-shared-footer]");
    if (footer) {
        footer.innerHTML = buildFooter();
    }
}

renderSharedComponents();
