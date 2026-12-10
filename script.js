
// =====================================
// 1. HTML 요소 가져오기
// =====================================

const themeButton = document.getElementById("theme-toggle");

const languageButton = document.getElementById("language-toggle");

const colorSelect = document.getElementById("color-select");

const copyButton = document.getElementById("copy-email");

const copyMessage = document.getElementById("copy-message");

const email = document.getElementById("email");

const backTop = document.getElementById("back-top");

const translations = document.querySelectorAll("[data-en]");


// =====================================
// 2. 사용자 설정 저장 및 불러오기
// =====================================

function loadSetting(key, defaultValue) {
    try {
        return localStorage.getItem(key) || defaultValue;
    } catch {
        return defaultValue;
    }
}

function saveSetting(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // 저장할 수 없어도 나머지 기능은 작동
    }
}


// =====================================
// 3. 초기 설정
// =====================================

let theme = loadSetting("theme", "light");

let color = loadSetting("color", "purple");

let language = loadSetting("language", "ko");

if (!["light", "dark"].includes(theme)) {
    theme = "light";
}

if (!["purple", "blue", "green", "pink"].includes(color)) {
    color = "purple";
}

if (!["ko", "en"].includes(language)) {
    language = "ko";
}


// 한국어 원본 문장 저장

translations.forEach(function(element) {
    element.dataset.ko = element.textContent.trim();
});


// =====================================
// 4. 다크모드
// =====================================

function applyTheme() {

    document.body.dataset.theme = theme;

    const isDark = theme === "dark";

    themeButton.textContent = isDark ? "☀️" : "🌙";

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

themeButton.addEventListener("click", function() {

    theme = theme === "dark" ? "light" : "dark";

    applyTheme();

    saveSetting("theme", theme);
});


// =====================================
// 5. 테마 색상 변경
// =====================================

function applyColor() {

    document.body.dataset.color = color;

    colorSelect.value = color;
}

colorSelect.addEventListener("change", function() {

    color = colorSelect.value;

    applyColor();

    saveSetting("color", color);
});


// =====================================
// 6. 한국어 / 영어 변경
// =====================================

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
            ? "김보미 — 인생은 재미있게, 일은 확실하게"
            : "Bomi Kim — Enjoy life, get things done.";

    copyMessage.textContent = "";

    applyTheme();
}

languageButton.addEventListener("click", function() {

    language = language === "ko" ? "en" : "ko";

    applyLanguage();

    saveSetting("language", language);
});


// =====================================
// 7. 이메일 복사
// =====================================

let messageTimer;

copyButton.addEventListener("click", async function() {

    const emailAddress = email.textContent.trim();

    clearTimeout(messageTimer);

    try {

        await navigator.clipboard.writeText(emailAddress);

        copyMessage.textContent =
            language === "ko"
                ? "이메일 주소가 복사되었습니다!"
                : "Email address copied!";

    } catch {

        copyMessage.textContent =
            language === "ko"
                ? "복사하지 못했습니다. 이메일 주소를 직접 복사해 주세요."
                : "Unable to copy. Please copy the address manually.";

    }

    messageTimer = setTimeout(function() {
        copyMessage.textContent = "";
    }, 4000);

});


// =====================================
// 8. 페이지가 열리면 저장된 설정 적용
// =====================================

applyColor();

applyLanguage();
