window.addEventListener("DOMContentLoaded", () => {
    const gamelinkButton = document.getElementById("gamelink");
    const correctSound = new Audio('../audio/correctSound.mp3');
    gamelinkButton.addEventListener("click", (e) => handleGameLinkClick(e, correctSound));
});

const handleGameLinkClick = (e, sound) => {
    e.preventDefault();
    sound.play().then(() => setTimeout(() => window.location.href = '../html/theGamePage.html', 500))
        .catch(() => window.location.href = '../html/theGamePage.html');
};
