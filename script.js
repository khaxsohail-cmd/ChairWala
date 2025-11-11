// Configuration
const BUSINESS_PHONE = "+9930440079"; // Edit to your phone
const CALL_NUMBER = "+919930440079"; // Edit to your phone

const DOMAIN = "https://khaxsohail-cmd.github.io/ChairWala";

const CONTACT_INFO = {
  address: "123, ChairWala Street, Business Park, City, State 000000",
  phone: "+91 9930440079",
  email: "khaxsohail@gmail.com",
};
// Contact form endpoint (Google Apps Script Web App URL or SheetDB API URL)
// Example for Apps Script: 'https://script.google.com/macros/s/AKfycbxxxx/exec'
// Example for SheetDB: 'https://sheetdb.io/api/v1/xxxx'
// const CONTACT_FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbw3gwEVV6-IddfrjFsmlSnIDOEuaqR5UWBSMhpHjmc9C7wfpHgHSdu1DVmi0noxHOEv7g/exec";

// Data: categories with static image paths
const CATEGORIES = [
  {
    name: "Executive Chairs",
    slug: "executive-chairs",
    img: "images/executive-chair.jpg",
  },
  {
    name: "Executive Mesh Chairs",
    slug: "executive-mesh-chairs",
    img: "images/executive-mesh-chair.jpg",
  },
  {
    name: "Visitors Chairs",
    slug: "visitors-chairs",
    img: "images/visitor-chair.jpg",
  },
  {
    name: "Workstation Chairs",
    slug: "workstation-chairs",
    img: "images/workstation-chair.avif",
  },
  {
    name: "Cafeteria Chairs",
    slug: "cafeteria-chairs",
    img: "images/cafeteria-chair.jpg",
  },
  {
    name: "Bar Stools",
    slug: "bar-stools",
    img: "images/bar-stool.jpg",
  },
  {
    name: "Dining Table",
    slug: "dining-table",
    img: "images/dining-table-chair.jpg",
  },
  {
    name: "Salon Chairs",
    slug: "salon-chairs",
    img: "images/salon-chair.jpg",
  },
  {
    name: "Office Chairs",
    slug: "office-chairs",
    img: "images/office-chair.jpg",
  },
  {
    name: "Boss Chairs",
    slug: "boss-chairs",
    img: "images/boss-chair.webp",
  },
  {
    name: "Lounge Chairs",
    slug: "lounge-chairs",
    img: "images/lounge-chair.jpg",
  },
  {
    name: "Silk Chairs",
    slug: "silk-chairs",
    img: "images/silk-chair.jpg",
  },
];

// Static images are now used directly in HTML - no dynamic loading needed


const PRODUCTS = [
  {
    id: "executive-chairs-1",
    name: "Executive Chair 1",
    category: "executive-chairs",
    images: [
      "images/executive-chair.jpg",
      "images/executive-chair-2.jpg",
      "images/executive-chair-3.jpg",
      "images/executive-chair-4.jpg"
    ],
    price: 12000
  },
  {
    id: "executive-chairs-2",
    name: "Executive Chair 2",
    category: "executive-chairs",
    images: [
      "images/executive-chair.jpg",
      "images/executive-chair-2.jpg",
      "images/executive-chair-3.jpg",
      "images/executive-chair-4.jpg"
    ],
    price: 12500
  },
  {
    id: "executive-chairs-3",
    name: "Executive Chair 3",
    category: "executive-chairs",
    images: [
      "images/executive-chair.jpg",
      "images/executive-chair-2.jpg",
      "images/executive-chair-3.jpg",
      "images/executive-chair-4.jpg"
    ],
    price: 13000
  },
  {
    id: "executive-chairs-4",
    name: "Executive Chair 4",
    category: "executive-chairs",
    images: [
      "images/executive-chair.jpg",
      "images/executive-chair-2.jpg",
      "images/executive-chair-3.jpg",
      "images/executive-chair-4.jpg"
    ],
    price: 13500
  },
  // Add more products as needed
];


// Add to Cart functionality
document.querySelectorAll('[data-id]').forEach(btn => {
  btn.addEventListener('click', function() {
    const productId = this.getAttribute('data-id');

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product exists
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update navbar count
    const countElem = document.getElementById("cartCount");
    if (countElem) countElem.textContent = cart.length;

    // Optional: Alert
    alert("Product added to cart!");
  });
});

