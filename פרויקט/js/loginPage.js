window.addEventListener("DOMContentLoaded", () => {
    const registerBtn = document.getElementById("register-btn");
    const formContainer = document.getElementById("form-container");
    const sounds = { correct: createAudio('../audio/correctSound.mp3'), error: createAudio('../audio/errorSound.mp3') };

    initPage(registerBtn, formContainer, sounds);
});
const redirectToGamePage = () => (window.location.href = '../html/gamesPage.html');

const initPage = (registerBtn, formContainer, sounds) => {
    Object.assign(registerBtn.style, { transform: "scale(1)", opacity: "1", visibility: "visible" });

    registerBtn.addEventListener("click", () => {
        toggleVisibility(registerBtn, formContainer, sounds.correct);
    });

    setupFormActions(sounds);
};

const toggleVisibility = (hiddenEl, visibleEl, sound) => {
    // Hide the clicked element
    Object.assign(hiddenEl.style, { transform: "scale(0)", opacity: "0", visibility: "hidden" });
    hiddenEl.classList.add("hidden");

    // Show the target element
    visibleEl.classList.remove("hidden");
    Object.assign(visibleEl.style, { transform: "scale(1)", opacity: "1", visibility: "visible" });

    sound?.play().catch(() => {});
};

const createAudio = path => new Audio(path);
const setupFormActions = sounds => {
    document.getElementById("sign-up-btn").addEventListener("click", () => handleForm(sounds, "signup"));
    document.getElementById("log-in-btn").addEventListener("click", () => handleForm(sounds, "login"));
};

const handleForm = (sounds, type) => {
    const { email, password } = getFormData();
    if (!email || !password) return showError(sounds.error, "נא למלא את כל השדות.");
    type === "signup" ? signUp(email, password, sounds) : logIn(email, password, sounds);
};

const signUp = (email, password, sounds) => {
    if (localStorage.getItem(email)) return showError(sounds.error, "שם משתמש או סיסמא שגויים.");
    localStorage.setItem(email, password);
    sounds.correct.play().catch(() => { });
    redirectToGamePage();
};

const logIn = (email, password, sounds) => {
    const savedPassword = localStorage.getItem(email);
    if (savedPassword === password) {
        sounds.correct.play().catch(() => { });
        redirectToGamePage();
    } else showError(sounds.error, "שם משתמש או סיסמא שגויים.");
};

const getFormData = () => ({
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value
});

const showError = (sound, message) => {
    sound.play().catch(() => { });
    alert(message);
};

const showElement = element => {
    element.classList.remove("hidden");
    Object.assign(element.style, { transform: "scale(1)", opacity: "1", visibility: "visible" });
};

