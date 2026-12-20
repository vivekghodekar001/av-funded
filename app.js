/* ============================================================
   AV FUNDED — SITE CONFIG
   Change your contact details, prices, promos and wallets here.
   ============================================================ */
const CONFIG = {
  brand: "AV FUNDED",
  email: "support@avfunded.com",
  telegram: "", // e.g. "https://t.me/yourhandle" (leave empty to hide)

  // Google sign-in. Create a Web OAuth Client ID in Google Cloud Console,
  // add your site URL to "Authorized JavaScript origins", then paste the ID here.
  google: {
    clientId: "661930878815-g4ucov81ora57605afm2822ennnplcq7.apps.googleusercontent.com",
  },

  // Account sizes. Fees for each challenge are set in "challenges" below.
  sizes: [
    { id: "5k", amount: 5000, featured: false },
    { id: "10k", amount: 10000, featured: false },
    { id: "15k", amount: 15000, featured: false },
    { id: "25k", amount: 25000, featured: false },
    { id: "50k", amount: 50000, featured: true },
    { id: "100k", amount: 100000, featured: false },
    { id: "200k", amount: 200000, featured: false },
  ],

  // Two challenge types with different fees.
  // 2-step is the cheaper route (two targets). 1-step costs more (one target).
  challenges: {
    twoStep: {
      name: "2-Step",
      full: "2-Step Challenge",
      badge: "Best value",
      blurb: "Two targets and the lowest fee. Reach 8% in Phase 1 and 5% in Phase 2, then you are funded. The 50K account is the most popular choice.",
      phases: [
        { label: "Phase 1 target", value: "8%" },
        { label: "Phase 2 target", value: "5%" },
      ],
      prices: { "5k": 15, "10k": 29, "15k": 39, "25k": 59, "50k": 99, "100k": 179, "200k": 349 },
    },
    oneStep: {
      name: "1-Step",
      full: "1-Step Challenge",
      badge: "Fast track",
      blurb: "One target only. Reach 8% in a single phase and you are funded. The fee is higher because you skip a phase.",
      phases: [{ label: "Profit target", value: "8%" }],
      prices: { "5k": 45, "10k": 79, "15k": 105, "25k": 165, "50k": 279, "100k": 509, "200k": 999 },
    },
  },
  defaultChallenge: "twoStep",

  // Profit split ladder: your share grows after clearing the phases.
  splitLadder: [
    { value: "80%", title: "Funded start", note: "Payouts 1 and 2. Your split from the first payout after you clear the phases." },
    { value: "85%", title: "Proven trader", note: "Payout 3 and 4. Your share rises after your 2nd payout. Your fee is refunded on payout 3." },
    { value: "90%", title: "Elite trader", note: "Payout 5 and every payout after. The highest split we offer." },
  ],

  // Shared challenge and funded rules
  rules: {
    phase1: "8%",
    phase2: "5%",
    dailyLoss: "5%",
    maxLoss: "8%",
    minDays: "5 days",
    leverage: "1:100",
    tradingPeriod: "Unlimited",
    newsTrading: "Allowed",
    weekendHolding: "Allowed",
    swapFree: "Yes",
    splitBase: "80%",
    commission: "0%",
    payout: "24 hours",
    refund: "Full refund on 3rd payout",
    platform: "MT4 / MT5",
    reset: "00:00 UTC",
  },

  // Promo codes for the checkout page. percent = discount.
  promos: [
    { code: "AV10", percent: 10 },
    { code: "AV20", percent: 20 },
  ],

  // Crypto wallets for payment. Put your real wallet addresses here.
  wallets: {
    USDT_TRC20: { symbol: "USDT", network: "TRC20 (Tron)", address: "TPWaBkNJGrBXiL9nSyapXD1bCPZcuZ3Hzq" },
    USDT_ERC20: { symbol: "USDT", network: "ERC20 (Ethereum)", address: "0x8D31962404d7E2B8BBA7A112870E77269B63d518" },
    BTC: { symbol: "BTC", network: "Bitcoin", address: "bc1q8532xjtjzmpnccwm0vt80hhmd7nmheaze9k4s2" },
    ETH: { symbol: "ETH", network: "Ethereum", address: "0x8D31962404d7E2B8BBA7A112870E77269B63d518" },
  },

  faq: [
    {
      q: "What is AV FUNDED?",
      a: "AV FUNDED is a proprietary trading evaluation platform. You pay a small challenge fee, prove your skill on a demo account, and then trade a funded account with the same balance. You keep 80% to 90% of the profit.",
    },
    {
      q: "How much does a challenge cost?",
      a: "The 2-step challenge starts at $15 for a $5,000 account. The 1-step challenge starts at $45 for a $5,000 account. The fee is one-time and is not a deposit. It does not change your account balance.",
    },
    {
      q: "What is the difference between 1-step and 2-step?",
      a: "The 2-step challenge has two targets: 8% in Phase 1 and 5% in Phase 2. It costs less. The 1-step challenge has one target of 8% in a single phase. It costs more but you finish faster.",
    },
    {
      q: "What happens after I clear the phases?",
      a: "We open your funded account with the same starting balance. There is no profit target and no time limit. You request payouts from your dashboard and keep 80% of the profit at first. Your share rises to 85% from your 3rd payout and 90% from your 5th payout.",
    },
    {
      q: "How do the loss limits work?",
      a: "The daily loss limit is 5% and resets at 00:00 UTC. It is measured on the higher of your balance or equity at the start of the day. The maximum overall loss is 8% of your starting balance and it is static. If your equity touches a limit, the account is closed.",
    },
    {
      q: "Do I need a minimum number of trading days?",
      a: "Yes. You need at least 5 trading days in each phase. A trading day counts when you open and close at least one position. There is no minimum profit for a day to count.",
    },
    {
      q: "Which platform and markets can I trade?",
      a: "Challenges and funded accounts run on MetaTrader 4 and MetaTrader 5. You can trade 60+ forex pairs, gold, silver, indices, and crypto CFDs with up to 1:100 leverage and no commission.",
    },
    {
      q: "How do I pay the challenge fee?",
      a: "Choose a plan and pay in crypto: USDT (TRC20 or ERC20), BTC, or ETH. Send the exact amount to the wallet shown at checkout, then email us the transaction hash. We activate your account after the network confirms the payment.",
    },
    {
      q: "How do I receive my profit?",
      a: "Request a payout from your dashboard. We review the account and send your share in crypto, usually within 24 hours. You can choose USDT, BTC, or ETH.",
    },
    {
      q: "Do I get my challenge fee back?",
      a: "Yes. Your full challenge fee is refunded with your 3rd payout. The fee is not refunded if you break a rule during the challenge.",
    },
    {
      q: "Can I use a promo code?",
      a: "Yes. Enter your promo code at checkout before you pay. The discount is taken off the challenge fee and shown on the total.",
    },
    {
      q: "How do I sign in with Google?",
      a: "Click Sign in at the top of the page and choose your Google account. It is free. AV FUNDED uses only your Google name and email, so your details are filled in at checkout and on your payment email. You can sign out at any time.",
    },
  ],
};

