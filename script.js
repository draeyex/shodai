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

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount += 1;
    document.getElementById("cartCount").textContent = cartCount;
    const productName = currentLanguage === "bn" ? button.dataset.product : button.dataset.productEn;
    showToast(currentLanguage === "bn"
      ? `${productName} সম্পর্কে জানতে যোগাযোগ করুন।`
      : `Contact us to order ${productName}.`);
    // Demo only: connect this button to a real cart/checkout backend later.
  });
});

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach(chip => chip.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none";
    });
  });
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
