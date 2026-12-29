/* ===== DATA ===== */
const MENU = [
  { key: "all", label: "Home", icon: "🏠" },
  { key: "Sneakers", label: "Sneakers", icon: "👟" },
  { key: "Running", label: "Running", icon: "🏃" },
  { key: "Casual", label: "Casual", icon: "🧦" },
  { key: "Formal", label: "Formal", icon: "👞" },
  { key: "Sandal", label: "Sandal", icon: "🩴" },
  { key: "promo", label: "Promosi", icon: "🎁" },
  { key: "voucher", label: "Voucher", icon: "🎟️" },
];
const PRODUCTS = [
  {
    id: 1,
    name: "Aero Runner X",
    brand: "Langkah",
    cat: "Running",
    price: 459000,
    old: 599000,
    hot: 1,
    c: ["#ff7a59", "#ffc371"],
  },
  {
    id: 2,
    name: "Urban Street Low",
    brand: "Langkah",
    cat: "Sneakers",
    price: 389000,
    old: 0,
    hot: 1,
    c: ["#4facfe", "#00f2fe"],
  },
  {
    id: 3,
    name: "Classic White 01",
    brand: "Basic Co",
    cat: "Sneakers",
    price: 329000,
    old: 420000,
    hot: 1,
    c: ["#e0e0e0", "#ffffff"],
  },
  {
    id: 4,
    name: "Cloud Walk Pro",
    brand: "Langkah",
    cat: "Running",
    price: 549000,
    old: 690000,
    hot: 0,
    c: ["#a18cd1", "#fbc2eb"],
  },
  {
    id: 5,
    name: "Daily Slip-On",
    brand: "Basic Co",
    cat: "Casual",
    price: 249000,
    old: 0,
    hot: 0,
    c: ["#84fab0", "#8fd3f4"],
  },
  {
    id: 6,
    name: "Oxford Executive",
    brand: "Gentry",
    cat: "Formal",
    price: 689000,
    old: 850000,
    hot: 1,
    c: ["#5b3a29", "#a0714f"],
  },
  {
    id: 7,
    name: "Derby Black Matte",
    brand: "Gentry",
    cat: "Formal",
    price: 629000,
    old: 0,
    hot: 0,
    c: ["#232526", "#555"],
  },
  {
    id: 8,
    name: "Trail Flex 2",
    brand: "Langkah",
    cat: "Running",
    price: 499000,
    old: 0,
    hot: 0,
    c: ["#11998e", "#38ef7d"],
  },
  {
    id: 9,
    name: "Canvas Hi-Top",
    brand: "Basic Co",
    cat: "Casual",
    price: 299000,
    old: 380000,
    hot: 1,
    c: ["#f7971e", "#ffd200"],
  },
  {
    id: 10,
    name: "Slide Comfort",
    brand: "Langkah",
    cat: "Sandal",
    price: 149000,
    old: 0,
    hot: 0,
    c: ["#667eea", "#764ba2"],
  },
  {
    id: 11,
    name: "Gunung Sandal Pro",
    brand: "Trekker",
    cat: "Sandal",
    price: 219000,
    old: 270000,
    hot: 0,
    c: ["#c31432", "#240b36"],
  },
  {
    id: 12,
    name: "Retro Court 88",
    brand: "Langkah",
    cat: "Sneakers",
    price: 419000,
    old: 520000,
    hot: 1,
    c: ["#ee0979", "#ff6a00"],
  },
];
const VOUCHERS = [
  { code: "LANGKAH10", desc: "Diskon 10% semua produk" },
  { code: "ONGKIRFREE", desc: "Gratis ongkir min. Rp500.000" },
  { code: "NEWMEMBER", desc: "Diskon Rp50.000 member baru" },
];
const PAY_BANK = [
  "BCA",
  "Mandiri",
  "BNI",
  "BRI",
  "Danamon",
  "BSI",
  "NEO",
  "JAGO",
  "SeaBank",
];
const PAY_EMONEY = ["AntarBank", "DANA", "OVO", "GOPAY", "LinkAja", "QRIS"];
const PAY_SHIP = ["JNE", "J&T", "SiCepat", "AnterAja", "Ninja", "POS"];

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const pad = (n) => String(n).padStart(2, "0");

function shoeSVG(c, id) {
  return `<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><path d="M6 48C6 38 14 34 22 34L40 30C46 22 56 20 62 26C70 34 88 34 104 42C114 46 116 52 114 58L6 58Z" fill="url(#g${id})"/><path d="M4 56H116V63C116 66 113 68 110 68H10C7 68 4 66 4 63Z" fill="#f4f4f4"/><path d="M44 34L52 40M52 30L60 38M60 28L68 36" stroke="#0004" stroke-width="2.5" stroke-linecap="round"/></svg>`;
}
function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("on"), 1800);
}

