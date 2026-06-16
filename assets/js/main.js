/* 幻想回歸 OFFICIAL SITE */
"use strict";

/* ============ 角色資料（無雷・表面身分） ============ */
const EXPRESSIONS = [
  { key: "neutral",   zh: "平常" },
  { key: "smile",     zh: "微笑" },
  { key: "surprised", zh: "驚訝" },
  { key: "sad",       zh: "悲傷" },
  { key: "fear",      zh: "不安" },
  { key: "angry",     zh: "生氣" },
];

const CHARACTERS = [
  {
    id: "iki",
    name: "伊木早岐",
    kana: "いぎ・はやき／IKI HAYAKI",
    tagline: "不相信怪談的少女",
    watermark: "伊",
    accent: "#c0744b",
    intro: "銀歌高中的學生。徹底的現實主義者——超能力、都市傳說、神明，一概不信。然而最近，她的身邊卻接連發生科學無法解釋的事。",
    voices: [
      { file: "01", jp: "あんなの、嘘に決まってる。", zh: "那種東西，一定是騙人的。" },
      { file: "02", jp: "伊木早岐。", zh: "（自我介紹）" },
      { file: "04", jp: "超能力？ふざけないで！そんなの信じるわけないでしょ！", zh: "什麼超能力……鬼才相信！" },
    ],
  },
  {
    id: "mikoto",
    name: "神坂命",
    kana: "かみさか・みこと／KAMISAKA MIKOTO",
    tagline: "帶著刀的女性",
    watermark: "命",
    accent: "#46628a",
    intro: "沉默寡言，對陌生人戒心極強；她似乎正在尋找某個人，也在等待「■■■■■■■■■■」開啟。",
    voices: [
      { file: "01", jp: "......みこと。", zh: "" },
      { file: "04", jp: "村正……抜刀！", zh: "" },
    ],
  },
  {
    id: "kirigiri",
    name: "老師",
    kana: "SENSEI",
    tagline: "值班室的老師",
    watermark: "師",
    accent: "#5d5470",
    intro: "銀歌高中的老師。親切、可靠，對學生照顧有加——「有不懂的地方就隨時來問，老師就是為此存在的啊。」今天值班的，也是他。",
    voices: [
      { file: "01", jp: "わからないところがあったら、いつでも聞きに来い。先生はそのためにいるんだからな。", zh: "有不懂的地方就隨時來問。老師就是為此存在的啊。" },
    ],
  },
  {
    id: "azune",
    name: "少女",
    kana: "SHOUJO",
    tagline: "公園長椅的少女",
    watermark: "音",
    accent: "#5a8a96",
    intro: "淡藍色洋裝的少女。",
    voices: [
      { file: "01", jp: "少年、私たち、会ったことがあるかしら？", zh: "少年，我們……見過面嗎？" },
    ],
  },
];

/* ============ 角色檢視器 ============ */
const chTabs = document.getElementById("chTabs");
const chArt = document.getElementById("chArt");
const chStage = document.getElementById("chStage");
const exprRow = document.getElementById("exprRow");
const voiceList = document.getElementById("voiceList");

let currentCh = CHARACTERS[0];
let currentExpr = "neutral";

const artPath = (ch, expr) => `assets/img/ch/${ch.id}/${expr}.webp`;

function preloadCharacter(ch) {
  EXPRESSIONS.forEach(e => { new Image().src = artPath(ch, e.key); });
}

function renderTabs() {
  CHARACTERS.forEach((ch, i) => {
    const b = document.createElement("button");
    b.className = "ch-tab" + (i === 0 ? " is-active" : "");
    b.style.setProperty("--ch-accent", ch.accent);
    b.textContent = ch.name;
    b.addEventListener("click", () => selectCharacter(ch, b));
    chTabs.appendChild(b);
  });
}

