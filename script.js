
// HTML 요소 가져오기

const themeButton = document.getElementById("theme-toggle");
const languageButton = document.getElementById("language-toggle");
const copyButton = document.getElementById("copy-email");
const copyMessage = document.getElementById("copy-message");
const email = document.getElementById("email");
const backTop = document.getElementById("back-top");

const translations = document.querySelectorAll("[data-en]");


// 사용자 설정 불러오기

function loadSetting(key, defaultValue) {
    try {
        return localStorage.getItem(key) || defaultValue;
    } catch {
        return defaultValue;
    }
}


// 사용자 설정 저장하기

function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // 설정 저장이 불가능해도 기능은 실행
    }
}


// 초기 설정

let theme = loadSetting("theme", "light");
let language = loadSetting("language", "ko");

if (!["light", "dark"].includes(theme)) {
    theme = "light";
}

if (!["ko", "en"].includes(language)) {
    language = "ko";
}


// 한국어 원본 저장

translations.forEach(function(element) {
    element.dataset.ko = element.textContent.trim();
});


// 1. 다크모드 적용

function applyTheme() {

    document.body.dataset.theme = theme;

    const isDark = theme === "dark";

    themeButton.textContent = isDark ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeButton.setAttribute(
        "aria-label",
        language === "ko" ? "다크모드" : "Dark mode"
    );

    themeButton.title = isDark
        ? (language === "ko" ? "라이트모드로 변경" : "Switch to light mode")
        : (language === "ko" ? "다크모드로 변경" : "Switch to dark mode");
}


// 다크모드 버튼 클릭

themeButton.addEventListener("click", function() {

    theme = theme === "dark" ? "light" : "dark";

    applyTheme();

    saveSetting("theme", theme);
});


// 2. 한국어 / 영어 전환

function applyLanguage() {

    document.documentElement.lang = language;

    translations.forEach(function(element) {

        if (language === "en") {
            element.textContent = element.dataset.en;
        } else {
            element.textContent = element.dataset.ko;
        }

    });

    languageButton.textContent =
        language === "ko" ? "EN" : "KO";

    languageButton.setAttribute(
        "aria-label",
        language === "ko"
            ? "영어로 변경"
            : "Switch to Korean"
    );

    backTop.setAttribute(
        "aria-label",
        language === "ko"
            ? "맨 위로 이동"
            : "Back to top"
    );

    document.querySelector("nav").setAttribute(
        "aria-label",
        language === "ko" ? "주 메뉴" : "Main navigation"
    );

    document.title =
        language === "ko"
            ? "김보미 | About me"
            : "Bomi Kim | About me";

    copyMessage.textContent = "";

    applyTheme();
}


// 언어 변경 버튼 클릭

languageButton.addEventListener("click", function() {

    language = language === "ko" ? "en" : "ko";

    applyLanguage();

    saveSetting("language", language);
});


// 3. 이메일 복사

let messageTimer;

copyButton.addEventListener("click", async function() {

    clearTimeout(messageTimer);

    const emailAddress = email.textContent.trim();

    try {

        await navigator.clipboard.writeText(emailAddress);

        copyMessage.textContent =
            language === "ko"
                ? "이메일 주소를 복사했습니다."
                : "Email address copied.";

    } catch {

        copyMessage.textContent =
            language === "ko"
                ? "복사하지 못했습니다. 주소를 직접 복사해 주세요."
                : "Unable to copy. Please copy the address manually.";

    }

    messageTimer = setTimeout(function() {
        copyMessage.textContent = "";
    }, 4000);

});


// 페이지 초기 실행

applyLanguage();