function productHref(slug) {
  return `product-${slug}.html`;
}

// Cart functionality is now handled by cart.js
// These functions are kept for backward compatibility but will be overridden by cart.js

// WhatsApp helpers
function whatsappLink(text) {
  const encoded = encodeURIComponent(text);
  const phone = BUSINESS_PHONE.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encoded}`;
}

function setFloatingActions() {
  const wa = document.getElementById("waFloat");
  if (wa) {
    const phone = BUSINESS_PHONE.replace(/\D/g, "");
    wa.href = `https://wa.me/${phone}`;
    wa.innerHTML =
      '<i class="fa-brands fa-whatsapp" style="font-size:22px;color:white;"></i>';
  }
  const call = document.getElementById("callFloat");
  if (call) {
    call.href = `tel:${CALL_NUMBER}`;
    call.innerHTML =
      '<i class="fa-solid fa-phone" style="font-size:20px;color:white;"></i>';
  }
}

// Set top header actions (WhatsApp and Phone) across all pages
function setTopHeaderActions() {
  const twa = document.getElementById("topWA");
  if (twa) {
    const phone = BUSINESS_PHONE.replace(/\D/g, "");
    twa.href = `https://wa.me/${phone}`; // open WhatsApp chat
  }
  const tcall = document.getElementById("topCall");
  if (tcall) {
    tcall.href = `tel:${CALL_NUMBER}`; // open dialer
  }
}

// Ensure the top action buttons exist in pages that haven't been manually updated
function ensureTopHeaderActionsInMarkup() {
  const navInner = document.querySelector(".nav-inner");
  if (!navInner) return;
  const existing = document.getElementById("topWA");
  if (existing) return;
  const top = document.createElement("div");
  top.className = "top-actions";
  top.innerHTML = `
    <a id="topWA" class="wa" href="#" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
    <a id="topCall" class="call" href="#" aria-label="Call"><i class="fas fa-phone"></i></a>
  `;
  const cart = document.querySelector(".cart-link");
  if (cart && cart.parentElement === navInner) {
    navInner.insertBefore(top, cart);
  } else {
    navInner.appendChild(top);
  }
}

// Footer injection
function injectFooter() {
  const footer = document.getElementById("siteFooter");
  // Create footer element if missing so it's visible on all pages
  if (!footer) {
    const created = document.createElement("footer");
    created.id = "siteFooter";
    created.className = "site-footer";
    document.body.appendChild(created);
  }
  const footerEl = document.getElementById("siteFooter");

  // Quick Links
  const quickLinks = [
    { label: "Home", href: "index.html" },
    { label: "Product", href: "#" },
    { label: "About Us", href: "about.html" },
    { label: "Service", href: "service.html" },
    { label: "Contact", href: "contact.html" },
  ];
  const quickLinksHtml = quickLinks
    .map((l) => `<li><a href="${l.href}">${l.label}</a></li>`)
    .join("");

  // Categories (single list)
  const categoriesHtml = CATEGORIES.map(
    (c) => `<li><a href="${productHref(c.slug)}">${c.name}</a></li>`
  ).join("");

  // Contact Information
  const contactInfoHtml = `
    <ul class="list">
      <li class="muted"><i class="fas fa-map-marker-alt icon"></i>${CONTACT_INFO.address}</li>
      <li><i class="fas fa-phone icon"></i><a href="tel:${CALL_NUMBER}">${CONTACT_INFO.phone}</a></li>
      <li><i class="fas fa-envelope icon"></i><a href="mailto:${CONTACT_INFO.email}">${CONTACT_INFO.email}</a></li>
    </ul>`;

  // Semantic three columns: Quick Links, Categories, Contact Information
  // Split categories into two equal columns
  const mid = Math.ceil(CATEGORIES.length / 2);
  const col1 = CATEGORIES.slice(0, mid)
    .map((c) => `<li><a href="${productHref(c.slug)}">${c.name}</a></li>`)
    .join("");
  const col2 = CATEGORIES.slice(mid)
    .map((c) => `<li><a href="${productHref(c.slug)}">${c.name}</a></li>`)
    .join("");

  footerEl.innerHTML = `
    <div class="container footer-inner" role="contentinfo">
      <nav class="footer-col" aria-label="Quick Links">
        <h4>Quick Links</h4>
        <ul>
          ${quickLinksHtml}
        </ul>
      </nav>
      <nav class="footer-col categories" aria-label="Categories">
        <h4>Categories</h4>
        <div class="cat-columns">
          <ul>${col1}</ul>
          <ul>${col2}</ul>
        </div>
      </nav>
      <div class="footer-col">
        <h4>Contact Information</h4>
        <address>
          ${contactInfoHtml}
        </address>
      </div>
    </div>
    <div class="container footer-bottom">© ${new Date().getFullYear()} ChairWala</div>
  `;
}