function renderExpressions() {
  exprRow.innerHTML = "";
  EXPRESSIONS.forEach(e => {
    const b = document.createElement("button");
    b.className = "expr-btn" + (e.key === currentExpr ? " is-active" : "");
    b.title = e.zh;
    b.setAttribute("aria-label", `表情：${e.zh}`);
    const img = document.createElement("img");
    img.src = artPath(currentCh, e.key);
    img.alt = e.zh;
    img.loading = "lazy";
    b.appendChild(img);
    b.addEventListener("click", () => {
      currentExpr = e.key;
      swapArt(artPath(currentCh, e.key));
      exprRow.querySelectorAll(".expr-btn").forEach(x => x.classList.remove("is-active"));
      b.classList.add("is-active");
    });
    exprRow.appendChild(b);
  });
}

function renderVoices() {
  voiceList.innerHTML = "";
  currentCh.voices.forEach(v => {
    const li = document.createElement("li");
    const b = document.createElement("button");
    b.className = "voice-btn";
    b.innerHTML =
      `<span class="voice-icon"><span class="tri"></span><span class="voice-eq"><i></i><i></i><i></i></span></span>` +
      `<span class="voice-text"><span class="voice-jp">「${v.jp}」</span><span class="voice-zh">${v.zh}</span></span>`;
    b.addEventListener("click", () => playVoice(`assets/voice/${currentCh.id}/${v.file}.m4a`, b));
    li.appendChild(b);
    voiceList.appendChild(li);
  });
}

function swapArt(src) {
  chArt.classList.add("is-fading");
  const img = new Image();
  img.onload = () => {
    setTimeout(() => {
      chArt.src = src;
      chArt.classList.remove("is-fading");
    }, 160);
  };
  img.src = src;
}

function selectCharacter(ch, tabBtn) {
  if (ch === currentCh) return;
  currentCh = ch;
  currentExpr = "neutral";
  stopVoice();
  preloadCharacter(ch);

  chTabs.querySelectorAll(".ch-tab").forEach(x => x.classList.remove("is-active"));
  tabBtn.classList.add("is-active");

  chStage.style.setProperty("--ch-accent", ch.accent);
  document.getElementById("chWatermark").textContent = ch.watermark;
  document.getElementById("chTagline").textContent = ch.tagline;
  document.getElementById("chName").textContent = ch.name;
  document.getElementById("chKana").textContent = ch.kana;
  document.getElementById("chIntro").textContent = ch.intro;
  chArt.alt = `${ch.name} 立繪`;
  swapArt(artPath(ch, "neutral"));
  renderExpressions();
  renderVoices();
}

/* ============ 語音播放 ============ */
const audio = new Audio();
let playingBtn = null;

function stopVoice() {
  audio.pause();
  if (playingBtn) { playingBtn.classList.remove("is-playing"); playingBtn = null; }
}

function playVoice(src, btn) {
  if (playingBtn === btn) { stopVoice(); return; }
  stopVoice();
  audio.src = src;
  audio.play().catch(() => {});
  btn.classList.add("is-playing");
  playingBtn = btn;
}
audio.addEventListener("ended", stopVoice);

/* ============ ADV DEMO（試玩） ============ */
const ADV_SCRIPT = [
  { bg: "assets/img/bg/bg-shopping-street-day.webp",
    text: "一月某個週六，午後一點的商店街。一切都很普通——普通到你幾乎能忘掉，今天早上那個夢。" },

  { bg: "assets/img/bg/bg-classroom-afternoon.webp", ch: "assets/img/ch/iki/angry.webp",
    name: "伊木早岐", accent: "#c0744b",
    text: "什麼超能力……鬼才相信！",
    jp: "「超能力？ふざけないで！そんなの信じるわけないでしょ！」", voice: "assets/voice/iki/04.m4a" },
 
  { bg: "assets/img/bg/bg-shopping-street-day.webp",
    text: "——回過神來。又是，下午一點的商店街。" },
];