/* ===== NAV ===== */
let activeCat = "all";
function renderNav() {
  $("#desktopNav").innerHTML = MENU.map(
    (m) =>
      `<a href="#" class="desktop-nav-link ${
        m.key === activeCat ? "active" : ""
      }" data-nav="${m.key}"><i>${m.icon}</i><span>${m.label}</span></a>`
  ).join("");
  $("#lobbyMenu").innerHTML = MENU.map(
    (m) =>
      `<a href="#" class="lobby-menu ${
        m.key === activeCat ? "active" : ""
      }" data-nav="${m.key}"><i>${m.icon}</i><small>${m.label}</small></a>`
  ).join("");
  updateNavArrows();
}
function openPage(key) {
  if (key === "promo") {
    $("#flash").scrollIntoView({ behavior: "smooth" });
    return;
  }
  if (key === "voucher") {
    $("#voucher").scrollIntoView({ behavior: "smooth" });
    return;
  }
  activeCat = key;
  const home = key === "all";
  $("#homeView").hidden = !home;
  $("#catView").hidden = home;
  if (!home) {
    $("#catName").textContent = key;
    $("#catGrid").innerHTML = PRODUCTS.filter((p) => p.cat === key)
      .map(cardHTML)
      .join("");
  }
  renderNav();
  $("#content").scrollIntoView({ behavior: "smooth" });
}
const navEl = () => $("#desktopNav");
function updateNavArrows() {
  const n = navEl();
  if (!n) return;
  $("#navL").style.display = n.scrollLeft > 0 ? "flex" : "none";
  $("#navR").style.display =
    n.scrollLeft < n.scrollWidth - n.clientWidth - 1 ? "flex" : "none";
}
$("#desktopNav").addEventListener("scroll", updateNavArrows);
$("#desktopNav").addEventListener(
  "wheel",
  (e) => {
    if (e.deltaY) {
      e.preventDefault();
      e.currentTarget.scrollLeft += e.deltaY;
    }
  },
  { passive: false }
);
$("#navL").onclick = () => navEl().scrollBy({ left: -200, behavior: "smooth" });
$("#navR").onclick = () => navEl().scrollBy({ left: 200, behavior: "smooth" });
window.addEventListener("resize", updateNavArrows);

/* ===== PRODUCTS ===== */
function cardHTML(p) {
  const d = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  return `<div class="game-card"><div class="game-card-img-box" style="background:linear-gradient(135deg,${
    p.c[0]
  }22,transparent)">${p.hot ? '<span class="flag">HOT</span>' : ""}${
    d ? `<span class="flag disc">-${d}%</span>` : ""
  }${shoeSVG(
    p.c,
    "p" + p.id + Math.random().toString(36).slice(2, 5)
  )}</div><div class="pinfo"><div class="pbrand">${
    p.brand
  }</div><div class="pname">${p.name}</div><div><span class="pprice">${rp(
    p.price
  )}</span>${
    p.old ? `<span class="pold">${rp(p.old)}</span>` : ""
  }</div></div><button class="add" data-add="${
    p.id
  }">+ Keranjang</button></div>`;
}
function renderHome() {
  $("#rowHot").innerHTML = PRODUCTS.filter((p) => p.hot)
    .map(cardHTML)
    .join("");
  $("#rowSneakers").innerHTML = PRODUCTS.filter(
    (p) => p.cat === "Sneakers" || p.cat === "Casual"
  )
    .map(cardHTML)
    .join("");
}
/* scroll arrows + drag */
$$(".scroll-outer").forEach((o) => {
  const w = o.querySelector(".scroll-wrap"),
    l = o.querySelector(".l"),
    r = o.querySelector(".r");
  const upd = () => {
    l.style.display = w.scrollLeft > 0 ? "flex" : "none";
    r.style.display =
      w.scrollLeft < w.scrollWidth - w.clientWidth - 1 ? "flex" : "none";
    l.style.alignItems = r.style.alignItems = "center";
    l.style.justifyContent = r.style.justifyContent = "center";
  };
  l.onclick = () => w.scrollBy({ left: -180, behavior: "smooth" });
  r.onclick = () => w.scrollBy({ left: 180, behavior: "smooth" });
  w.addEventListener("scroll", upd);
  window.addEventListener("resize", upd);
  setTimeout(upd, 100);
  let down = false,
    sx,
    sl;
  w.addEventListener("mousedown", (e) => {
    down = true;
    sx = e.pageX;
    sl = w.scrollLeft;
  });
  ["mouseup", "mouseleave"].forEach((ev) =>
    w.addEventListener(ev, () => (down = false))
  );
  w.addEventListener("mousemove", (e) => {
    if (!down) return;
    e.preventDefault();
    w.scrollLeft = sl - (e.pageX - sx);
  });
});