// Footer safe-area padding: ensures floating icons are not overlapped by footer
function updateFooterSafeArea() {
  const footer = document.getElementById("siteFooter");
  const fa = document.querySelector(".floating-actions");
  if (!footer || !fa) return;
  // Height of icons column + 12px margin as per requirement
  const rect = fa.getBoundingClientRect();
  // Assume 12px gap around; if multiple icons, take total height
  // const safe = Math.ceil(rect.height + 12);
  // footer.style.setProperty('--footer-safe-bottom', safe + 'px');
}

function ensureFloatingActionsExist() {
  let root = document.querySelector(".floating-actions");
  if (!root) {
    root = document.createElement("div");
    root.className = "floating-actions";
    root.innerHTML = `
      <a id="waFloat" class="fab whatsapp" target="_blank" rel="noopener">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
      <a id="callFloat" class="fab call" aria-label="Call">
        <i class="fa-solid fa-phone"></i>
      </a>
    `;
    document.body.appendChild(root);
  }

  // Replace these with your actual numbers
  const BUSINESS_PHONE = "+919876543210";
  const CALL_NUMBER = "+919876543210";

  const wa = document.getElementById("waFloat");
  const call = document.getElementById("callFloat");

  if (wa) {
    const phone = BUSINESS_PHONE.replace(/\D/g, "");
    wa.href = `https://wa.me/${phone}`;
  }
  if (call) {
    call.href = `tel:${CALL_NUMBER}`;
  }
}

ensureFloatingActionsExist();

// Navbar
// Navbar
function initNavbar() {
  const list = document.getElementById("productDropdown");
  if (list) {
    // Render product dropdown as text-only links
    list.innerHTML = CATEGORIES.map(
      (c) => `<li><a href="${productHref(c.slug)}">${c.name}</a></li>`
    ).join("");
  }

  const hamburger = document.getElementById("hamburger");
  const menu = document.querySelector(".menu");
  if (hamburger && menu) {
    // Toggle full navigation on small screens
    hamburger.addEventListener("click", () => {
      menu.classList.toggle("open");
    });
  }

  // Mobile: open/close dropdown on tap without blocking links
  const productLi = document.querySelector(".has-dropdown");
  if (productLi) {
    const productLink = productLi.querySelector("a");
    productLink.addEventListener("click", (e) => {
      if (window.innerWidth <= 640) {
        // Agar user toggle karna chahta hai, dropdown ke liye preventDefault
        if (!productLi.classList.contains("open")) {
          e.preventDefault(); // Pehli click pe sirf open/close
          productLi.classList.add("open");
        } 
        // Agar dropdown already open, link follow kare
        else {
          productLi.classList.remove("open");
        }
      }
    });
  }
}


// Cart functionality is now handled by cart.js
// These functions are kept for backward compatibility but will be overridden by cart.js

// Ensure icon library (Font Awesome) is available on all pages
function ensureIconLibrary() {
  const existing = document.querySelector("link[data-fa]");
  if (existing) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  // Use Font Awesome 6.5.0 as standard across the site
  link.href =
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css";
  link.setAttribute("data-fa", "true");
  document.head.appendChild(link);
}

// Simple Slider Logic
function initSlider() {
  const slides = document.querySelectorAll('.slide');
  const indicators = document.querySelectorAll('.indicator');
  const prevBtn = document.getElementById('slidePrev');
  const nextBtn = document.getElementById('slideNext');
  const slidesContainer = document.getElementById('slides');
  
  if (!slides.length || !slidesContainer) return;
  
  let currentSlide = 0;
  const totalSlides = slides.length;
  
  function updateSlider() {
    // Update slide position
    slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update active states
    slides.forEach((slide, index) => {
      slide.classList.toggle('active', index === currentSlide);
    });
    
    indicators.forEach((indicator, index) => {
      indicator.classList.toggle('active', index === currentSlide);
    });
  }
  
  function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
  }
  
  function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
  }
  
  function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlider();
  }
  
  // Event listeners
  if (nextBtn) nextBtn.addEventListener('click', nextSlide);
  if (prevBtn) prevBtn.addEventListener('click', prevSlide);
  
  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToSlide(index));
  });
  
  // Auto-play (optional - uncomment if desired)
  // setInterval(nextSlide, 5000);
}

