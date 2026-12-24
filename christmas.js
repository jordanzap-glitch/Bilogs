// Falling snow animation
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function createSnowflake() {
    const snowflake = document.createElement("span");

    const symbols = ["❄", "❅", "❆", "•"];

    snowflake.className = "snowflake";
    snowflake.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    snowflake.setAttribute("aria-hidden", "true");
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = 8 + Math.random() * 18 + "px";

    const duration = 6 + Math.random() * 8;

    snowflake.style.animationDuration = duration + "s";

    document.body.appendChild(snowflake);

    snowflake.addEventListener("animationend", () => {
        snowflake.remove();
    }, { once: true });
}

if (!reducedMotion) {
    setInterval(createSnowflake, 250);

    for (let i = 0; i < 15; i++) {
        setTimeout(createSnowflake, i * 150);
    }
}

// Christmas confetti
function celebrate() {
    if (typeof confetti !== "function" || reducedMotion) return;

    confetti({
        particleCount: 180,
        spread: 110,
        origin: { y: 0.6 },
        colors: [
            "#d34c59",
            "#f4d69a",
            "#ffffff",
            "#4baf80",
            "#f9a8d4"
        ]
    });
}

