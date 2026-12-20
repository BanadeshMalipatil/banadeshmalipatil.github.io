/*
 * DOOM / MADARA visual breakdown controller
 * REMOVAL: delete the <script src="/exam-lockdown.js" defer></script> line
 * from index.html and delete this file.
 *
 * DOOM = set DOOM_MODE_ENABLED to true and commit.
 * MADARA = set DOOM_MODE_ENABLED to false and commit.
 * This is a visual-only effect. It does not disable or alter site functionality.
 */
(() => {
  "use strict";

  // CONTROL SWITCH — only this value changes for DOOM / MADARA.
  const DOOM_MODE_ENABLED = true;

  const STYLE_ID = "banadesh-doom-breakdown-style";
  const CLASS_NAME = "doom-breakdown-active";
  const root = document.documentElement;

  document.getElementById(STYLE_ID)?.remove();
  root.classList.remove(CLASS_NAME);
  document.body?.classList.remove(CLASS_NAME);

  if (!DOOM_MODE_ENABLED || !document.body) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    html.doom-breakdown-active { filter: contrast(1.08) saturate(.72); }
    body.doom-breakdown-active {
      background: #09090d !important;
      background-image:
        repeating-linear-gradient(0deg, #ff33440a 0 1px, transparent 1px 4px),
        radial-gradient(ellipse at 50% 0%, #30151b 0%, #09090d 70%) !important;
      color: #d9d9df !important;
      animation: doom-screen-flicker 7s steps(1,end) infinite;
    }
    body.doom-breakdown-active::before {
      content: "SYSTEM INTEGRITY: UNKNOWN  //  CONNECTION UNSTABLE";
      position: fixed; z-index: 2147483000; top: 0; left: 0; right: 0;
      padding: 7px 12px; text-align: center; overflow: hidden;
      color: #ff7777; background: #21090df2;
      border-bottom: 1px solid #a52c38;
      font: 800 10px/1.4 ui-monospace,monospace; letter-spacing: 2px;
      pointer-events: none;
      animation: doom-warning 1.8s steps(2,end) infinite;
    }
    body.doom-breakdown-active::after {
      content: "ERR_503 // UI_RENDER_FAILURE // RETRYING...";
      position: fixed; z-index: 2147482999; right: 12px; bottom: 12px;
      max-width: calc(100vw - 24px); padding: 9px 12px;
      color: #ffb0b0; background: #21090df2;
      border: 1px dashed #b64b55; border-radius: 4px;
      box-shadow: 0 0 22px #ff243333;
      font: 800 10px/1.4 ui-monospace,monospace; letter-spacing: 1px;
      pointer-events: none;
    }
    body.doom-breakdown-active header {
      background: #160d12eF !important; border-bottom: 1px dashed #9e3944 !important;
      box-shadow: 0 4px 24px #ff263322 !important;
      transform: skewX(-.35deg);
    }
    body.doom-breakdown-active .brand,
    body.doom-breakdown-active .section-title,
    body.doom-breakdown-active h1,
    body.doom-breakdown-active h2,
    body.doom-breakdown-active h3 {
      color: #ff777f !important;
      text-shadow: 2px 0 #4b111a, -2px 0 #173b49 !important;
      text-decoration: underline wavy #8f303a;
      text-decoration-thickness: 1px;
      text-underline-offset: 5px;
    }
    body.doom-breakdown-active .gradient {
      background: none !important; color: #ff747e !important;
      -webkit-text-fill-color: #ff747e !important;
    }
    body.doom-breakdown-active .panel,
    body.doom-breakdown-active .interest,
    body.doom-breakdown-active .fact,
    body.doom-breakdown-active .gallery-card,
    body.doom-breakdown-active .friend-card,
    body.doom-breakdown-active .daily-cosmos {
      background: linear-gradient(135deg,#1b1118,#101014) !important;
      border: 1px dashed #81333d !important;
      box-shadow: 4px 4px 0 #3a1018, -2px -2px 0 #172a30 !important;
      border-radius: 3px !important;
      transform: rotate(-.25deg);
    }
    body.doom-breakdown-active nav a {
      color: #ff9a9f !important; border: 1px dotted #76313a;
      border-radius: 2px !important; text-transform: uppercase;
      letter-spacing: .5px;
    }
    body.doom-breakdown-active img {
      filter: grayscale(.72) contrast(1.18) sepia(.16);
      outline: 1px dashed #a33d48; outline-offset: 2px;
    }
    body.doom-breakdown-active button,
    body.doom-breakdown-active .btn {
      border: 1px dashed #a33d48 !important;
      border-radius: 3px !important;
      box-shadow: 2px 2px 0 #45141c !important;
    }
    body.doom-breakdown-active section {
      position: relative;
    }
    body.doom-breakdown-active section:nth-of-type(odd)::before {
      content: "/// LAYOUT WARNING ///";
      display: block; width: fit-content; margin: 0 0 8px auto;
      color: #d66b75; opacity: .72;
      font: 700 9px ui-monospace,monospace; letter-spacing: 2px;
    }

    /* DOOM specifically locks the Friends area, not just its appearance. */
    body.doom-breakdown-active #friends > :not(.section-title):not(.doom-friends-lock) {
      display: none !important;
    }
    body.doom-breakdown-active #friends .doom-friends-lock {
      display: block !important;
      max-width: 760px; margin: 24px auto; padding: clamp(24px,5vw,48px);
      text-align: center; color: #ffd7da;
      background: linear-gradient(145deg,#260b12,#100b10);
      border: 1px solid #b83c4a; border-radius: 12px;
      box-shadow: 0 0 35px #ff263333, inset 0 0 25px #ff263311;
      font-family: ui-monospace,monospace;
    }
    body.doom-breakdown-active #friends .doom-friends-lock .doom-lock-code {
      display: inline-block; margin: 12px 0; padding: 7px 12px;
      border: 1px dashed #e15b68; color: #ff7b86; letter-spacing: 2px;
      font-weight: 900;
    }
    body.doom-breakdown-active #friends .doom-friends-lock h3 {
      color: #ff6674 !important; font-size: clamp(1.3rem,4vw,2rem);
      margin: 8px 0 14px;
    }
    body.doom-breakdown-active #friends .doom-friends-lock p {
      color: #e8b8bd; line-height: 1.7;
    }

    @keyframes doom-screen-flicker {
      0%,96%,98%,100% { opacity: 1; }
      97% { opacity: .94; }
      99% { opacity: .97; }
    }
    @keyframes doom-warning {
      0%,49%,100% { opacity: 1; }
      50%,51% { opacity: .35; }
    }
    @media (prefers-reduced-motion: reduce) {
      body.doom-breakdown-active,
      body.doom-breakdown-active::before { animation: none !important; }
    }
  `;
  document.head.appendChild(style);
  root.classList.add(CLASS_NAME);
  document.body.classList.add(CLASS_NAME);

  // Replace the usable Friends UI with a DOOM lock screen for visitors.
  const friendsSection = document.getElementById("friends");
  if (friendsSection && !friendsSection.querySelector(".doom-friends-lock")) {
    const lockScreen = document.createElement("div");
    lockScreen.className = "doom-friends-lock";
    lockScreen.setAttribute("role", "status");
    lockScreen.innerHTML = `
      <div style="font-size:2.4rem" aria-hidden="true">⛔</div>
      <div class="doom-lock-code">ACCESS DENIED // ERR_451</div>
      <h3>FRIENDS DATABASE OFFLINE</h3>
      <p>Our profile systems are currently experiencing a critical failure.</p>
      <p>Photo access, profile codes and navigation are temporarily unavailable.</p>
      <div class="doom-lock-code">SYSTEM STATUS: CORRUPTED</div>
    `;
    const title = friendsSection.querySelector(".section-title");
    if (title) title.insertAdjacentElement("afterend", lockScreen);
    else friendsSection.prepend(lockScreen);
  }
})();
