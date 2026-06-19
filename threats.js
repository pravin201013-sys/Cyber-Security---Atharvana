document.addEventListener("DOMContentLoaded", () => {

    // Counter Animation
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        const updateCounter = () => {

            const target = Number(counter.dataset.target);
            const current = Number(counter.innerText);

            const increment = Math.max(1, target / 100);

            if (current < target) {

                counter.innerText = Math.ceil(current + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;
            }
        };

        updateCounter();
    });

    // Scroll Reveal Animation
    const reveals = document.querySelectorAll(".reveal");

    function revealElements() {

        reveals.forEach(item => {

            const top = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (top < windowHeight - 100) {
                item.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealElements);

    revealElements();

});