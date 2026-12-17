// Feature 1: mobile navigation menu toggle
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
}

// Feature 2: light/dark theme toggle (preference is saved in this browser)
const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("mode-muse-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
    localStorage.setItem("mode-muse-theme", theme);
  });
}

// Feature 3: filter products by category on the Shop page
const categoryFilter = document.querySelector("#category-filter");
const productCards = document.querySelectorAll(".product-card");
const resultCount = document.querySelector("#result-count");

if (categoryFilter && productCards.length) {
  categoryFilter.addEventListener("change", () => {
    const selectedCategory = categoryFilter.value;
    let visibleCount = 0;

    productCards.forEach((card) => {
      const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !matches;
      if (matches) visibleCount++;
    });

    resultCount.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "piece" : "pieces"}`;
  });
}

// Feature 4: contact form validation
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#full-name");
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");
    const feedback = document.querySelector("#form-feedback");

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#email-error").textContent = "";
    document.querySelector("#message-error").textContent = "";
    feedback.textContent = "";

    let isValid = true;
    if (name.value.trim().length < 2) {
      document.querySelector("#name-error").textContent = "Please enter at least 2 characters.";
      isValid = false;
    }
    if (!email.validity.valid || email.value.trim() === "") {
      document.querySelector("#email-error").textContent = "Please enter a valid email address.";
      isValid = false;
    }
    if (message.value.trim().length < 10) {
      document.querySelector("#message-error").textContent = "Please enter at least 10 characters.";
      isValid = false;
    }

    if (isValid) {
      feedback.textContent = "Thank you! Your form passed validation (demo only).";
      contactForm.reset();
    }
  });
}
