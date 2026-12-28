const CATS = ["Home", "Slot", "Casino", "Arcade", "Event"];
const games = [
  {
    id: 1,
    name: "Mahjong Ways",
    brand: "PG Soft",
    cat: "Slot",
    price: 10000,
    img: "https://i1.sndcdn.com/artworks-8TJDqKd1SdpsgIrb-YETiGw-t1080x1080.jpg",
  },
  {
    id: 2,
    name: "Spaceman",
    brand: "Pragmatic",
    cat: "Casino",
    price: 10000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqSwFuiDDVAgCLzC4K3yXMN0ydi_YoHHOdwMuIIYZsZZcblo1NO15fqt4&s=10",
  },
  {
    id: 3,
    name: "Arcade Game 1",
    brand: "Langkah",
    cat: "Arcade",
    price: 10000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqSwFuiDDVAgCLzC4K3yXMN0ydi_YoHHOdwMuIIYZsZZcblo1NO15fqt4&s=10",
  },
  {
    id: 4,
    name: "Special Event",
    brand: "Langkah",
    cat: "Event",
    price: 10000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqSwFuiDDVAgCLzC4K3yXMN0ydi_YoHHOdwMuIIYZsZZcblo1NO15fqt4&s=10",
  },
  {
    id: 5,
    name: "Slot Gacor 2",
    brand: "Langkah",
    cat: "Slot",
    price: 10000,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqSwFuiDDVAgCLzC4K3yXMN0ydi_YoHHOdwMuIIYZsZZcblo1NO15fqt4&s=10",
  },
];

const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

let activeCat = "Home",
  query = "";
let cart = JSON.parse(localStorage.getItem("cart") || "[]");

function renderNav() {
  $("#navCats").innerHTML = CATS.map(
    (c) =>
      `<button class="${
        c === activeCat ? "on" : ""
      }" data-cat="${c}">${c}</button>`
  ).join("");
}

function renderGrid() {
  const list = games.filter(
    (p) =>
      (activeCat === "Home" ||
        p.cat.toLowerCase() === activeCat.toLowerCase()) &&
      p.name.toLowerCase().includes(query)
  );
  $("#catTitle").textContent = activeCat === "Home" ? "Terlaris" : activeCat;
  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list
    .map(
      (p) => `<article class="card">
        <div class="thumb" style="padding: 0; overflow: hidden;">
          <img 
            src="${p.img}" 
            alt="${p.name}" 
            style="width: 100%; height: 100%; object-fit: cover; display: block;" 
          />
        </div>
        <div class="info">
          <span class="brand">${p.brand}</span>
          <span class="name">${p.name}</span>
          <span class="price">${rp(p.price)}</span>
        </div>
        <button class="add" data-add="${p.id}">+ Keranjang</button>
      </article>`
    )
    .join("");
}

/* Cart */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  $("#cartCount").textContent = cart.reduce((s, i) => s + i.q, 0);
  $("#cartItems").innerHTML = cart.length
    ? cart
        .map((i) => {
          const p = games.find((x) => x.id === i.id);
          if (!p) return "";
          return `<div class="ci">
            <img src="${p.img}" alt="${
            p.name
          }" style="width: 48px; height: 48px; object-fit: cover; border-radius: 6px;" />
            <div class="t"><b>${p.name}</b>${rp(p.price)}
              <div class="qty"><button data-dec="${p.id}">−</button><span>${
            i.q
          }</span><button data-inc="${p.id}">+</button></div>
            </div>
            <button class="rm" data-rm="${p.id}">🗑</button>
          </div>`;
        })
        .join("")
    : '<p class="empty">Keranjang masih kosong.</p>';
  const total = cart.reduce((s, i) => {
    const p = games.find((x) => x.id === i.id);
    return s + (p ? p.price * i.q : 0);
  }, 0);
  $("#cartTotal").textContent = rp(total);
}

function addToCart(id) {
  const it = cart.find((i) => i.id === id);
  it ? it.q++ : cart.push({ id, q: 1 });
  saveCart();
  toast("Ditambahkan ke keranjang ✔");
}

function toggleCart(open) {
  $("#drawer").classList.toggle("on", open);
  $("#overlay").classList.toggle("on", open);
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("on"), 1800);
}

/* Modal */
function setTab(tab) {
  $$(".tabs button").forEach((b) =>
    b.classList.toggle("on", b.dataset.tab === tab)
  );
  $("#fName").hidden = tab !== "register";
  $("#authSubmit").textContent = tab === "register" ? "Daftar" : "Masuk";
}

function openModal(tab) {
  setTab(tab);
  $("#modal").classList.add("on");
}

/* Slider */
let si = 0,
  timer;
const N = 3;
function go(i) {
  si = (i + N) % N;
  $("#slides").style.transform = `translateX(-${si * 100}%)`;
  $$("#dots i").forEach((d, k) => d.classList.toggle("on", k === si));
}

function autoplay() {
  clearInterval(timer);
  timer = setInterval(() => go(si + 1), 4500);
}

/* Events */
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,a");
  if (!t) return;
  if (t.dataset.cat) {
    activeCat = t.dataset.cat;
    renderNav();
    renderGrid();
  }
  if (t.dataset.add) addToCart(+t.dataset.add);
  if (t.dataset.inc) {
    cart.find((i) => i.id == t.dataset.inc).q++;
    saveCart();
  }
  if (t.dataset.dec) {
    const i = cart.find((i) => i.id == t.dataset.dec);
    if (--i.q <= 0) cart = cart.filter((x) => x !== i);
    saveCart();
  }
  if (t.dataset.rm) {
    cart = cart.filter((i) => i.id != t.dataset.rm);
    saveCart();
  }
  if (t.dataset.open) {
    e.preventDefault();
    openModal(t.dataset.open);
  }
  if (t.dataset.tab) setTab(t.dataset.tab);
});

$("#cartBtn").onclick = () => toggleCart(true);
$("#cartBtn2").onclick = (e) => {
  e.preventDefault();
  toggleCart(true);
};
$("#closeCart").onclick = $("#overlay").onclick = () => toggleCart(false);
$("#closeModal").onclick = () => $("#modal").classList.remove("on");
$("#modal").onclick = (e) => {
  if (e.target.id === "modal") $("#modal").classList.remove("on");
};
$("#authForm").onsubmit = (e) => {
  e.preventDefault();
  $("#modal").classList.remove("on");
  toast("Berhasil! (demo, belum terhubung backend)");
};
$("#checkout").onclick = () => {
  if (!cart.length) return toast("Keranjang masih kosong");
  toast("Checkout demo — hubungkan ke backend nanti");
};
$("#searchForm").onsubmit = (e) => {
  e.preventDefault();
  query = $("#searchInput").value.trim().toLowerCase();
  renderGrid();
  $("#games").scrollIntoView();
};
$("#next").onclick = () => {
  go(si + 1);
  autoplay();
};
$("#prev").onclick = () => {
  go(si - 1);
  autoplay();
};
$("#dots").innerHTML = "<i></i><i></i><i></i>";
$$("#dots i").forEach(
  (d, k) =>
    (d.onclick = () => {
      go(k);
      autoplay();
    })
);

renderNav();
renderGrid();
renderCart();
go(0);
autoplay();