/* ===== FLASH SLIDER ===== */
const FLASH = PRODUCTS.filter((p) => p.old);
let fi = 0;
const perView = () => (innerWidth <= 1000 ? 1 : 3);
function renderFlash() {
  $("#flashTrack").innerHTML = FLASH.map((p) => {
    const d = Math.round((1 - p.price / p.old) * 100);
    return `<div class="match-card-home"><div class="league-name">${p.cat.toUpperCase()}</div><div class="kickoff-time">Promo s/d 31 Desember 2026</div><div class="match-main-row"><div class="team-col">${shoeSVG(
      p.c,
      "f" + p.id
    )}</div><div class="score-col"><div class="score-value">-${d}%</div><a href="#" class="bet-btn" data-add="${
      p.id
    }">BELI SEKARANG</a></div><div class="team-col"><div class="team-name">${
      p.name
    }</div><div class="pprice">${rp(
      p.price
    )}</div></div></div><div class="match-odds-row"><span class="pold" style="margin:0">${rp(
      p.old
    )}</span></div></div>`;
  }).join("");
  const pages = Math.ceil(FLASH.length / perView());
  $("#fDots").innerHTML = Array.from({ length: pages }, () => "<i></i>").join(
    ""
  );
  $$("#fDots i").forEach(
    (d, k) =>
      (d.onclick = () => {
        fi = k;
        moveFlash();
        autoFlash();
      })
  );
  moveFlash();
}
function moveFlash() {
  const pv = perView(),
    pages = Math.ceil(FLASH.length / pv);
  fi = (fi + pages) % pages;
  const card = $("#flashTrack .match-card-home");
  const step = card
    ? card.getBoundingClientRect().width + (pv === 1 ? 0 : 8)
    : 0;
  $("#flashTrack").style.transform = `translateX(-${fi * pv * step}px)`;
  $$("#fDots i").forEach((d, k) => d.classList.toggle("on", k === fi));
}
let ft;
function autoFlash() {
  clearInterval(ft);
  ft = setInterval(() => {
    fi++;
    moveFlash();
  }, 4500);
}
$("#fPrev").onclick = () => {
  fi--;
  moveFlash();
  autoFlash();
};
$("#fNext").onclick = () => {
  fi++;
  moveFlash();
  autoFlash();
};
window.addEventListener("resize", renderFlash);

/* ===== BANNER ===== */
let bi = 0,
  bt;
const BN = 4;
$("#bannerDots").innerHTML = Array.from({ length: BN }, () => "<i></i>").join(
  ""
);
function goBanner(i) {
  bi = (i + BN) % BN;
  $("#bannerInner").style.transform = `translateX(-${bi * 100}%)`;
  $$("#bannerDots i").forEach((d, k) => d.classList.toggle("on", k === bi));
}
$$("#bannerDots i").forEach(
  (d, k) =>
    (d.onclick = () => {
      goBanner(k);
      autoBanner();
    })
);
function autoBanner() {
  clearInterval(bt);
  bt = setInterval(() => goBanner(bi + 1), 5000);
}

/* ===== CLOCK ===== */
const DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
  DS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
function clock() {
  const n = new Date(),
    m = innerWidth < 768;
  let t =
    (m ? DS : DAYS)[n.getDay()] +
    " " +
    pad(n.getDate()) +
    "/" +
    pad(n.getMonth() + 1) +
    "/" +
    n.getFullYear();
  if (!m)
    t +=
      " " +
      pad(n.getHours()) +
      ":" +
      pad(n.getMinutes()) +
      ":" +
      pad(n.getSeconds());
  $("#datetime").textContent = t;
}

/* ===== VOUCHER / PAYMENT ===== */
$("#voucherRow").innerHTML = VOUCHERS.map(
  (v) =>
    `<div class="vc"><div><b>${v.code}</b><small>${v.desc}</small></div><button data-copy="${v.code}">SALIN</button></div>`
).join("");
const payHTML = (a, c) =>
  a
    .map(
      (x) =>
        `<div class="tx-item"><div class="tx-head">${x}</div><div class="tx-bar ${c}"></div></div>`
    )
    .join("");
$("#payBank").innerHTML = payHTML(PAY_BANK, "g");
$("#payEmoney").innerHTML = payHTML(PAY_EMONEY, "b");
$("#payShip").innerHTML = payHTML(PAY_SHIP, "");