/* ============================================================
   RENDER — no need to edit below
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const money = (n) =>
  "$" + (Number.isInteger(n) ? n.toLocaleString("en-US") : n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const R = CONFIG.rules;
let activeChallenge = CONFIG.defaultChallenge;
let activePromo = null;
let promoNote = "";

// Brand + contact
document.title = CONFIG.brand + " — Funded Forex Accounts";
$$(".brand-name").forEach((el) => (el.textContent = CONFIG.brand));
$$(".brand-mark").forEach((el) => (el.textContent = CONFIG.brand.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()));
$("#footerEmail").textContent = CONFIG.email;
$("#footerEmail").href = "mailto:" + CONFIG.email;
if (CONFIG.telegram) {
  const tg = $("#footerTelegram");
  tg.hidden = false;
  tg.href = CONFIG.telegram;
  tg.textContent = "Telegram";
  tg.target = "_blank";
  tg.rel = "noopener";
}
$("#year").textContent = new Date().getFullYear();

// Fill rule values marked with data-rule
$$("[data-rule]").forEach((el) => {
  el.textContent = R[el.dataset.rule] ?? "";
});

// Hero "from" price
const planPrice = (sizeId, key = activeChallenge) => CONFIG.challenges[key].prices[sizeId];
const cheapest = (key) => Math.min(...Object.values(CONFIG.challenges[key].prices));
$("#heroFrom").textContent = money(cheapest("twoStep"));
$("#ctaFrom").textContent = money(cheapest("twoStep"));

// Challenge tabs
const tabWrap = $("#challengeTabs");
const blurb = $("#challengeBlurb");
function renderTabs() {
  tabWrap.innerHTML = Object.entries(CONFIG.challenges)
    .map(
      ([key, c]) =>
        `<button type="button" class="tab ${key === activeChallenge ? "active" : ""}" data-challenge="${key}">${c.full}</button>`
    )
    .join("");
  blurb.textContent = CONFIG.challenges[activeChallenge].blurb;
  $$(".tab", tabWrap).forEach((b) =>
    b.addEventListener("click", () => {
      if (activeChallenge === b.dataset.challenge) return;
      activeChallenge = b.dataset.challenge;
      renderTabs();
      renderPlans();
    })
  );
}

// Plan cards
const planGrid = $("#planGrid");
function renderPlans() {
  const ch = CONFIG.challenges[activeChallenge];
  planGrid.innerHTML = "";
  CONFIG.sizes.forEach((s) => {
    const fee = planPrice(s.id);
    const pct = ((fee / s.amount) * 100).toFixed(2).replace(/\.?0+$/, "");
    const card = document.createElement("article");
    card.className = "plan reveal in" + (s.featured ? " featured" : "");
    card.innerHTML = `
      <div class="plan-top">
        <span class="plan-size">${money(s.amount)}</span>
        ${s.featured ? `<span class="plan-tag">${ch.badge}</span>` : `<span class="plan-tag plain">${ch.name}</span>`}
      </div>
      <div class="plan-fee"><strong>${money(fee)}</strong><span>one-time fee</span></div>
      <p class="plan-ratio">${pct}% of the account size</p>
      <ul class="plan-list">
        ${ch.phases.map((ph) => `<li><span>${ph.label}</span><strong>${ph.value}</strong></li>`).join("")}
        <li><span>Daily loss limit</span><strong>${R.dailyLoss}</strong></li>
        <li><span>Max overall loss</span><strong>${R.maxLoss}</strong></li>
        <li><span>Min trading days</span><strong>${R.minDays}</strong></li>
        <li><span>Leverage</span><strong>${R.leverage}</strong></li>
        <li><span>Funded profit split</span><strong>${R.splitBase}–90%</strong></li>
      </ul>
      <button class="btn btn-primary btn-block" data-plan="${s.id}">Start ${ch.name} →</button>
    `;
    planGrid.appendChild(card);
  });
}
renderTabs();
renderPlans();

// Profit split ladder
const ladder = $("#splitLadder");
CONFIG.splitLadder.forEach((t, i) => {
  const el = document.createElement("article");
  el.className = "tier reveal in";
  el.innerHTML = `
    <div class="tier-top"><span class="mono">Tier ${String(i + 1).padStart(2, "0")}</span><span class="tier-title">${t.title}</span></div>
    <div class="tier-value">${t.value}</div>
    <p>${t.note}</p>
  `;
  ladder.appendChild(el);
});

// FAQ
const faqList = $("#faqList");
CONFIG.faq.forEach(({ q, a }) => {
  const item = document.createElement("div");
  item.className = "faq-item reveal";
  item.innerHTML = `
    <button class="faq-q" type="button"><span>${q}</span><i></i></button>
    <div class="faq-a"><p>${a}</p></div>
  `;
  $(".faq-q", item).addEventListener("click", () => item.classList.toggle("open"));
  faqList.appendChild(item);
});

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.1 }
);
$$(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 50 + "ms";
  io.observe(el);
});

// Nav
const nav = $("#nav");
window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 8));
$("#navToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
$$("#navLinks a").forEach((a) => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));

/* ============================================================
   GOOGLE SIGN-IN
   ============================================================ */
