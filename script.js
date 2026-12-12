// IMPORTANT: Replace this with your shop's WhatsApp number.
// Use country code + mobile number, digits only. Example: 918084475820
const WHATSAPP_NUMBER = "918084475820";

const products = [
  {id:1,name:"Double Door Refrigerator",category:"cooling",price:28990,badge:"HOME ESSENTIAL",desc:"Spacious everyday food storage",image:"https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=85"},
  {id:2,name:"Single Door Refrigerator",category:"cooling",price:15490,badge:"COMPACT PICK",desc:"Practical cooling for smaller spaces",image:"https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=800&q=85"},
  {id:3,name:"Front Load Washing Machine",category:"laundry",price:32990,badge:"POPULAR",desc:"Convenient laundry care at home",image:"https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=85"},
 
  
  {id:6,name:"LED Smart Television",category:"television",price:24990,badge:"ENTERTAINMENT",desc:"A bigger screen for movie nights",image:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=85"},
  {id:7,name:"Ceiling Fan",category:"fans",price:2290,badge:"DAILY ESSENTIAL",desc:"A practical choice for your rooms",image:"https://images.unsplash.com/photo-1618941716939-553df3c6c278?auto=format&fit=crop&w=800&q=85"},
  {id:8,name:"Table Fan",category:"fans",price:1490,badge:"COMPACT",desc:"Portable air circulation",image:"https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=800&q=85"},
  {id:9,name:"LED Ceiling Light",category:"lighting",price:1290,badge:"BRIGHT IDEAS",desc:"Clean modern lighting for interiors",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
  {id:10,name:"Decorative Pendant Light",category:"lighting",price:2490,badge:"HOME STYLE",desc:"A warm finishing touch for rooms",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
  {id:11,name:"Mixer Grinder",category:"kitchen",price:2790,badge:"KITCHEN HELPER",desc:"Useful for everyday food preparation",image:"https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=800&q=85"},
  {id:12,name:"Microwave Oven",category:"kitchen",price:6990,badge:"QUICK COOKING",desc:"Convenient heating and cooking",image:"https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=800&q=85"},
  {id:13,name:"Electric Iron",category:"laundry",price:990,badge:"EVERYDAY USE",desc:"A neat finish for your clothes",image:"https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=800&q=85"},
  
  {id:15,name:"LED Bulb Pack",category:"lighting",price:399,badge:"VALUE PACK",desc:"Energy-saving everyday lighting",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"},
  {id:16,name:"Electrical Switch & Socket Set",category:"electrical",price:550,badge:"HOME ELECTRICAL",desc:"Essential fittings for your home",image:"https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=800&q=85"},
  {id:17,name:"Extension Board",category:"electrical",price:650,badge:"USEFUL ACCESSORY",desc:"Extra outlets for everyday devices",image:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=85"},
   
];

const $ = id => document.getElementById(id);
const money = n => "₹" + Number(n).toLocaleString("en-IN");

let cart = JSON.parse(localStorage.getItem("sabirHomeCart") || "[]");
let category = "all";
let search = "";

function renderProducts() {
  const found = products.filter(p =>
    (category === "all" || p.category === category) &&
    (p.name + " " + p.desc + " " + p.category).toLowerCase().includes(search)
  );

  $("empty").hidden = found.length > 0;

  $("products").innerHTML = found.map(p => `
    <article class="product">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
          onerror="this.onerror=null;this.src='https://placehold.co/800x600/eaf1f7/18334f?text=Sabir+Electronics'">
        <span class="badge">${p.badge}</span>
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="product-bottom">
          <b class="price">${money(p.price)}</b>
          <button class="add" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function persist() {
  localStorage.setItem("sabirHomeCart", JSON.stringify(cart));
  renderCart();
}

function add(id) {
  const item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({id, qty:1});
  }

  persist();
  toast("Added to your cart");
}

function quantity(id, change) {
  const item = cart.find(x => x.id === id);
  if (!item) return;

  item.qty += change;

  if (item.qty < 1) {
    cart = cart.filter(x => x.id !== id);
  }

  persist();
}

function remove(id) {
  cart = cart.filter(x => x.id !== id);
  persist();
}

function renderCart() {
  const count = cart.reduce((s, x) => s + x.qty, 0);

  const total = cart.reduce((s, x) => {
    const p = products.find(y => y.id === x.id);
    return s + (p ? p.price * x.qty : 0);
  }, 0);

  $("cartCount").textContent = count;
  $("drawerCount").textContent = `(${count})`;
  $("cartTotal").textContent = money(total);

  if (!cart.length) {
    $("cartItems").innerHTML = `
      <div class="cart-empty">
        <span>🛒</span>
        <h3>Your cart is empty</h3>
        <p>Add a few things for your home.</p>
      </div>
    `;
    return;
  }

  $("cartItems").innerHTML = cart.map(x => {
    const p = products.find(y => y.id === x.id);
    if (!p) return "";

    return `
      <div class="cart-row">
        <img src="${p.image}" alt="${p.name}"
          onerror="this.src='https://placehold.co/100x100/eaf1f7/18334f?text=SE'">
        <div>
          <h4>${p.name}</h4>
          <small>${money(p.price)}</small>
          <div class="qty">
            <button data-qty="${p.id}" data-change="-1">−</button>
            <span>${x.qty}</span>
            <button data-qty="${p.id}" data-change="1">+</button>
          </div>
        </div>
        <button class="remove" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button>
      </div>
    `;
  }).join("");
}

function openCart() {
  $("drawer").classList.add("open");
  $("overlay").classList.add("open");
  $("drawer").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  $("drawer").classList.remove("open");
  $("overlay").classList.remove("open");
  $("drawer").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2300);
}

function numberReady() {
  return WHATSAPP_NUMBER &&
    WHATSAPP_NUMBER !== "918084475820" &&
    WHATSAPP_NUMBER.replace(/\D/g, "").length >= 10;
}

function whatsapp(message) {
  if (!numberReady()) {
    toast("Add your shop WhatsApp number in script.js first");
    return;
  }

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER.replace(/\D/g, "") +
    "?text=" + encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer"
  );
}

function checkout() {
  if (!cart.length) {
    toast("Your cart is empty");
    return;
  }

  const lines = cart.map(x => {
    const p = products.find(y => y.id === x.id);
    return p ? `• ${p.name} x ${x.qty} — ${money(p.price * x.qty)}` : "";
  }).filter(Boolean);

  const total = cart.reduce((s, x) => {
    return s + products.find(y => y.id === x.id).price * x.qty;
  }, 0);

  whatsapp(
    `Hello Sabir Electronics! I would like to enquire about / order these items:

${lines.join("\n")}

Estimated total: ${money(total)}

Please confirm availability, final price and delivery/pickup details.

Name:
Address (if delivery):`
  );
}

// Add products to cart
$("products").addEventListener("click", e => {
  const b = e.target.closest("[data-add]");
  if (b) add(Number(b.dataset.add));
});

// Change quantity or remove products
$("cartItems").addEventListener("click", e => {
  const q = e.target.closest("[data-qty]");
  const r = e.target.closest("[data-remove]");

  if (q) {
    quantity(Number(q.dataset.qty), Number(q.dataset.change));
  }

  if (r) {
    remove(Number(r.dataset.remove));
  }
});

// Product category filters
$("filters").addEventListener("click", e => {
  const b = e.target.closest("[data-filter]");
  if (!b) return;

  category = b.dataset.filter;

  document.querySelectorAll(".filter").forEach(x => {
    x.classList.toggle("active", x === b);
  });

  renderProducts();
});

// Product search
$("searchInput").addEventListener("input", e => {
  search = e.target.value.trim().toLowerCase();
  renderProducts();
});

// Category cards
document.querySelectorAll("[data-jump]").forEach(b => {
  b.addEventListener("click", () => {
    category = b.dataset.jump;

    $("shop").scrollIntoView({behavior:"smooth"});

    document.querySelectorAll(".filter").forEach(x => {
      x.classList.toggle("active", x.dataset.filter === category);
    });

    renderProducts();
  });
});

// Cart buttons
$("openCart").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("continue").addEventListener("click", closeCart);
$("overlay").addEventListener("click", closeCart);
$("checkout").addEventListener("click", checkout);

// Mobile menu
$("menuBtn").addEventListener("click", () => {
  $("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("click", () => {
    $("nav").classList.remove("open");
  });
});

// Footer year
$("year").textContent = new Date().getFullYear();

// WhatsApp contact buttons
const hello = "Hello Sabir Electronics! I have a question about your home appliances and electrical products.";

["floatingWhatsApp", "contactWhatsApp"].forEach(id => {
  $(id).addEventListener("click", e => {
    e.preventDefault();
    whatsapp(hello);
  });
});

// Load website
renderProducts();
renderCart();