// Category grid (Home)
function initCategoryGrid() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  // Home page: keep original grid/photo design; show name on hover only
  grid.innerHTML = CATEGORIES.map((c) => {
    return `
      <div class="card hover-card" style="position:relative; overflow:hidden;">
        <a href="${productHref(c.slug)}"><img src="${c.img}" alt="${
      c.name
    }" loading="lazy" width="900" height="600" /></a>
        <div class="hover-name"><a href="${productHref(c.slug)}">${
      c.name
    }</a></div>
      </div>
    `;
  }).join("");
}

// Product page logic - now handled by static HTML
function initProductPage() {
  // Product pages now use static HTML with proper images
  // No dynamic generation needed
}

// Cart page logic is now handled by cart.js

// // Contact page logic
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const status = document.getElementById("contactStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      if (!CONTACT_FORM_ENDPOINT)
        throw new Error("Missing CONTACT_FORM_ENDPOINT");

      // ✅ send as FormData instead of JSON — Google Sheet will accept properly
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        body: new URLSearchParams(payload), // convert to form-urlencoded
      });

      if (!res.ok) throw new Error("Network error");

      if (status)
        status.textContent = "✅ Thank you! We will get back to you soon.";
      form.reset();
    } catch (err) {
      console.error(err);
      if (status)
        status.textContent = "❌ Submission failed. Please try again.";
    }
  });
}



 
  // Replace with your deployed Google Apps Script Web App URL

  const CONTACT_FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbzJ1Iq-PRYlAthQbo-xhAJ81DnBx7G99M4j-t2kne--Mt5fldI1q0U8p8RudGwIwrOp/exec"; // Replace with your actual exec URL


// Initialize common on every page
document.addEventListener("DOMContentLoaded", () => {
  ensureIconLibrary();
  // Remove any previously injected top header actions to keep only bottom-right floating buttons
  const existingTop = document.querySelector(".top-actions");
  existingTop && existingTop.remove();
  ensureFloatingActionsExist();
  initNavbar();
  setFloatingActions();
  // Top header actions intentionally skipped per latest requirements
  initSlider();
  initCategoryGrid();
  initProductPage();
  initContactPage();
  injectFooter();
  updateFooterSafeArea();
  window.addEventListener("resize", updateFooterSafeArea);
  window.addEventListener("orientationchange", updateFooterSafeArea);
});







document.addEventListener('DOMContentLoaded', () => {
  // Apna WhatsApp number daalo (without + sign)
  const whatsappNumber = "919930440079";

  // Har product card ke Order Now button pe click event lagao
  document.querySelectorAll('.product-card').forEach(card => {
    const img = card.querySelector('img');
    const name = img.alt || "Product";
    const whatsappBtn = card.querySelector('.btn-whatsapp');

    if (!whatsappBtn) return;

    whatsappBtn.addEventListener('click', (e) => {
      e.preventDefault();

      // WhatsApp message text
      const message = `Hello! I would like to order this product:\n\n🪑 *${name}*\n📸 Image: ${DOMAIN}/${encodeURIComponent(img.getAttribute('src'))}`;

      // WhatsApp link
      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

      // Open WhatsApp in new tab
      window.open(url, '_blank');
    });
  });
});


document.querySelectorAll('[data-id],[data-add-cart]').forEach(btn => {
  btn.addEventListener('click', function() {
    const productId = this.getAttribute('data-id') || this.getAttribute('data-add-cart');

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product exists
    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: productId, qty: 1 });
    }

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update navbar count
    const countElem = document.getElementById("cartCount");
    if (countElem) countElem.textContent = cart.length;

    alert("Product added to cart!");
  });
});


// ✅ Always show correct cart count on every page
document.addEventListener("DOMContentLoaded", () => {
  const countElem = document.getElementById("cartCount");
  if (countElem) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    countElem.textContent = cart.length;
  }
});