const SESSION_KEY = "avfunded_session";
const loginModal = $("#loginModal");
const loginBody = $("#loginBody");
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

let session = null;
let loginNotice = "";

function loadSession() {
  try {
    const data = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (data && data.email && (!data.exp || data.exp * 1000 > Date.now())) return data;
  } catch (e) {}
  return null;
}
function saveSession() {
  try {
    if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    else localStorage.removeItem(SESSION_KEY);
  } catch (e) {}
}
const GOOGLE_G = `<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
const googleConfigured = () =>
  !!CONFIG.google?.clientId && !CONFIG.google.clientId.startsWith("PUT_YOUR_");

let googlePromise = null;
function loadGoogle() {
  if (window.google?.accounts?.oauth2) return Promise.resolve(true);
  if (googlePromise) return googlePromise;
  googlePromise = new Promise((resolve) => {
    let tries = 0;
    const timer = setInterval(() => {
      if (window.google?.accounts?.oauth2) {
        clearInterval(timer);
        resolve(true);
      } else if (++tries > 80) {
        clearInterval(timer);
        googlePromise = null;
        resolve(false);
      }
    }, 100);
  });
  return googlePromise;
}
let tokenClient = null;
function googleSignIn() {
  loginNotice = "";
  const slot = $("#googleSlot");
  if (!slot) return;
  slot.innerHTML = '<p class="login-loading">Opening Google…</p>';
  loadGoogle().then((ok) => {
    if (!ok) {
      googleSignInError({ type: "unknown" });
      return;
    }
    try {
      if (!tokenClient) {
        tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: CONFIG.google.clientId,
          scope: "openid email profile",
          callback: finishGoogleSignIn,
          error_callback: googleSignInError,
        });
      }
      tokenClient.requestAccessToken({ prompt: "select_account" });
    } catch (e) {
      googleSignInError({ type: "unknown" });
    }
  });
}
function googleSignInError(err) {
  loginNotice =
    err && err.type === "popup_failed_to_open"
      ? "Your browser blocked the Google window. Allow pop-ups for this site and try again."
      : err && err.type === "popup_closed"
      ? "Google sign-in was closed. Please try again."
      : "Google sign-in did not complete. Check your internet connection and try again.";
  renderLogin();
}
async function finishGoogleSignIn(resp) {
  if (!resp || resp.error || !resp.access_token) {
    googleSignInError({ type: "unknown" });
    return;
  }
  try {
    const res = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: "Bearer " + resp.access_token },
    });
    const u = await res.json();
    if (!u.email) throw new Error("no email");
    session = {
      name: u.name || u.email,
      email: u.email,
      picture: u.picture || "",
      sub: u.sub || "",
      exp: Math.floor(Date.now() / 1000) + (Number(resp.expires_in) || 3600),
    };
    loginNotice = "";
    saveSession();
    renderAccount();
    renderLogin();
  } catch (e) {
    loginNotice = "Google sign-in did not complete. Please try again.";
    renderLogin();
  }
}
function renderAccount() {
  const btn = $("#navAccount");
  if (session) {
    const first = (session.name || session.email).trim().split(/\s+/)[0];
    const initial = (session.name || session.email).trim().charAt(0).toUpperCase();
    btn.innerHTML =
      (session.picture
        ? `<img src="${esc(session.picture)}" alt="" referrerpolicy="no-referrer" />`
        : `<span class="nav-avatar">${esc(initial)}</span>`) + `<span>${esc(first)}</span>`;
    btn.title = "Account — " + session.email;
  } else {
    btn.textContent = "Sign in";
    btn.removeAttribute("title");
  }
}
function renderLogin() {
  if (session) {
    const initial = (session.name || session.email).trim().charAt(0).toUpperCase();
    loginBody.innerHTML = `
      <div class="login-head">
        <span class="login-avatar">${
          session.picture ? `<img src="${esc(session.picture)}" alt="" referrerpolicy="no-referrer" />` : esc(initial)
        }</span>
        <h3 id="loginTitle">${esc(session.name)}</h3>
        <p>${esc(session.email)}</p>
      </div>
      <p class="login-note">You are signed in with Google. Your name and email are filled in at checkout and on your payment email.</p>
      <button type="button" class="btn btn-ghost btn-block" id="signOutBtn">Sign out</button>
    `;
    $("#signOutBtn").addEventListener("click", signOut);
    return;
  }
  loginBody.innerHTML = `
    <div class="login-head">
      <h3 id="loginTitle">Sign in to ${esc(CONFIG.brand)}</h3>
      <p>Use your Google account. It takes one click.</p>
    </div>
    <div class="google-slot" id="googleSlot"></div>
    <p class="login-note" id="loginNotice">${loginNotice ? esc(loginNotice) : ""}</p>
    <p class="login-foot">We use only your Google name and email for your account and your challenge receipt.</p>
  `;
  const slot = $("#googleSlot");
  if (!googleConfigured()) {
    slot.innerHTML =
      '<p class="login-warn">Google sign-in is not set up yet. Add your Google Client ID to <code>CONFIG.google.clientId</code> in app.js.</p>';
    return;
  }
  slot.innerHTML = `<button type="button" class="google-btn" id="googleBtn">
      <span class="google-g">${GOOGLE_G}</span>
      <span>Continue with Google</span>
    </button>`;
  $("#googleBtn").addEventListener("click", googleSignIn);
}
function openLogin() {
  closeCheckout();
  $("#navLinks").classList.remove("open");
  loginNotice = "";
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderLogin();
}
function closeLogin() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  if (!modal.classList.contains("open")) document.body.style.overflow = "";
}
function signOut() {
  session = null;
  saveSession();
  renderAccount();
  closeLogin();
}
session = loadSession();
renderAccount();
$("#navAccount").addEventListener("click", openLogin);

/* ============================================================
   CHECKOUT
   ============================================================ */
const modal = $("#checkout");
const body = $("#checkoutBody");
let activePlan = null;
let activeCoin = "USDT_TRC20";

function copyText(text, btn) {
  const done = () => {
    const old = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => (btn.textContent = old), 1400);
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); done(); } catch (e) {}
  ta.remove();
}

function totals(p) {
  const fee = planPrice(p.id);
  const discount = activePromo ? Math.round(fee * activePromo.percent) / 100 : 0;
  return { fee, discount, total: fee - discount };
}

function renderCheckout() {
  const p = activePlan;
  const ch = CONFIG.challenges[activeChallenge];
  const w = CONFIG.wallets[activeCoin];
  const isPlaceholder = w.address.startsWith("PUT_YOUR_");
  const { fee, discount, total } = totals(p);
  const phaseText = ch.phases.map((ph) => `${ph.label} ${ph.value}`).join(" · ");

  body.innerHTML = `
    <div class="co-head">
      <h3 id="checkoutTitle">Checkout</h3>
      <p class="mono co-plan">${CONFIG.brand} · ${money(p.amount)} · ${ch.full}</p>
      ${session ? `<p class="co-account">Signed in as ${esc(session.name)} (${esc(session.email)})</p>` : ""}
    </div>

    <div class="co-summary">
      <div class="co-row"><span>Challenge fee</span><span>${money(fee)}</span></div>
      ${activePromo ? `<div class="co-row discount"><span>Promo ${activePromo.code} (−${activePromo.percent}%) <button type="button" class="link-btn" id="removePromo">Remove</button></span><span>−${money(discount)}</span></div>` : ""}
      <div class="co-row total"><span>Total due</span><strong>${money(total)}</strong></div>
    </div>

    <div class="promo-area">
      ${
        activePromo
          ? `<p class="promo-msg ok">Code ${activePromo.code} applied: ${activePromo.percent}% off.</p>`
          : `<div class="promo-row">
               <input type="text" id="promoInput" placeholder="Promo code" autocomplete="off" spellcheck="false" aria-label="Promo code" />
               <button type="button" id="promoApply" class="btn btn-ghost btn-sm">Apply</button>
             </div>
             <p class="promo-msg ${promoNote ? "err" : ""}" id="promoMsg">${promoNote}</p>`
      }
    </div>

    <div class="co-label">Pay with</div>
    <div class="coin-picker">
      ${Object.entries(CONFIG.wallets)
        .map(
          ([key, wal]) => `
          <button type="button" class="coin-opt ${key === activeCoin ? "active" : ""}" data-coin="${key}">
            <strong>${wal.symbol}</strong><small>${wal.network}</small>
          </button>`
        )
        .join("")}
    </div>

    <div class="addr-box">
      <small>Send <strong>${money(total)}</strong> in ${w.symbol} on ${w.network} to:</small>
      <div class="addr-row">
        <span class="addr-value" id="addrValue">${w.address}</span>
        <button type="button" class="copy-btn" id="copyAddr">Copy</button>
      </div>
    </div>

    ${isPlaceholder ? '<p class="promo-msg err">Wallet address is not set yet. Add it in app.js before you take payments.</p>' : ""}

    <ol class="checkout-steps">
      <li>Send the total amount to the wallet above.</li>
      <li>Copy the transaction hash from your wallet.</li>
      <li>Email the hash and your name to ${CONFIG.email}.</li>
      <li>We confirm the payment and email your account login.</li>
    </ol>

    <a class="btn btn-primary btn-block" id="sendReceipt"
       href="mailto:${CONFIG.email}?subject=${encodeURIComponent(
         "Challenge payment — " + money(p.amount) + " " + ch.full
       )}&body=${encodeURIComponent(
         "Hello " + CONFIG.brand + ",\n\nI paid the challenge fee.\nPlan: " +
           money(p.amount) + " " + ch.full + "\nRules: " + phaseText +
           "\nChallenge fee: " + money(fee) +
           (activePromo ? "\nPromo code: " + activePromo.code + " (-" + activePromo.percent + "%)" : "") +
           "\nTotal paid: " + money(total) +
           "\nCoin: " + w.symbol + " (" + w.network + ")" +
           "\nTransaction hash: " +
           "\nMy name: " + (session ? session.name : "") +
           "\nMy email: " + (session ? session.email : "") +
           "\n\nThank you."
       )}">Email my transaction hash</a>
    <p class="checkout-foot">Only send ${w.symbol} on ${w.network}. Crypto payments are final. The challenge fee is not a deposit.</p>
  `;

  $("#copyAddr").addEventListener("click", (e) => copyText(w.address, e.currentTarget));
  $$(".coin-opt", body).forEach((b) =>
    b.addEventListener("click", () => {
      activeCoin = b.dataset.coin;
      renderCheckout();
    })
  );

  const removePromo = $("#removePromo");
  if (removePromo) {
    removePromo.addEventListener("click", () => {
      activePromo = null;
      promoNote = "";
      renderCheckout();
    });
  }

  const applyBtn = $("#promoApply");
  if (applyBtn) {
    const input = $("#promoInput");
    const apply = () => {
      const code = input.value.trim().toUpperCase();
      const msg = $("#promoMsg");
      if (!code) {
        promoNote = "Enter a promo code.";
        msg.textContent = promoNote;
        msg.classList.add("err");
        return;
      }
      const promo = CONFIG.promos.find((x) => x.code.toUpperCase() === code);
      if (!promo) {
        promoNote = "This code is not valid. Check the spelling.";
        msg.textContent = promoNote;
        msg.classList.add("err");
        return;
      }
      activePromo = promo;
      promoNote = "";
      renderCheckout();
    };
    applyBtn.addEventListener("click", apply);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        apply();
      }
    });
  }
}

function openCheckout(planId) {
  const s = CONFIG.sizes.find((x) => x.id === planId);
  if (!s) return;
  activePlan = s;
  activeCoin = "USDT_TRC20";
  activePromo = null;
  promoNote = "";
  renderCheckout();
  closeLogin();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeCheckout() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-plan]");
  if (btn) openCheckout(btn.dataset.plan);
  if (e.target.closest("[data-close]")) {
    closeCheckout();
    closeLogin();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCheckout();
    closeLogin();
  }
});