const advFrame = document.getElementById("advFrame");
const advBg = document.getElementById("advBg");
const advCh = document.getElementById("advCh");
const advProgress = document.getElementById("advProgress");
const advBox = document.getElementById("advBox");
const advName = document.getElementById("advName");
const advText = document.getElementById("advText");
const advJp = document.getElementById("advJp");
const advArrow = document.getElementById("advArrow");
const advOverlay = document.getElementById("advOverlay");

let advOn = false;
let advIdx = 0;
let advTyped = 0;
let advTimer = null;

function advFinishLine() {
  clearInterval(advTimer);
  const line = ADV_SCRIPT[advIdx];
  advTyped = line.text.length;
  advText.textContent = line.text;
  if (line.jp) { advJp.textContent = line.jp; advJp.hidden = false; }
  advArrow.hidden = false;
}

function advStartLine(idx) {
  clearInterval(advTimer);
  advIdx = idx;
  advTyped = 0;
  const line = ADV_SCRIPT[idx];
  advBg.src = line.bg;
  advCh.hidden = !line.ch;
  if (line.ch) advCh.src = line.ch;
  advName.hidden = !line.name;
  if (line.name) {
    advName.textContent = line.name;
    advName.style.setProperty("--adv-accent", line.accent || "");
  }
  advText.textContent = "";
  advJp.hidden = true;
  advArrow.hidden = true;
  advProgress.textContent = `${idx + 1} ／ ${ADV_SCRIPT.length}`;
  stopVoice();
  if (line.voice) {
    audio.src = line.voice;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  }
  advTimer = setInterval(() => {
    advTyped++;
    advText.textContent = line.text.slice(0, advTyped);
    if (advTyped >= line.text.length) advFinishLine();
  }, 62);
}

function advReset() {
  clearInterval(advTimer);
  audio.pause();
  advOn = false;
  advOverlay.hidden = false;
  advBox.hidden = true;
  advProgress.hidden = true;
  advCh.hidden = true;
  advBg.src = ADV_SCRIPT[0].bg;
}

advFrame.addEventListener("click", () => {
  if (!advOn) {
    advOn = true;
    advOverlay.hidden = true;
    advBox.hidden = false;
    advProgress.hidden = false;
    advStartLine(0);
  } else if (advTyped < ADV_SCRIPT[advIdx].text.length) {
    advFinishLine();
  } else if (advIdx + 1 < ADV_SCRIPT.length) {
    advStartLine(advIdx + 1);
  } else {
    advReset();
  }
});

ADV_SCRIPT.forEach(l => {
  new Image().src = l.bg;
  if (l.ch) new Image().src = l.ch;
});

/* ============ 導覽列高亮 ============ */
const navLinks = document.querySelectorAll("[data-nav]");

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    navLinks.forEach(a => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
    });
  });
}, { rootMargin: "-40% 0px -50% 0px" });

document.querySelectorAll("section[id]").forEach(s => navObserver.observe(s));

/* ============ 捲動顯示 ============ */
const revealTargets = document.querySelectorAll(
  ".sec-head, .story-poem, .story-body, .demo-lede, .adv-frame, .ch-stage, .world-lede, .wcard, .bbs-thread, .flyer, .spec-table, .rule, .join-inner > *"
);
revealTargets.forEach((el, i) => {
  el.classList.add("reveal");
  el.style.transitionDelay = `${(i % 5) * 70}ms`;
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); revealObserver.unobserve(en.target); }
  });
}, { threshold: 0.12 });
revealTargets.forEach(el => revealObserver.observe(el));

/* ============ 初始化 ============ */
renderTabs();
chStage.style.setProperty("--ch-accent", currentCh.accent);
document.getElementById("chTagline").textContent = currentCh.tagline;
document.getElementById("chName").textContent = currentCh.name;
document.getElementById("chKana").textContent = currentCh.kana;
document.getElementById("chIntro").textContent = currentCh.intro;
document.getElementById("chWatermark").textContent = currentCh.watermark;
renderExpressions();
renderVoices();
preloadCharacter(currentCh);
