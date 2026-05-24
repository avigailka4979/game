window.addEventListener("DOMContentLoaded", () => {
    const init = () => {
        setupCorrectSound("gameRunning-link", "../audio/correctSound.mp3");
        setupErrorSound("gameInProgress1-link", "../audio/errorsound.mp3");
        setupErrorSound("gameInProgress2-link", "../audio/errorsound.mp3");
    };

    const setupCorrectSound = (linkId, soundPath) => {
        const link = document.getElementById(linkId);
        link.addEventListener("click", (e) => handleCorrectClick(e, link, soundPath));
    };

    const setupErrorSound = (linkId, soundPath) => {
        const link = document.getElementById(linkId);
        link.addEventListener("click", (e) => handleErrorClick(e, soundPath));
    };

    const handleCorrectClick = (e, link, soundPath) => {
        e.preventDefault();
    
        const playSoundAndRedirect = async () => {
            const audio = new Audio(soundPath);
            try {
                await audio.play();
                setTimeout(() => window.location.href = link.href, 500);
            } catch (error) {
                console.error("Error playing sound:", error);
            }
        };
    
        playSoundAndRedirect();
    };
    
    
    const handleErrorClick = (e, soundPath) => {
        e.preventDefault();
        new Audio(soundPath).play()
            .then(() => alert("משחק בבניה! נסה משחק אחר."))
            .catch(() => alert("משחק בבניה! נסה משחק אחר."));
    };

    init();
});
