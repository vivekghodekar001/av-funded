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

  // Admin panel passcode (payment approval). Change it before you go live.
  adminPass: "AVF-ADMIN-2026",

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
      q: "How do I start a challenge?",
      a: "Click Sign in at the top and choose your Google account. Pick a plan and click Start. Check your name, email and mobile number, then enter the OTP code we send to your mobile. Pay the fee in crypto and upload your payment proof. We check the payment and unlock your challenge.",
    },
    {
      q: "How do I pay the challenge fee?",
      a: "Sign in with Google and pick a plan. Enter your name and mobile number, then confirm the OTP. Pay in crypto: USDT (TRC20 or ERC20), BTC, or ETH. Send the exact amount to the wallet shown at checkout, then upload a screenshot or receipt of the payment. We check the payment and unlock your challenge when it is confirmed.",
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
      a: "Click Sign in at the top of the page and choose your Google account. It is free. You must sign in before you start a challenge. AV FUNDED uses your Google name and email to fill in your challenge form. You can sign out at any time.",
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
let pendingPlan = null; // plan the user clicked before sign-in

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
    const nextPlan = pendingPlan;
    pendingPlan = null;
    if (nextPlan) openCheckout(nextPlan);
    else renderLogin();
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
    const mine = myOrders().slice().reverse();
    const mineHtml = mine.length
      ? `<div class="my-orders">
          <div class="co-label">My challenges</div>
          ${mine
            .map(
              (o) => `<button type="button" class="my-order" data-order="${esc(o.id)}">
                <span><strong>${esc(o.plan)} · ${esc(o.challengeFull)}</strong><small>${esc(o.id)} · ${money(o.total)}</small></span>
                <span class="status ${esc(o.status)}">${STATUS_LABEL[o.status] || esc(o.status)}</span>
              </button>`
            )
            .join("")}
        </div>`
      : "";
    loginBody.innerHTML = `
      <div class="login-head">
        <span class="login-avatar">${
          session.picture ? `<img src="${esc(session.picture)}" alt="" referrerpolicy="no-referrer" />` : esc(initial)
        }</span>
        <h3 id="loginTitle">${esc(session.name)}</h3>
        <p>${esc(session.email)}</p>
      </div>
      <p class="login-note">You are signed in with Google. Your name and email are filled in when you start a challenge.</p>
      ${mineHtml}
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
function openLogin(notice) {
  closeCheckout();
  $("#navLinks").classList.remove("open");
  loginNotice = typeof notice === "string" ? notice : "";
  loginModal.classList.add("open");
  loginModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderLogin();
}
function closeLogin() {
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  pendingPlan = null;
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
$("#navAccount").addEventListener("click", () => openLogin());

/* ============================================================
   CHALLENGE FLOW
   Details -> mobile OTP -> payment + proof -> approval -> start
   ============================================================ */
const modal = $("#checkout");
const body = $("#checkoutBody");
const ORDERS_KEY = "avfunded_orders";
const OTP_TTL = 10 * 60 * 1000; // OTP code is valid for 10 minutes
const STATUS_LABEL = {
  pending: "Pending approval",
  approved: "Approved",
  rejected: "Not approved",
  active: "Active",
};

let co = null; // current checkout wizard or order view

/* ---------- Saved orders (in this browser) ---------- */
function loadOrders() {
  try {
    const list = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    return Array.isArray(list) ? list : [];
  } catch (e) {
    return [];
  }
}
function saveOrders(list) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}
function findOrder(id) {
  return loadOrders().find((o) => o.id === id) || null;
}
function updateOrder(id, patch) {
  const list = loadOrders();
  const o = list.find((x) => x.id === id);
  if (!o) return null;
  Object.assign(o, patch, { updatedAt: Date.now() });
  saveOrders(list);
  return o;
}
function myOrders() {
  if (!session) return [];
  const email = String(session.email).toLowerCase();
  return loadOrders().filter((o) => String(o.email).toLowerCase() === email);
}
function newOrderId() {
  return "AV-" + Date.now().toString(36).toUpperCase().slice(-5) + "-" + Math.floor(100 + Math.random() * 900);
}

/* ---------- Copy helpers ---------- */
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

/* ---------- Payment proof image: shrink and store as JPEG data URL ---------- */
function compressImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) return reject(new Error("type"));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("read"));
      img.onload = () => {
        try {
          const max = 1200;
          const scale = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(img.width * scale));
          c.height = Math.max(1, Math.round(img.height * scale));
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.8));
        } catch (e) {
          reject(new Error("read"));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

/* ---------- Wizard helpers ---------- */
function coChallenge() {
  return CONFIG.challenges[co.challenge];
}
function coTotals() {
  const fee = CONFIG.challenges[co.challenge].prices[co.size.id];
  const discount = co.promo ? Math.round(fee * co.promo.percent) / 100 : 0;
  return { fee, discount, total: fee - discount };
}
function coHead(step, title, sub) {
  return `
    <div class="co-head">
      <span class="co-step">${esc(step)}</span>
      <h3 id="checkoutTitle">${esc(title)}</h3>
      <p class="mono co-plan">${esc(sub)}</p>
    </div>`;
}

function renderCheckout() {
  if (!co) return;
  if (co.orderId) {
    const order = findOrder(co.orderId);
    if (order) { renderOrderView(order); return; }
    co.orderId = null;
  }
  if (co.step === 2) renderOtpStep();
  else if (co.step === 3) renderPayStep();
  else renderDetailsStep();
}

/* ---------- Step 1: personal details ---------- */
function renderDetailsStep() {
  const ch = coChallenge();
  const { total } = coTotals();
  body.innerHTML = `
    ${coHead("Step 1 of 3 · Your details", "Tell us about you", `${CONFIG.brand} · ${money(co.size.amount)} · ${ch.full} · ${money(total)}`)}
    <form id="detailsForm" novalidate>
      <label class="field">
        <span>Full name</span>
        <input id="dName" type="text" autocomplete="name" value="${esc(co.name)}" />
      </label>
      <label class="field">
        <span>Email <em>from your Google account</em></span>
        <input id="dEmail" type="email" value="${esc(co.email)}" readonly />
      </label>
      <label class="field">
        <span>Mobile number</span>
        <input id="dMobile" type="tel" autocomplete="tel" inputmode="tel" placeholder="+91 98765 43210" value="${esc(co.mobile)}" />
      </label>
      <p class="promo-msg err" id="detailsMsg">${esc(co.formError || "")}</p>
      <button class="btn btn-primary btn-block" type="submit">Send OTP to my mobile</button>
    </form>
    <p class="checkout-foot">We use these details to open your account and to contact you about your challenge.</p>
  `;
  $("#detailsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#dName").value.trim();
    const mobile = $("#dMobile").value.trim();
    co.name = name;
    co.mobile = mobile;
    if (name.length < 2) {
      co.formError = "Enter your full name.";
      renderCheckout();
      return;
    }
    const digits = mobile.replace(/[^0-9]/g, "");
    if (!/^\+?[0-9 ]+$/.test(mobile) || digits.length < 8 || digits.length > 15) {
      co.formError = "Enter a valid mobile number with the country code. Example: +91 98765 43210.";
      renderCheckout();
      return;
    }
    co.formError = "";
    co.mobile = mobile.replace(/\s+/g, " ");
    co.step = 2;
    sendOtp();
    renderCheckout();
  });
}

/* ---------- Step 2: mobile OTP ---------- */
function sendOtp() {
  co.otpCode = String(Math.floor(100000 + Math.random() * 900000));
  co.otpSentAt = Date.now();
  co.otp = "";
  co.otpMsg = "";
  co.otpOk = "";
}

function verifyOtp() {
  const code = String(co.otp || "").trim();
  if (!/^[0-9]{6}$/.test(code)) { co.otpMsg = "Enter the 6-digit code."; renderCheckout(); return; }
  if (Date.now() - co.otpSentAt > OTP_TTL) { co.otpMsg = "This code expired. Send a new code."; renderCheckout(); return; }
  if (code !== co.otpCode) { co.otpMsg = "The code is not correct. Check the code and try again."; renderCheckout(); return; }
  co.otpVerified = true;
  co.otpMsg = "";
  co.otpOk = "";
  co.step = 3;
  renderCheckout();
}

function renderOtpStep() {
  const ch = coChallenge();
  body.innerHTML = `
    ${coHead("Step 2 of 3 · Verify mobile", "Enter the OTP code", `${CONFIG.brand} · ${money(co.size.amount)} · ${ch.full}`)}
    <p class="otp-sent">We sent a 6-digit code to <strong>${esc(co.mobile)}</strong>. <button type="button" class="link-btn" id="editMobile">Change number</button></p>
    <div class="otp-demo">
      <strong>Demo mode:</strong> SMS is not set up yet. Your code is <strong class="mono" id="otpCodeShown">${esc(co.otpCode)}</strong>.
    </div>
    <label class="field">
      <span>OTP code</span>
      <input id="otpInput" class="otp-input" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" value="${esc(co.otp)}" />
    </label>
    <p class="promo-msg ${co.otpMsg ? "err" : co.otpOk ? "ok" : ""}" id="otpMsg">${esc(co.otpMsg || co.otpOk || "")}</p>
    <button type="button" class="btn btn-primary btn-block" id="verifyOtp">Verify code</button>
    <button type="button" class="btn btn-ghost btn-block" id="resendOtp">Send a new code</button>
  `;
  const input = $("#otpInput");
  input.addEventListener("input", () => {
    input.value = input.value.replace(/[^0-9]/g, "").slice(0, 6);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); co.otp = input.value.trim(); verifyOtp(); }
  });
  $("#verifyOtp").addEventListener("click", () => { co.otp = input.value.trim(); verifyOtp(); });
  $("#resendOtp").addEventListener("click", () => {
    sendOtp();
    co.otpOk = "A new code is shown above.";
    renderCheckout();
  });
  $("#editMobile").addEventListener("click", () => {
    co.step = 1;
    co.otpVerified = false;
    renderCheckout();
  });
  input.focus();
}

/* ---------- Step 3: payment + proof upload ---------- */
function renderPayStep() {
  const ch = coChallenge();
  const w = CONFIG.wallets[co.coin];
  const isPlaceholder = w.address.startsWith("PUT_YOUR_");
  const { fee, discount, total } = coTotals();

  body.innerHTML = `
    ${coHead("Step 3 of 3 · Payment", "Pay the challenge fee", `${CONFIG.brand} · ${money(co.size.amount)} · ${ch.full}`)}

    <p class="co-account co-signed">${esc(co.name)} · ${esc(co.email)} · Mobile ${esc(co.mobile)} verified</p>

    <div class="co-summary">
      <div class="co-row"><span>Challenge fee</span><span>${money(fee)}</span></div>
      ${co.promo ? `<div class="co-row discount"><span>Promo ${esc(co.promo.code)} (−${co.promo.percent}%) <button type="button" class="link-btn" id="removePromo">Remove</button></span><span>−${money(discount)}</span></div>` : ""}
      <div class="co-row total"><span>Total due</span><strong>${money(total)}</strong></div>
    </div>

    <div class="promo-area">
      ${
        co.promo
          ? `<p class="promo-msg ok">Code ${esc(co.promo.code)} applied: ${co.promo.percent}% off.</p>`
          : `<div class="promo-row">
               <input type="text" id="promoInput" placeholder="Promo code" autocomplete="off" spellcheck="false" aria-label="Promo code" />
               <button type="button" id="promoApply" class="btn btn-ghost btn-sm">Apply</button>
             </div>
             <p class="promo-msg ${co.promoNote ? "err" : ""}" id="promoMsg">${esc(co.promoNote || "")}</p>`
      }
    </div>

    <div class="co-label">Pay with</div>
    <div class="coin-picker">
      ${Object.entries(CONFIG.wallets)
        .map(
          ([key, wal]) => `
          <button type="button" class="coin-opt ${key === co.coin ? "active" : ""}" data-coin="${key}">
            <strong>${esc(wal.symbol)}</strong><small>${esc(wal.network)}</small>
          </button>`
        )
        .join("")}
    </div>

    <div class="addr-box">
      <small>Send <strong>${money(total)}</strong> in ${esc(w.symbol)} on ${esc(w.network)} to:</small>
      <div class="addr-row">
        <span class="addr-value" id="addrValue">${esc(w.address)}</span>
        <button type="button" class="copy-btn" id="copyAddr">Copy</button>
      </div>
    </div>

    ${isPlaceholder ? '<p class="promo-msg err">Wallet address is not set yet. Add it in app.js before you take payments.</p>' : ""}

    <ol class="checkout-steps">
      <li>Copy the wallet address and send the total amount in ${esc(w.symbol)} on ${esc(w.network)}.</li>
      <li>Take a screenshot of the payment or keep your transaction receipt.</li>
      <li>Upload the image below and submit it for approval.</li>
    </ol>

    <div class="co-label">Payment proof</div>
    <div class="proof-box">
      ${co.proof ? `<img src="${co.proof}" alt="Payment proof preview" class="proof-preview" />` : ""}
      <input type="file" id="proofFile" accept="image/*" hidden />
      <button type="button" class="btn btn-ghost btn-block" id="proofBtn">${co.proof ? "Change image" : "Upload payment proof"}</button>
      <p class="proof-note">${
        co.proof
          ? "Payment proof added. Check that the image is clear, then submit."
          : "Upload a screenshot or photo of your payment (JPG or PNG)."
      }</p>
      <p class="promo-msg err" id="proofMsg">${esc(co.proofError || "")}</p>
    </div>

    <button type="button" class="btn btn-primary btn-block" id="submitOrder">Submit payment for approval</button>
    <p class="checkout-foot">Only send ${esc(w.symbol)} on ${esc(w.network)}. Crypto payments are final. The challenge fee is not a deposit. Need help? Email ${esc(CONFIG.email)}.</p>
  `;

  $("#copyAddr").addEventListener("click", (e) => copyText(w.address, e.currentTarget));
  $$(".coin-opt", body).forEach((b) =>
    b.addEventListener("click", () => {
      co.coin = b.dataset.coin;
      renderCheckout();
    })
  );

  const removePromo = $("#removePromo");
  if (removePromo) {
    removePromo.addEventListener("click", () => {
      co.promo = null;
      co.promoNote = "";
      renderCheckout();
    });
  }

  const applyBtn = $("#promoApply");
  if (applyBtn) {
    const input = $("#promoInput");
    const apply = () => {
      const code = input.value.trim().toUpperCase();
      if (!code) {
        co.promoNote = "Enter a promo code.";
        renderCheckout();
        return;
      }
      const promo = CONFIG.promos.find((x) => x.code.toUpperCase() === code);
      if (!promo) {
        co.promoNote = "This code is not valid. Check the spelling.";
        renderCheckout();
        return;
      }
      co.promo = promo;
      co.promoNote = "";
      renderCheckout();
    };
    applyBtn.addEventListener("click", apply);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); apply(); }
    });
  }

  const fileInput = $("#proofFile");
  $("#proofBtn").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const f = fileInput.files && fileInput.files[0];
    if (!f) return;
    if (f.size > 12 * 1024 * 1024) {
      co.proofError = "This image is too large. Use an image under 12 MB.";
      renderCheckout();
      return;
    }
    co.proofError = "";
    try {
      co.proof = await compressImage(f);
    } catch (e) {
      co.proofError = "This file is not a valid image. Upload a JPG or PNG.";
    }
    renderCheckout();
  });

  $("#submitOrder").addEventListener("click", () => {
    if (isPlaceholder) {
      co.proofError = "Wallet address is not set yet. Contact support.";
      renderCheckout();
      return;
    }
    if (!co.proof) {
      co.proofError = "Upload your payment proof first.";
      renderCheckout();
      return;
    }
    if (co.proof.length > 3 * 1024 * 1024) {
      co.proofError = "The proof image is too large. Use a smaller image.";
      renderCheckout();
      return;
    }
    const order = {
      id: co.retryId || newOrderId(),
      email: co.email,
      name: co.name,
      mobile: co.mobile,
      planId: co.size.id,
      plan: money(co.size.amount),
      challenge: co.challenge,
      challengeFull: ch.full,
      fee,
      discount,
      total,
      promo: co.promo ? co.promo.code : "",
      coin: co.coin,
      symbol: w.symbol,
      network: w.network,
      address: w.address,
      proof: co.proof,
      status: "pending",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const list = loadOrders();
    const old = list.findIndex((o) => o.id === order.id);
    if (old >= 0) {
      order.createdAt = list[old].createdAt || order.createdAt;
      list[old] = order;
    } else {
      list.push(order);
    }
    try {
      saveOrders(list);
    } catch (e) {
      co.proofError = "The browser could not save the image. Use a smaller image and try again.";
      renderCheckout();
      return;
    }
    co = { orderId: order.id };
    renderCheckout();
  });
}

/* ---------- Order status view ---------- */
function renderOrderView(order) {
  const titles = {
    pending: "Waiting for approval",
    approved: "Payment approved",
    rejected: "Payment not approved",
    active: "Challenge active",
  };
  let panel = "";
  let action = "";
  if (order.status === "approved") {
    panel = `<div class="co-status approved"><strong>Your payment is approved.</strong><p>You can now start your ${esc(order.challengeFull)} on the ${esc(order.plan)} account.</p></div>`;
    action = `<button type="button" class="btn btn-primary btn-block" id="startOrder">Start challenge →</button>`;
  } else if (order.status === "active") {
    panel = `<div class="co-status active"><strong>Your challenge is active.</strong><p>Trade on MT4 or MT5 with the rules of your plan. We will contact you at ${esc(order.email)} with your account details.</p></div>`;
  } else if (order.status === "rejected") {
    panel = `<div class="co-status rejected"><strong>We could not confirm this payment.</strong><p>Upload a clear payment proof (screenshot or receipt) and send it again.</p></div>`;
    action = `<button type="button" class="btn btn-primary btn-block" id="retryOrder">Upload a new proof</button>`;
  } else {
    panel = `<div class="co-status pending"><strong>We received your payment proof.</strong><p>Our team checks the payment. Your challenge unlocks when we approve it. Keep your order ID to check the status.</p></div>`;
    action = `<button type="button" class="btn btn-ghost btn-block" id="refreshOrder">Refresh status</button>`;
  }
  body.innerHTML = `
    <div class="co-head">
      <span class="co-step">Order ${esc(order.id)}</span>
      <h3 id="checkoutTitle">${esc(titles[order.status] || "Your challenge")}</h3>
      <p class="mono co-plan">${esc(order.plan)} · ${esc(order.challengeFull)}</p>
    </div>
    <div class="co-summary">
      <div class="co-row"><span>Amount</span><span>${money(order.total)} in ${esc(order.symbol)} on ${esc(order.network)}</span></div>
      ${order.promo ? `<div class="co-row discount"><span>Promo ${esc(order.promo)}</span><span>−${money(order.discount)}</span></div>` : ""}
      <div class="co-row"><span>Your details</span><span>${esc(order.name)} · ${esc(order.mobile)}</span></div>
      <div class="co-row"><span>Status</span><strong class="status ${esc(order.status)}">${STATUS_LABEL[order.status] || esc(order.status)}</strong></div>
    </div>
    ${panel}
    ${action}
    <p class="checkout-foot">Need help? Email ${esc(CONFIG.email)} and give order ID ${esc(order.id)}.</p>
  `;
  const refresh = $("#refreshOrder");
  if (refresh) refresh.addEventListener("click", () => renderCheckout());
  const start = $("#startOrder");
  if (start) {
    start.addEventListener("click", () => {
      updateOrder(order.id, { status: "active", startedAt: Date.now() });
      renderCheckout();
    });
  }
  const retry = $("#retryOrder");
  if (retry) retry.addEventListener("click", () => retryOrder(order));
}

function retryOrder(order) {
  const size = CONFIG.sizes.find((s) => s.id === order.planId) || CONFIG.sizes[0];
  const promo = CONFIG.promos.find((p) => p.code.toUpperCase() === String(order.promo || "").toUpperCase()) || null;
  const coin = CONFIG.wallets[order.coin] ? order.coin : "USDT_TRC20";
  co = {
    size,
    challenge: CONFIG.challenges[order.challenge] ? order.challenge : activeChallenge,
    coin,
    promo,
    promoNote: "",
    step: 3,
    otpVerified: true,
    name: order.name,
    email: order.email,
    mobile: order.mobile,
    proof: null,
    proofError: "",
    formError: "",
    retryId: order.id,
  };
  renderCheckout();
}

/* ---------- Open / close ---------- */
function openCheckout(planId) {
  const s = CONFIG.sizes.find((x) => x.id === planId);
  if (!s) return;
  if (!session) {
    pendingPlan = planId;
    openLogin("Sign in with Google first. Then you can start your challenge.");
    return;
  }
  co = {
    size: s,
    challenge: activeChallenge,
    coin: "USDT_TRC20",
    promo: null,
    promoNote: "",
    step: 1,
    name: session.name || "",
    email: session.email || "",
    mobile: "",
    otpVerified: false,
    otpCode: "",
    otpSentAt: 0,
    otp: "",
    otpMsg: "",
    otpOk: "",
    proof: null,
    proofError: "",
    formError: "",
    retryId: null,
  };
  renderCheckout();
  closeLogin();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function openOrder(id) {
  if (!findOrder(id)) return;
  closeLogin();
  co = { orderId: id };
  loginModal.classList.remove("open");
  loginModal.setAttribute("aria-hidden", "true");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderCheckout();
}
function closeCheckout() {
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  co = null;
  document.body.style.overflow = "";
}

/* ============================================================
   ADMIN — payment approval
   ============================================================ */
const adminModal = $("#adminModal");
const adminBody = $("#adminBody");
const ADMIN_KEY = "avfunded_admin_ok";
let adminMsg = "";

function adminUnlocked() {
  if (!CONFIG.adminPass || CONFIG.adminPass.startsWith("PUT_YOUR_")) return true;
  try { return sessionStorage.getItem(ADMIN_KEY) === "1"; } catch (e) { return false; }
}
function openAdmin() {
  closeCheckout();
  closeLogin();
  $(".modal.open")?.classList.remove("open");
  adminMsg = "";
  adminModal.classList.add("open");
  adminModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderAdmin();
}
function closeAdmin() {
  adminModal.classList.remove("open");
  adminModal.setAttribute("aria-hidden", "true");
  if (!modal.classList.contains("open") && !loginModal.classList.contains("open")) document.body.style.overflow = "";
}
function renderAdmin() {
  if (!adminUnlocked()) {
    adminBody.innerHTML = `
      <div class="co-head">
        <span class="co-step">Admin</span>
        <h3 id="adminTitle">Enter the admin passcode</h3>
        <p class="mono co-plan">Payment approval</p>
      </div>
      <form id="adminForm" novalidate>
        <label class="field"><span>Passcode</span><input id="adminPass" type="password" autocomplete="current-password" /></label>
        <p class="promo-msg err" id="adminMsg">${esc(adminMsg)}</p>
        <button class="btn btn-primary btn-block" type="submit">Open admin</button>
      </form>
      <p class="checkout-foot">This panel is for the ${esc(CONFIG.brand)} team. It shows the challenge orders saved in this browser.</p>
    `;
    $("#adminForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if ($("#adminPass").value === CONFIG.adminPass) {
        try { sessionStorage.setItem(ADMIN_KEY, "1"); } catch (err) {}
        adminMsg = "";
        renderAdmin();
      } else {
        adminMsg = "Wrong passcode. Try again.";
        renderAdmin();
      }
    });
    const inp = $("#adminPass");
    if (inp) inp.focus();
    return;
  }
  const orders = loadOrders().slice().reverse();
  const pending = orders.filter((o) => o.status === "pending").length;
  adminBody.innerHTML = `
    <div class="co-head admin-head">
      <span class="co-step">Admin · Payment approval</span>
      <h3 id="adminTitle">Challenge orders</h3>
      <p class="mono co-plan">${orders.length} order${orders.length === 1 ? "" : "s"} · ${pending} pending</p>
      <button type="button" class="link-btn admin-lock" id="adminLock">Lock</button>
    </div>
    ${
      orders.length === 0
        ? '<p class="login-note">No orders yet. New challenge payments show here.</p>'
        : orders
            .map(
              (o) => `
        <article class="admin-order">
          <div class="admin-order-top">
            <span class="mono">${esc(o.id)}</span>
            <span class="status ${esc(o.status)}">${STATUS_LABEL[o.status] || esc(o.status)}</span>
          </div>
          <div class="admin-meta">
            <div><small>Customer</small><strong>${esc(o.name)}</strong></div>
            <div><small>Email</small><strong>${esc(o.email)}</strong></div>
            <div><small>Mobile</small><strong>${esc(o.mobile)} (OTP verified)</strong></div>
            <div><small>Plan</small><strong>${esc(o.plan)} · ${esc(o.challengeFull)}</strong></div>
            <div><small>Total</small><strong>${money(o.total)} ${esc(o.symbol)} · ${esc(o.network)}</strong></div>
            <div><small>Date</small><strong>${esc(new Date(o.createdAt).toLocaleString())}</strong></div>
          </div>
          ${o.proof ? `<img src="${esc(o.proof)}" alt="Payment proof from ${esc(o.name)}" class="admin-proof" title="Click to enlarge" />` : ""}
          ${
            o.status === "pending"
              ? `<div class="admin-actions">
                   <button type="button" class="btn btn-primary btn-sm" data-approve="${esc(o.id)}">Approve payment</button>
                   <button type="button" class="btn btn-ghost btn-sm" data-reject="${esc(o.id)}">Reject</button>
                 </div>`
              : ""
          }
        </article>`
            )
            .join("")
    }
  `;
  $("#adminLock").addEventListener("click", () => {
    try { sessionStorage.removeItem(ADMIN_KEY); } catch (e) {}
    renderAdmin();
  });
  $$("[data-approve]", adminBody).forEach((b) =>
    b.addEventListener("click", () => {
      updateOrder(b.dataset.approve, { status: "approved" });
      renderAdmin();
    })
  );
  $$("[data-reject]", adminBody).forEach((b) =>
    b.addEventListener("click", () => {
      updateOrder(b.dataset.reject, { status: "rejected" });
      renderAdmin();
    })
  );
  $$(".admin-proof", adminBody).forEach((img) =>
    img.addEventListener("click", () => img.classList.toggle("zoom"))
  );
}
$("#footerAdmin").addEventListener("click", (e) => {
  e.preventDefault();
  openAdmin();
});

/* ---------- Global events ---------- */
document.addEventListener("click", (e) => {
  const planBtn = e.target.closest("[data-plan]");
  if (planBtn) openCheckout(planBtn.dataset.plan);
  const orderBtn = e.target.closest("[data-order]");
  if (orderBtn) openOrder(orderBtn.dataset.order);
  if (e.target.closest("[data-close]")) {
    closeCheckout();
    closeLogin();
    closeAdmin();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCheckout();
    closeLogin();
    closeAdmin();
  }
});