/* ===== CART ===== */
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
function renderCart() {
  const q = cart.reduce((s, i) => s + i.q, 0);
  $$(".cart-count").forEach((e) => (e.textContent = q));
  $("#cartItems").innerHTML = cart.length
    ? cart
        .map((i) => {
          const p = PRODUCTS.find((x) => x.id === i.id);
          return `<div class="ci">${shoeSVG(
            p.c,
            "c" + p.id
          )}<div class="t"><b>${p.name}</b>${rp(
            p.price
          )}<div class="qty"><button data-dec="${p.id}">−</button><span>${
            i.q
          }</span><button data-inc="${
            p.id
          }">+</button></div></div><button class="rm" data-rm="${
            p.id
          }">🗑</button></div>`;
        })
        .join("")
    : '<p class="empty">Keranjang masih kosong.</p>';
  $("#cartTotal").textContent = rp(
    cart.reduce(
      (s, i) => s + PRODUCTS.find((x) => x.id === i.id).price * i.q,
      0
    )
  );
}
function addToCart(id) {
  const it = cart.find((i) => i.id === id);
  it ? it.q++ : cart.push({ id, q: 1 });
  saveCart();
  toast("Ditambahkan ke keranjang ✔");
}
function toggleCart(o) {
  $("#drawer").classList.toggle("on", o);
  $("#overlay").classList.toggle("on", o);
}

/* ===== MODAL ===== */
function setTab(t) {
  $$(".tabs button").forEach((b) =>
    b.classList.toggle("on", b.dataset.tab === t)
  );
  $("#fName").hidden = t !== "register";
  $("#authSubmit").textContent = t === "register" ? "Daftar" : "Masuk";
}
function openModal(t) {
  setTab(t);
  $("#modal").classList.add("on");
}

/* ===== EVENTS ===== */
document.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-nav],[data-add],[data-inc],[data-dec],[data-rm],[data-open],[data-tab],[data-cart],[data-copy],[data-cms],[data-scroll]"
  );
  if (!t) return;
  const d = t.dataset;
  if (d.nav) {
    e.preventDefault();
    openPage(d.nav);
  }
  if (d.add) {
    e.preventDefault();
    addToCart(+d.add);
  }
  if (d.inc) {
    cart.find((i) => i.id == d.inc).q++;
    saveCart();
  }
  if (d.dec) {
    const i = cart.find((i) => i.id == d.dec);
    if (--i.q <= 0) cart = cart.filter((x) => x !== i);
    saveCart();
  }
  if (d.rm) {
    cart = cart.filter((i) => i.id != d.rm);
    saveCart();
  }
  if (d.open) {
    e.preventDefault();
    openModal(d.open);
  }
  if (d.tab) setTab(d.tab);
  if (t.hasAttribute("data-cart")) toggleCart(true);
  if (d.copy) {
    navigator.clipboard && navigator.clipboard.writeText(d.copy);
    toast("Kode " + d.copy + " disalin");
  }
  if (d.cms) {
    e.preventDefault();
    toast('Halaman "' + d.cms + '" belum dibuat');
  }
  if (t.hasAttribute("data-scroll")) {
    e.preventDefault();
    document
      .querySelector(t.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  }
});
$("#closeCart").onclick = $("#overlay").onclick = () => toggleCart(false);
$("#closeModal").onclick = () => $("#modal").classList.remove("on");
$("#modal").onclick = (e) => {
  if (e.target.id === "modal") $("#modal").classList.remove("on");
};
$("#authForm").onsubmit = (e) => {
  e.preventDefault();
  $("#modal").classList.remove("on");
  toast("Berhasil! (demo, belum ada backend)");
};
$("#checkout").onclick = () =>
  cart.length
    ? toast("Checkout demo — hubungkan ke backend nanti")
    : toast("Keranjang masih kosong");
["#desktopLogin", "#mLogin"].forEach(
  (s) =>
    ($(s).onsubmit = (e) => {
      e.preventDefault();
      toast("Login demo — belum terhubung backend");
    })
);
$("#chatToggle").onclick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  $("#chatDial").classList.toggle("open");
};
document.addEventListener("click", (e) => {
  if (!e.target.closest(".chat-dial-wrap"))
    $("#chatDial").classList.remove("open");
});
$("#livechatBtn").onclick = (e) => {
  e.preventDefault();
  toast("Livechat belum dihubungkan");
};
$("#csToggle").onclick = () => toast("Livechat belum dihubungkan");

/* ===== INIT ===== */
renderNav();
renderHome();
renderFlash();
renderCart();
goBanner(0);
autoBanner();
autoFlash();
clock();
setInterval(clock, 1000);
