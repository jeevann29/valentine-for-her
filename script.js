const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const mainPage = document.getElementById("mainPage");
const yesPage = document.getElementById("yesPage");
const loveSong = document.getElementById("loveSong");
const confetti = document.getElementById("confetti");

/* NO button runs away */
noBtn.addEventListener("mouseenter", () => {
    const rect = mainPage.getBoundingClientRect();
    const x = Math.random() * (rect.width - noBtn.offsetWidth);
    const y = Math.random() * (rect.height - noBtn.offsetHeight);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

/* YES click */
yesBtn.addEventListener("click", () => {
    mainPage.classList.add("hidden");
    yesPage.classList.remove("hidden");
    loveSong.play();
    launchConfetti();
});

/* Confetti burst */
function launchConfetti() {
    for (let i = 0; i < 40; i++) {
        const span = document.createElement("span");
        span.innerText = "💖";
        span.style.left = Math.random() * 100 + "vw";
        span.style.animationDelay = Math.random() * 0.5 + "s";
        confetti.appendChild(span);

        setTimeout(() => span.remove(), 3000);
    }
}
