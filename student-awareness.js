// =======================================
// TYPING ANIMATION
// =======================================

document.addEventListener("DOMContentLoaded", () => {

    const typingElement =
    document.getElementById("typing-text");

    const text =
    "Cybersecurity awareness is the strongest defense against digital threats. Learn how to stay safe, smart, and secure online.";

    let index = 0;

    function typeWriter() {

        if (!typingElement) return;

        if (index < text.length) {

            typingElement.innerHTML += text.charAt(index);

            index++;

            setTimeout(typeWriter, 40);

        }

    }

    typeWriter();

});

// =======================================
// COUNTER ANIMATION
// =======================================

const counters =
document.querySelectorAll(".counter");

function runCounters() {

    counters.forEach(counter => {

        const target =
        Number(counter.dataset.target);

        const updateCounter = () => {

            const current =
            Number(counter.innerText);

            const increment =
            Math.max(1, target / 100);

            if (current < target) {

                counter.innerText =
                Math.ceil(current + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText =
                target;

            }

        };

        updateCounter();

    });

}

window.addEventListener("load", runCounters);

// =======================================
// SCROLL REVEAL ANIMATION
// =======================================

const reveals =
document.querySelectorAll(".reveal");

function revealElements() {

    reveals.forEach(item => {

        const windowHeight =
        window.innerHeight;

        const elementTop =
        item.getBoundingClientRect().top;

        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);

revealElements();

// =======================================
// QUIZ ANSWER SYSTEM
// =======================================

window.showAnswer = function(button, answerText) {

    const existingAnswer =
    button.parentElement.querySelector(".answer");

    if (existingAnswer) {
        existingAnswer.remove();
        return;
    }

    const answer =
    document.createElement("p");

    answer.className = "answer";

    answer.textContent = answerText;

    button.parentElement.appendChild(answer);

};

// =======================================
// CYBER GLOW EFFECT ON SCROLL
// =======================================

window.addEventListener("scroll", () => {

    const navbar =
    document.querySelector(".navbar");

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
        "0 0 20px rgba(159,92,255,0.5)";

        navbar.style.background =
        "rgba(5,5,31,0.9)";

    } else {

        navbar.style.boxShadow =
        "none";

        navbar.style.background =
        "transparent";

    }

});

// =======================================
// CARD HOVER ENHANCEMENT
// =======================================

const cards =
document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", () => {

        card.style.transform =
        "translateY(-10px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0) scale(1)";

    });

});

// =======================================
// FLOATING ICON EFFECT
// =======================================

const icons =
document.querySelectorAll(".icon");

icons.forEach((icon, index) => {

    icon.animate(

        [
            {
                transform: "translateY(0px)"
            },

            {
                transform: "translateY(-10px)"
            },

            {
                transform: "translateY(0px)"
            }

        ],

        {
            duration: 2000 + index * 200,
            iterations: Infinity
        }

    );

});

// =======================================
// SECTION FADE-IN DELAY
// =======================================

const sections =
document.querySelectorAll(".section");

sections.forEach((section, index) => {

    section.style.transitionDelay =
    `${index * 0.1}s`;

});

// =======================================
// PAGE LOADED EFFECT
// =======================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
        "opacity 1s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// =======================================
// CONSOLE MESSAGE
// =======================================

console.log(
    "%cStudent Cyber Awareness Page Loaded Successfully",
    "color:#9f5cff;font-size:16px;font-weight:bold;"
);