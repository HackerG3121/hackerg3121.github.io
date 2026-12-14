/* ===========================
   CURSOR GLOW
=========================== */
const cursor = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    cursor.style.top  = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
});

/* ===========================
   MATRIX RAIN EFFECT
=========================== */
const canvas = document.getElementById("matrix");
const ctx    = canvas.getContext("2d");

canvas.width  = window.innerWidth;
canvas.height = window.innerHeight;

const letters  = "01".split("");
const fontSize = 14;

let columns = canvas.width / fontSize;
let drops   = Array(Math.floor(columns)).fill(1);

function draw() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00ff00";
    ctx.font      = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.95) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(draw, 50);

/* ===========================
   RESIZE FIX
=========================== */
window.addEventListener("resize", () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
});

/* ===========================
   ACTIVE NAV LINK ON SCROLL
=========================== */
const sections = document.querySelectorAll("section");
/*const navLinks = document.querySelectorAll(".nav-links a");*/
const navItems = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop    = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });
    navItems.forEach((link) => {
    /* navLinks.forEach((link) => { */
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", false);
    });
});



/* ===========================
   CANTACT MAIL
=========================== */

const contactForm = document.querySelector(".contact-card form");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async (e) => {
	e.preventDefault();
	const button = contactForm.querySelector(".submit-btn");
	button.disabled = true;
	formStatus.textContent = "Sending...";

	try {
		const response = await fetch("https://api.web3forms.com/submit", {
			method: "POST",
			headers: { Accept: "application/json" },
			body: new FormData(contactForm)
		});
		const result = await response.json();

		if (result.success) {
			formStatus.textContent = "Message sent. Thank you!";
			contactForm.reset();
		} else {
			formStatus.textContent = "Message not sent. Please email me directly.";
		}
	} catch (error) {
		formStatus.textContent = "Network error. Please try again.";
	}

	button.disabled = false;
});