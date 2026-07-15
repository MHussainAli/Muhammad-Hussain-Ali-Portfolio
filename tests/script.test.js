/**
 * Unit tests for script.js
 *
 * script.js was previously the least-covered module (0% coverage, no tests).
 * These tests exercise each of its DOM helper functions using jsdom.
 */

const {
    updateFooterYear,
    setActiveNavLink,
    validateContactForm,
    setupContactForm,
    setupDownloadButton,
    setupProfileImage,
    logWelcomeMessage,
    initPortfolio,
} = require("../script.js");

function makeDoc(html) {
    document.body.innerHTML = html;
    return document;
}

describe("updateFooterYear", () => {
    test("updates the footer text with the current year", () => {
        const doc = makeDoc("<footer><p>old</p></footer>");
        const currentYear = new Date().getFullYear();

        const footer = updateFooterYear(doc);

        expect(footer).not.toBeNull();
        expect(footer.innerHTML).toContain(String(currentYear));
        expect(footer.innerHTML).toContain("Muhammad Hussain Ali");
        expect(footer.innerHTML).toContain("All Rights Reserved.");
    });

    test("returns null and does nothing when there is no footer", () => {
        const doc = makeDoc("<div>no footer here</div>");

        expect(updateFooterYear(doc)).toBeNull();
    });
});

describe("setActiveNavLink", () => {
    function navDoc() {
        return makeDoc(`
            <nav><ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul></nav>
        `);
    }

    test("adds 'active' class to the link matching the current page", () => {
        const doc = navDoc();
        const win = { location: { pathname: "/some/path/about.html" } };

        const currentPage = setActiveNavLink(doc, win);

        expect(currentPage).toBe("about.html");
        expect(doc.querySelector('a[href="about.html"]').classList.contains("active")).toBe(true);
        expect(doc.querySelector('a[href="index.html"]').classList.contains("active")).toBe(false);
        expect(doc.querySelector('a[href="contact.html"]').classList.contains("active")).toBe(false);
    });

    test("marks no link active when no href matches the current page", () => {
        const doc = navDoc();
        const win = { location: { pathname: "/unknown.html" } };

        setActiveNavLink(doc, win);

        expect(doc.querySelectorAll("a.active").length).toBe(0);
    });
});

describe("validateContactForm", () => {
    function formEl({ name = "n", email = "e", subject = "s", message = "m" } = {}) {
        const doc = makeDoc(`
            <form>
                <input type="text" value="${name}">
                <input type="email" value="${email}">
                <input type="text" value="${subject}">
                <textarea>${message}</textarea>
            </form>
        `);
        return doc.querySelector("form");
    }

    test("returns valid=true with success message when all fields are filled", () => {
        const result = validateContactForm(formEl());

        expect(result.valid).toBe(true);
        expect(result.message).toBe("Thank you! Your message has been submitted successfully.");
    });

    test.each([
        ["name", { name: "  " }, "Please enter your name."],
        ["email", { email: "" }, "Please enter your email."],
        ["subject", { subject: "" }, "Please enter the subject."],
        ["message", { message: "" }, "Please write your message."],
    ])("returns an error when %s is empty", (_field, overrides, expected) => {
        const result = validateContactForm(formEl(overrides));

        expect(result.valid).toBe(false);
        expect(result.message).toBe(expected);
    });
});

describe("setupContactForm", () => {
    function buildForm() {
        return makeDoc(`
            <form>
                <input type="text" value="John">
                <input type="email" value="john@example.com">
                <input type="text" value="Hello">
                <textarea>A message</textarea>
            </form>
        `);
    }

    test("returns null when there is no form", () => {
        const doc = makeDoc("<div></div>");
        expect(setupContactForm(doc, { alert: jest.fn() })).toBeNull();
    });

    test("alerts success and resets the form on a valid submit", () => {
        const doc = buildForm();
        const form = doc.querySelector("form");
        form.reset = jest.fn();
        const win = { alert: jest.fn() };

        setupContactForm(doc, win);
        const event = new doc.defaultView.Event("submit", { cancelable: true });
        form.dispatchEvent(event);

        expect(win.alert).toHaveBeenCalledWith("Thank you! Your message has been submitted successfully.");
        expect(form.reset).toHaveBeenCalledTimes(1);
        expect(event.defaultPrevented).toBe(true);
    });

    test("alerts an error and does not reset on an invalid submit", () => {
        const doc = buildForm();
        const form = doc.querySelector("form");
        form.querySelector("input[type='text']").value = "";
        form.reset = jest.fn();
        const win = { alert: jest.fn() };

        setupContactForm(doc, win);
        form.dispatchEvent(new doc.defaultView.Event("submit", { cancelable: true }));

        expect(win.alert).toHaveBeenCalledWith("Please enter your name.");
        expect(form.reset).not.toHaveBeenCalled();
    });
});

describe("setupDownloadButton", () => {
    test("logs a message when the download button is clicked", () => {
        const doc = makeDoc('<a class="btn">Download</a>');
        const spy = jest.spyOn(console, "log").mockImplementation(() => {});

        const button = setupDownloadButton(doc);
        button.dispatchEvent(new doc.defaultView.Event("click"));

        expect(spy).toHaveBeenCalledWith("CV Download Started");
        spy.mockRestore();
    });

    test("returns null when there is no download button", () => {
        const doc = makeDoc("<div></div>");
        expect(setupDownloadButton(doc)).toBeNull();
    });
});

describe("setupProfileImage", () => {
    test("logs a message via the onerror handler", () => {
        const doc = makeDoc('<div class="home-image"><img src="x"></div>');
        const spy = jest.spyOn(console, "log").mockImplementation(() => {});

        const img = setupProfileImage(doc);
        expect(typeof img.onerror).toBe("function");
        img.onerror();

        expect(spy).toHaveBeenCalledWith("Profile image not found!");
        spy.mockRestore();
    });

    test("returns null when there is no profile image", () => {
        const doc = makeDoc("<div></div>");
        expect(setupProfileImage(doc)).toBeNull();
    });
});

describe("logWelcomeMessage", () => {
    test("logs the welcome banner lines", () => {
        const spy = jest.spyOn(console, "log").mockImplementation(() => {});

        logWelcomeMessage();

        expect(spy).toHaveBeenCalledWith("Welcome to Muhammad Hussain Ali Portfolio");
        expect(spy).toHaveBeenCalledWith("Frontend Developer");
        spy.mockRestore();
    });
});

describe("initPortfolio", () => {
    test("wires up all page sections without throwing", () => {
        makeDoc(`
            <footer><p>x</p></footer>
            <nav><ul><li><a href="index.html">Home</a></li></ul></nav>
            <form>
                <input type="text"><input type="email"><input type="text">
                <textarea></textarea>
            </form>
            <a class="btn">Download</a>
            <div class="home-image"><img src="x"></div>
        `);
        const spy = jest.spyOn(console, "log").mockImplementation(() => {});

        expect(() => initPortfolio()).not.toThrow();
        expect(document.querySelector("footer p").innerHTML).toContain("Muhammad Hussain Ali");

        spy.mockRestore();
    });
});
