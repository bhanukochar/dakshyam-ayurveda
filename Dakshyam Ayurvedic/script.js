// ==========================
// DAKSHYAM AYURVEDA
// PREMIUM WEBSITE JS
// ==========================

// LOADER

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 1000);

});

// ==========================
// STICKY HEADER EFFECT
// ==========================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(255,255,255,0.97)";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,0.08)";
        header.style.transition = "0.4s";

    } else {

        header.style.background = "rgba(255,255,255,0.88)";
        header.style.boxShadow = "none";

    }

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// ==========================
// ACTIVE NAVIGATION
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href").includes(current)) {

            link.classList.add("active");

        }

    });

});

// ==========================
// COUNTER ANIMATION
// ==========================

const counters = document.querySelectorAll(".stat-card h2");

const runCounter = () => {

    counters.forEach(counter => {

        const text = counter.innerText;

        const target = parseInt(text.replace(/\D/g, ""));

        if (!target) return;

        let count = 0;

        const speed = target / 100;

        const updateCount = () => {

            count += speed;

            if (count < target) {

                counter.innerText = Math.floor(count) + "+";

                requestAnimationFrame(updateCount);

            } else {

                counter.innerText = text;

            }

        };

        updateCount();

    });

};

const statsSection = document.querySelector(".stats");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (
        statsSection &&
        window.scrollY >
        statsSection.offsetTop - 500 &&
        !counterStarted
    ) {

        runCounter();
        counterStarted = true;

    }

});

// ==========================
// SCROLL REVEAL
// ==========================

const revealElements = document.querySelectorAll(
    ".service-card, .testimonial, .about-content, .doctor-content, .stat-card"
);

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            el.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ==========================
// PARALLAX HERO
// ==========================

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.4 + "px";

});

// ==========================
// APPOINTMENT FORM
// ==========================

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            this.querySelector('input[type="text"]').value;

        const phone =
            this.querySelector('input[type="tel"]').value;

        alert(
            `Thank you ${name}! Your appointment request has been received. Our team will contact you shortly on ${phone}.`
        );

        this.reset();

    });

}

// ==========================
// FLOATING BUTTON ANIMATION
// ==========================

const whatsappBtn = document.querySelector(".whatsapp-btn");

if (whatsappBtn) {

    setInterval(() => {

        whatsappBtn.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.1)" },
            { transform: "scale(1)" }
        ], {
            duration: 1200
        });

    }, 3000);

}

// ==========================
// IMAGE HOVER EFFECT
// ==========================

const images = document.querySelectorAll(
    ".hero-image img, .doctor-photo img, .about-image img"
);

images.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.03)";
        img.style.transition = "0.5s ease";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});

// ==========================
// FADE IN PAGE
// ==========================

document.body.style.opacity = "0";

window.addEventListener("load", () => {

    document.body.style.transition = "opacity 1s ease";
    document.body.style.opacity = "1";

});

// ==========================
// CURRENT YEAR FOOTER
// ==========================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} Dakshyam Ayurveda. All Rights Reserved.`;

}