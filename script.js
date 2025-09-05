// Global variables
let cartCount = 0;
let currentSlide = 0;
let isAutoSliding = false;
let autoSlideInterval;

// DOM elements
const cartCountElement = document.getElementById("cartCount");
const productsGrid = document.getElementById("productsGrid");
const loadingOverlay = document.getElementById("loadingOverlay");
const mobileToggle = document.getElementById("mobileToggle");
const navbar = document.querySelector(".navbar");

// Initialize the website
document.addEventListener("DOMContentLoaded", function () {
  initializeEventListeners();
  initializeAnimations();
  startAutoSlide();
  updateCarouselButtons();

  // Hide loading overlay after a short delay
  setTimeout(() => {
    loadingOverlay.classList.remove("active");
  }, 500);
});

// Initialize all event listeners
function initializeEventListeners() {
  // Add to cart functionality
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  addToCartButtons.forEach((button) => {
    button.addEventListener("click", handleAddToCart);
  });

  // Search functionality
  const searchInput = document.getElementById("searchInput");
  const searchIcon = document.getElementById("searchIcon");

  searchIcon.addEventListener("click", handleSearch);
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  });

  // Navigation functionality
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", handleNavigation);
  });

  // Mobile menu toggle
  mobileToggle.addEventListener("click", toggleMobileMenu);

  // Carousel controls
  document
    .getElementById("prevBtn")
    .addEventListener("click", () => slideProducts("prev"));
  document
    .getElementById("nextBtn")
    .addEventListener("click", () => slideProducts("next"));

  // Product buttons
  document.querySelectorAll(".product-button").forEach((button) => {
    button.addEventListener("click", handleProductButton);
  });

  // CTA button
  document
    .getElementById("shopNowBtn")
    .addEventListener("click", handleShopNow);

  // Our Story button
  const ourStoryBtn = document.getElementById("ourStoryBtn");
  if (ourStoryBtn) {
    ourStoryBtn.addEventListener("click", handleOurStory);
  }

  // Login button
  document.getElementById("loginBtn").addEventListener("click", handleLogin);

  // Cart button
  document.getElementById("cartBtn").addEventListener("click", handleCartClick);

  // Chat widget
  document
    .getElementById("chatWidget")
    .addEventListener("click", handleChatClick);

  // Social media links
  document
    .querySelectorAll(".social-link, .footer-social-link, .footer-social-icon")
    .forEach((link) => {
      link.addEventListener("click", handleSocialClick);
    });

  // Blog read more links
  document.querySelectorAll(".read-more").forEach((link) => {
    link.addEventListener("click", handleBlogReadMore);
  });

  // Footer links
  document.querySelectorAll(".footer-section a").forEach((link) => {
    link.addEventListener("click", handleFooterLink);
  });

  // Logo click
  document.querySelector(".logo").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Footer logo click
  const footerLogo = document.querySelector(".footer-logo");
  if (footerLogo) {
    footerLogo.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Pause auto-slide on hover
  const popularSection = document.querySelector(".popular-section");
  popularSection.addEventListener("mouseenter", pauseAutoSlide);
  popularSection.addEventListener("mouseleave", resumeAutoSlide);
}

// Add to cart handler
function handleAddToCart(event) {
  const button = event.target;
  const productName = button.getAttribute("data-name");
  const productPrice = button.getAttribute("data-price");

  // Show loading state
  showLoading();

  setTimeout(() => {
    cartCount++;
    updateCartCount();

    // Visual feedback
    button.classList.add("added");
    button.textContent = "Added to Cart!";
    button.style.background = "#8B7355";
    button.style.color = "white";
    button.style.borderColor = "#8B7355";

    // Reset button after delay
    setTimeout(() => {
      button.classList.remove("added");
      button.textContent = "Add to Cart";
      button.style.background = "transparent";
      button.style.color = "#333";
      button.style.borderColor = "#333";
    }, 2000);

    hideLoading();

    // Show success message
    showNotification(`${productName} added to cart!`, "success");
  }, 800);
}

// Update cart count with animation
function updateCartCount() {
  cartCountElement.textContent = cartCount;
  cartCountElement.style.animation = "pulse 0.5s ease-in-out";
  setTimeout(() => {
    cartCountElement.style.animation = "";
  }, 500);
}

// Search handler
function handleSearch() {
  const searchTerm = document.getElementById("searchInput").value.trim();
  if (searchTerm) {
    showLoading();
    setTimeout(() => {
      hideLoading();
      showNotification(`Searching for: "${searchTerm}"`, "info");
      // Implement actual search functionality here
    }, 1000);
  }
}

// Navigation handler
function handleNavigation(event) {
  event.preventDefault();
  const targetId = event.target.getAttribute("href").substring(1);
  const targetSection = document.getElementById(targetId);

  if (targetSection) {
    const headerHeight = document.querySelector(".header").offsetHeight;
    const targetPosition = targetSection.offsetTop - headerHeight - 20;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }

  // Close mobile menu if open
  if (navbar.classList.contains("mobile-open")) {
    toggleMobileMenu();
  }
}

// Mobile menu toggle
function toggleMobileMenu() {
  navbar.classList.toggle("mobile-open");
  const icon = mobileToggle.querySelector("i");

  if (navbar.classList.contains("mobile-open")) {
    icon.className = "fas fa-times";
  } else {
    icon.className = "fas fa-bars";
  }
}

// FIXED Product carousel functionality
function slideProducts(direction) {
  const productCards = document.querySelectorAll(".product-card");
  const cardWidth = 325; // card width (300px) + gap (25px)
  const visibleCards = getVisibleCards();
  const maxSlides = Math.max(0, productCards.length - visibleCards);

  if (direction === "next" && currentSlide < maxSlides) {
    currentSlide++;
  } else if (direction === "prev" && currentSlide > 0) {
    currentSlide--;
  } else if (direction === "next" && currentSlide >= maxSlides) {
    currentSlide = 0; // Loop back to start
  }

  const translateX = -currentSlide * cardWidth;
  productsGrid.style.transform = `translateX(${translateX}px)`;

  // Update button states
  updateCarouselButtons();
}

// Get number of visible cards based on screen width
function getVisibleCards() {
  const containerWidth = document.querySelector(
    ".products-container"
  ).offsetWidth;
  const cardWidth = 325; // card width + gap
  return Math.floor(containerWidth / cardWidth);
}

// Update carousel button states
function updateCarouselButtons() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const productCards = document.querySelectorAll(".product-card");
  const visibleCards = getVisibleCards();
  const maxSlides = Math.max(0, productCards.length - visibleCards);

  // Update button states
  if (currentSlide === 0) {
    prevBtn.style.opacity = "0.5";
    prevBtn.disabled = true;
  } else {
    prevBtn.style.opacity = "1";
    prevBtn.disabled = false;
  }

  if (currentSlide >= maxSlides) {
    nextBtn.style.opacity = "0.5";
    nextBtn.disabled = true;
  } else {
    nextBtn.style.opacity = "1";
    nextBtn.disabled = false;
  }
}
