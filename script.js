
const themeButton = document.getElementById("theme-toggle");
const languageButton = document.getElementById("language-toggle");
const copyButton = document.getElementById("copy-email");
const copyMessage = document.getElementById("copy-message");
const email = document.getElementById("email");
const backTop = document.getElementById("back-top");

const translations = document.querySelectorAll("[data-en]");


// 설정 불러오기

function loadSetting(key, fallback) {

  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }

}


// 설정 저장하기

function saveSetting(key, value) {

  try {
    localStorage.setItem(key, value);
  } catch {
    // 저장하지 못해도 기능은 계속 실행
  }

}


// 초기 설정

let theme = loadSetting("theme", "light") === "dark"
  ? "dark"
  : "light";

let language = loadSetting("language", "ko") === "en"
  ? "en"
  : "ko";


translations.forEach(el => {

  el.dataset.ko = el.textContent.trim();

});


// 다크모드

function applyTheme() {

  const dark = theme === "dark";

  document.body.dataset.theme = theme;

  themeButton.textContent = dark ? "☀" : "☾";

  themeButton.setAttribute(
    "aria-pressed",
    String(dark)
  );

  themeButton.setAttribute(
    "aria-label",
    language === "ko" ? "다크모드" : "Dark mode"
  );

  themeButton.title = language === "ko"
    ? (dark ? "라이트모드로 변경" : "다크모드로 변경")
    : (dark ? "Switch to light mode" : "Switch to dark mode");

}


themeButton.addEventListener("click", () => {

  theme = theme === "dark" ? "light" : "dark";

  applyTheme();

  saveSetting("theme", theme);

});


// 한국어와 영어 전환

function applyLanguage() {

  document.documentElement.lang = language;

  translations.forEach(el => {

    el.textContent = el.dataset[language];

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
    language === "ko"
      ? "주 메뉴"
      : "Main navigation"
  );

  document.title = language === "ko"
    ? "김보미 | 자기소개"
    : "Bomi Kim | About me";

  copyMessage.textContent = "";

  applyTheme();

}


languageButton.addEventListener("click", () => {

  language = language === "ko" ? "en" : "ko";

  applyLanguage();

  saveSetting("language", language);

});


// 이메일 복사

let messageTimer;

copyButton.addEventListener("click", async () => {

  clearTimeout(messageTimer);

  try {

    await navigator.clipboard.writeText(
      email.textContent.trim()
    );

    copyMessage.textContent = language === "ko"
      ? "이메일 주소를 복사했습니다."
      : "Email address copied.";

  } catch {

    copyMessage.textContent = language === "ko"
      ? "복사하지 못했습니다. 주소를 직접 복사해 주세요."
      : "Unable to copy. Please copy the address manually.";

  }

  messageTimer = setTimeout(() => {

    copyMessage.textContent = "";

  }, 4000);

});


// 페이지 초기 실행

applyLanguage();
