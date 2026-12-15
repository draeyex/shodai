const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const languageToggle = document.getElementById("languageToggle");
const toast = document.getElementById("toast");
let currentLanguage = "bn";
let cartCount = 0;
let toastTimer;

document.getElementById("year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "bn" ? "en" : "bn";
  document.documentElement.lang = currentLanguage;
  languageToggle.textContent = currentLanguage === "bn" ? "EN" : "বাংলা";

  document.querySelectorAll("[data-bn][data-en]").forEach(element => {
    element.innerHTML = element.dataset[currentLanguage];
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const mascotMessages = {
  bn: ["সদাইয়ে স্বাগতম! 🧺", "কেনাকাটার জন্য ধন্যবাদ! 🛒", "একটি নতুন পণ্য যোগ হলো! 🎉"],
  en: ["Welcome to Shodai! 🧺", "Thanks for shopping! 🛒", "New item added! 🎉"]
};
let messageIndex = 0;

function updateCart() {
  document.getElementById("cartCount").textContent = cartCount;
  document.getElementById("mascotCartCount").textContent = cartCount;
  const floating = document.getElementById("floatingMascot");
  floating.classList.remove("float-active");
  void floating.offsetWidth;
  floating.classList.add("float-active");
}

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount += 1;
    updateCart();
    const productName = currentLanguage === "bn" ? button.dataset.product : button.dataset.productEn;
    const message = mascotMessages[currentLanguage][messageIndex % mascotMessages[currentLanguage].length];
    messageIndex++;
    const bubble = document.querySelector(".mascot-bubble-small");
    if (bubble) {
      bubble.textContent = message;
      bubble.style.display = "block";
      setTimeout(() => { bubble.textContent = "সদাইয়ে স্বাগতম! 🧺"; }, 2600);
    }
    showToast(currentLanguage === "bn"
      ? `${productName} সম্পর্কে জানতে যোগাযোগ করুন।`
      : `Contact us to order ${productName}.`);
  });
});

function applyFilter(filter) {
  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle("active", card.dataset.filter === filter);
  });
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none";
  });
  const coming = document.querySelector(".coming-card");
  if (coming) coming.style.display = filter === "all" ? "" : "none";
}

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    const filter = card.dataset.filter;
    applyFilter(filter);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  });
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      card.click();
    }
  });
});

// Legacy filter chips (if any remain)
document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => applyFilter(button.dataset.filter));
});

// Smoothly highlight the current navigation section.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));
