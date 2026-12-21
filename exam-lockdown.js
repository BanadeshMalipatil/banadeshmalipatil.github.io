/* MADARA override through 31 January 2027 (IST).
   From 1 February 2027, resume the previously agreed daily DOOM/MADARA schedule.
   Client-side visual lockout only; not secure access control. */
(() => {
  "use strict";
  const STYLE_ID = "banadesh-doom-breakdown-style";
  const ACTIVE = "doom-breakdown-active";
  const LOCK = "doom-outage-lock";
  const sections = [
    ["friends", "FRIENDS DATABASE OFFLINE", "ACCESS DENIED // ERR_451"],
    ["gallery", "GALLERY SERVICE UNAVAILABLE", "MEDIA_GATEWAY // ERR_503"],
    ["polls", "COMMUNITY POLLS OFFLINE", "POLL_SERVICE // ERR_503"]
  ];
  let previousMode = null;

  function shouldBeDoom() {
    // Keep the site in MADARA mode through 31 Jan 2027, India time.
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    const value = type => Number(parts.find(part => part.type === type)?.value || 0);
    const dateKey = value("year") * 10000 + value("month") * 100 + value("day");
    if (dateKey <= 20270131) return false;

    // Resume the agreed schedule from 1 Feb 2027 (minutes after midnight).
    const minute = value("hour") * 60 + value("minute");
    return minute < 8 * 60 ||
      (minute >= 16 * 60 && minute < 20 * 60 + 28) ||
      (minute >= 21 * 60 + 18 && minute < 23 * 60 + 49);
  }

  function clearScreens() {
    document.querySelectorAll("." + LOCK).forEach(el => el.remove());
  }

  function showScreens() {
    sections.forEach(([id, heading, code]) => {
      const section = document.getElementById(id);
      if (!section || section.querySelector("." + LOCK)) return;
      const screen = document.createElement("div");
      screen.className = LOCK;
      screen.setAttribute("role", "status");
      screen.innerHTML =
        '<div class="doom-outage-icon" aria-hidden="true">⛔</div>' +
        '<div class="doom-lock-code">' + code + '</div>' +
        '<h3>' + heading + '</h3>' +
        '<p>Our systems are currently experiencing a service interruption.</p>' +
        '<p>This area is temporarily unavailable. Please try again later.</p>' +
        '<div class="doom-lock-code">SYSTEM STATUS: UNDER MAINTENANCE</div>';
      const title = section.querySelector(".section-title");
      if (title) title.insertAdjacentElement("afterend", screen);
      else section.prepend(screen);
    });
  }

  const css = [
    'html.doom-breakdown-active{filter:contrast(1.08) saturate(.72)}',
    'body.doom-breakdown-active{background:#09090d!important;background-image:repeating-linear-gradient(0deg,#ff33440a 0 1px,transparent 1px 4px),radial-gradient(ellipse at 50% 0%,#30151b 0%,#09090d 70%)!important;color:#d9d9df!important;animation:doom-screen-flicker 7s steps(1,end) infinite}',
    'body.doom-breakdown-active:before{content:"SYSTEM INTEGRITY: UNKNOWN // CONNECTION UNSTABLE";position:fixed;z-index:2147483000;top:0;left:0;right:0;padding:7px 12px;text-align:center;overflow:hidden;color:#ff7777;background:#21090df2;border-bottom:1px solid #a52c38;font:800 10px/1.4 ui-monospace,monospace;letter-spacing:2px;pointer-events:none;animation:doom-warning 1.8s steps(2,end) infinite}',
    'body.doom-breakdown-active:after{content:"ERR_503 // UI_RENDER_FAILURE // RETRYING...";position:fixed;z-index:2147482999;right:12px;bottom:12px;max-width:calc(100vw - 24px);padding:9px 12px;color:#ffb0b0;background:#21090df2;border:1px dashed #b64b55;border-radius:4px;box-shadow:0 0 22px #ff243333;font:800 10px/1.4 ui-monospace,monospace;letter-spacing:1px;pointer-events:none}',
    'body.doom-breakdown-active header{background:#160d12ef!important;border-bottom:1px dashed #9e3944!important;box-shadow:0 4px 24px #ff263322!important;transform:skewX(-.35deg)}',
    'body.doom-breakdown-active .brand,body.doom-breakdown-active .section-title,body.doom-breakdown-active h1,body.doom-breakdown-active h2,body.doom-breakdown-active h3{color:#ff777f!important;text-shadow:2px 0 #4b111a,-2px 0 #173b49!important;text-decoration:underline wavy #8f303a;text-decoration-thickness:1px;text-underline-offset:5px}',
    'body.doom-breakdown-active .gradient{background:none!important;color:#ff747e!important;-webkit-text-fill-color:#ff747e!important}',
    'body.doom-breakdown-active .panel,body.doom-breakdown-active .interest,body.doom-breakdown-active .fact,body.doom-breakdown-active .gallery-card,body.doom-breakdown-active .friend-card,body.doom-breakdown-active .daily-cosmos{background:linear-gradient(135deg,#1b1118,#101014)!important;border:1px dashed #81333d!important;box-shadow:4px 4px 0 #3a1018,-2px -2px 0 #172a30!important;border-radius:3px!important;transform:rotate(-.25deg)}',
    'body.doom-breakdown-active nav a{color:#ff9a9f!important;border:1px dotted #76313a;border-radius:2px!important;text-transform:uppercase;letter-spacing:.5px}',
    'body.doom-breakdown-active img{filter:grayscale(.72) contrast(1.18) sepia(.16);outline:1px dashed #a33d48;outline-offset:2px}',
    'body.doom-breakdown-active button,body.doom-breakdown-active .btn{border:1px dashed #a33d48!important;border-radius:3px!important;box-shadow:2px 2px 0 #45141c!important}',
    'body.doom-breakdown-active section{position:relative}',
    'body.doom-breakdown-active section:nth-of-type(odd):before{content:"/// LAYOUT WARNING ///";display:block;width:fit-content;margin:0 0 8px auto;color:#d66b75;opacity:.72;font:700 9px ui-monospace,monospace;letter-spacing:2px}',
    'body.doom-breakdown-active #friends>:not(.section-title):not(.doom-outage-lock),body.doom-breakdown-active #gallery>:not(.section-title):not(.doom-outage-lock),body.doom-breakdown-active #polls>:not(.section-title):not(.doom-outage-lock){display:none!important}',
    'body.doom-breakdown-active .doom-outage-lock{display:block!important;box-sizing:border-box;width:min(760px,calc(100% - 24px));margin:24px auto;padding:clamp(24px,5vw,48px);text-align:center;color:#ffd7da;background:linear-gradient(145deg,#260b12,#100b10);border:1px solid #b83c4a;border-radius:12px;box-shadow:0 0 35px #ff263333,inset 0 0 25px #ff263311;font-family:ui-monospace,monospace}',
    'body.doom-breakdown-active .doom-outage-icon{font-size:2.4rem}',
    'body.doom-breakdown-active .doom-outage-lock .doom-lock-code{display:inline-block;margin:12px 0;padding:7px 12px;border:1px dashed #e15b68;color:#ff7b86;letter-spacing:2px;font-weight:900}',
    'body.doom-breakdown-active .doom-outage-lock h3{color:#ff6674!important;font-size:clamp(1.3rem,4vw,2rem);margin:8px 0 14px}',
    'body.doom-breakdown-active .doom-outage-lock p{color:#e8b8bd;line-height:1.7}',
    '@keyframes doom-screen-flicker{0%,96%,98%,100%{opacity:1}97%{opacity:.94}99%{opacity:.97}}',
    '@keyframes doom-warning{0%,49%,100%{opacity:1}50%,51%{opacity:.35}}',
    '@media(prefers-reduced-motion:reduce){body.doom-breakdown-active,body.doom-breakdown-active:before{animation:none!important}}'
  ].join('\n');

  function setMode(doom) {
    if (doom === previousMode) return;
    previousMode = doom;
    document.getElementById(STYLE_ID)?.remove();
    document.documentElement.classList.remove(ACTIVE);
    document.body?.classList.remove(ACTIVE);
    clearScreens();
    if (!doom || !document.body) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
    document.documentElement.classList.add(ACTIVE);
    document.body.classList.add(ACTIVE);
    showScreens();
  }


  function showAnnouncement() {
    if (document.getElementById("banadesh-board-notice")) return;
    const overlay = document.createElement("div");
    overlay.id = "banadesh-board-notice";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "banadesh-notice-title");
    overlay.innerHTML = `
      <div class="banadesh-notice-card">
        <button class="banadesh-notice-close" type="button" aria-label="Close notice">×</button>
        <div class="banadesh-notice-icon" aria-hidden="true">📢</div>
        <div class="banadesh-notice-kicker">IMPORTANT NOTICE</div>
        <h2 id="banadesh-notice-title">A quick update</h2>
        <p>We sincerely apologize for the inconvenience and issues currently affecting the website, especially for mobile users.</p>
        <p>We are aware of the problems and are working towards improving your experience. Due to upcoming board examinations, <strong>all major fixes and improvements will be addressed after the board exams.</strong></p>
        <p>Thank you for your patience, understanding and continued support.</p>
        <div class="banadesh-notice-signoff">— Banadesh Website Team</div>
        <button class="banadesh-notice-ok" type="button">Got it</button>
      </div>`;
    const style = document.createElement("style");
    style.textContent = `
      #banadesh-board-notice{position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;padding:18px;background:#020611c9;backdrop-filter:blur(9px);font-family:system-ui,Arial,sans-serif}
      #banadesh-board-notice *{box-sizing:border-box}
      #banadesh-board-notice .banadesh-notice-card{position:relative;width:min(100%,520px);max-height:min(88vh,760px);overflow:auto;padding:clamp(24px,5vw,38px);border:1px solid #367ca7;border-radius:22px;background:linear-gradient(145deg,#142944,#0a1427);color:#f1f6ff;box-shadow:0 24px 90px #000b,0 0 35px #00cfff22}
      #banadesh-board-notice .banadesh-notice-close{position:absolute;top:10px;right:14px;border:0;background:transparent;color:#a9bfd5;font-size:30px;cursor:pointer}
      #banadesh-board-notice .banadesh-notice-icon{font-size:2rem}
      #banadesh-board-notice .banadesh-notice-kicker{margin-top:9px;color:#55dcff;font-size:.72rem;font-weight:900;letter-spacing:2px}
      #banadesh-board-notice h2{margin:10px 0 18px;color:#f4f9ff;font-size:clamp(1.6rem,5vw,2.1rem)}
      #banadesh-board-notice p{color:#c0cee0;line-height:1.7;font-size:.96rem}
      #banadesh-board-notice strong{color:#fff}
      #banadesh-board-notice .banadesh-notice-signoff{margin-top:18px;color:#55dcff;font-weight:800}
      #banadesh-board-notice .banadesh-notice-ok{display:block;width:100%;margin-top:24px;padding:12px 18px;border:1px solid #278fc2;border-radius:12px;background:linear-gradient(100deg,#087bc0,#1553ad);color:#fff;font:800 1rem system-ui;cursor:pointer}
      @media(max-width:420px){#banadesh-board-notice{padding:12px}#banadesh-board-notice .banadesh-notice-card{padding:25px 20px;border-radius:18px}}
    `;
    document.head.appendChild(style);
    document.body.appendChild(overlay);
    const close = () => { overlay.remove(); style.remove(); };
    overlay.querySelector(".banadesh-notice-close").addEventListener("click", close);
    overlay.querySelector(".banadesh-notice-ok").addEventListener("click", close);
    overlay.addEventListener("click", event => { if (event.target === overlay) close(); });
    document.addEventListener("keydown", function onKey(event) {
      if (event.key === "Escape" && document.getElementById("banadesh-board-notice")) {
        close();
        document.removeEventListener("keydown", onKey);
      }
    });
  }
  showAnnouncement();

  function refresh() { setMode(shouldBeDoom()); }
  refresh();
  window.setInterval(refresh, 15000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refresh();
  });
})();

/* Temporary all-profile master code.
   To activate from the owner's FIREFOX chat command, set the expiry below
   to the current Unix time in milliseconds plus 7,200,000 and commit.
   Zero means inactive. Expiry is checked on every submission. */
(() => {
  "use strict";
  const TEMP_MASTER_CODE = "ananthesh2hour";
  const TEMP_MASTER_EXPIRES_AT = 1797877838691; // inactive until explicitly activated
  const form = document.getElementById("friendCodeForm");
  const input = document.getElementById("friendCodeInput");
  const status = document.getElementById("friendCodeStatus");
  if (!form || !input) return;
  form.addEventListener("submit", event => {
    const entered = input.value.trim().replace(/\\s+/g, "").toLowerCase();
    if (entered !== TEMP_MASTER_CODE) return;
    if (!TEMP_MASTER_EXPIRES_AT || Date.now() >= TEMP_MASTER_EXPIRES_AT) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (status) status.textContent = "That temporary master code is inactive or has expired.";
      input.value = "";
      return;
    }
    // Reuse the site's existing permanent master-unlock flow without changing it.
    input.value = "PAKISTAN";
  }, true);
})();
