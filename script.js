const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
const heroDots = Array.from(document.querySelectorAll(".dot"));
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

const galleryProducts = [
  {
    title: "Stojan na brýle",
    description:
      "Originální stojan z ručně opracovaného dřeva, který spojuje praktické využití s figurální řezbou a osobitým výrazem.",
    images: [
      { src: "assets/produkt-1.jpeg", alt: "Stojan na brýle z profilu" },
      { src: "assets/produkt-2.jpeg", alt: "Stojan na brýle z bočního pohledu" },
      { src: "assets/produkt-3.jpeg", alt: "Stojan na brýle z čelního pohledu" }
    ]
  },
  {
    title: "Autorský detail",
    description:
      "Ukázka autorského přístupu, kde i drobný užitkový předmět dokáže působit jako malá plastika s vlastním charakterem.",
    images: [
      { src: "assets/produkt-2.jpeg", alt: "Stojan s brýlemi z boku" },
      { src: "assets/produkt-3.jpeg", alt: "Stojan s brýlemi zepředu" },
      { src: "assets/produkt-1.jpeg", alt: "Samotný dřevěný stojan" }
    ]
  },
  {
    title: "Dárek s osobností",
    description:
      "Příklad předmětu, který zaujme jako originální dárek a zároveň zůstává praktický pro každodenní používání.",
    images: [
      { src: "assets/produkt-3.jpeg", alt: "Stojan s brýlemi z čelního pohledu" },
      { src: "assets/produkt-1.jpeg", alt: "Profil dřevěného stojanu" },
      { src: "assets/produkt-2.jpeg", alt: "Stojan s brýlemi z bočního pohledu" }
    ]
  }
];

let currentHeroIndex = 0;
let heroIntervalId = null;
let currentProductIndex = 0;
let currentImageIndex = 0;

const modal = document.getElementById("gallery-modal");
const modalMainImage = document.getElementById("modal-main-image");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalThumbs = document.getElementById("modal-thumbs");
const openLightboxButton = document.getElementById("open-lightbox");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

function applyNonBreakingSpaces(root = document.body) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }

      const parentTag = node.parentElement?.tagName;
      if (parentTag && ["SCRIPT", "STYLE", "NOSCRIPT", "IFRAME"].includes(parentTag)) {
        return NodeFilter.FILTER_REJECT;
      }

      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    node.nodeValue = node.nodeValue.replace(/(^|[\s\u00A0])([AaEeIiOoUuKkSsVvZz])\s+/g, "$1$2\u00A0");
  });
}

function setHeroSlide(index) {
  currentHeroIndex = index;
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === index);
  });
  heroDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === index);
  });
}

function startHeroSlider() {
  heroIntervalId = window.setInterval(() => {
    const nextIndex = (currentHeroIndex + 1) % heroSlides.length;
    setHeroSlide(nextIndex);
  }, 4200);
}

function resetHeroSlider() {
  if (heroIntervalId) {
    window.clearInterval(heroIntervalId);
  }
  startHeroSlider();
}

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    setHeroSlide(Number(dot.dataset.target));
    resetHeroSlider();
  });
});

function renderModalImage(productIndex, imageIndex) {
  const product = galleryProducts[productIndex];
  const image = product.images[imageIndex];

  currentProductIndex = productIndex;
  currentImageIndex = imageIndex;

  modalTitle.textContent = product.title;
  modalDescription.textContent = product.description;
  modalMainImage.src = image.src;
  modalMainImage.alt = image.alt;

  const thumbs = Array.from(modalThumbs.querySelectorAll(".modal-thumb"));
  thumbs.forEach((thumb, index) => {
    thumb.classList.toggle("is-active", index === imageIndex);
  });
}

function openModal(productIndex) {
  const product = galleryProducts[productIndex];

  modalThumbs.innerHTML = "";
  product.images.forEach((image, index) => {
    const thumb = document.createElement("button");
    thumb.className = "modal-thumb";
    thumb.type = "button";
    thumb.innerHTML = `<img src="${image.src}" alt="${image.alt}">`;
    thumb.addEventListener("click", () => renderModalImage(productIndex, index));
    modalThumbs.appendChild(thumb);
  });

  renderModalImage(productIndex, 0);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  if (!lightbox.classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
}

function renderLightbox() {
  const product = galleryProducts[currentProductIndex];
  const image = product.images[currentImageIndex];
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
}

function openLightbox() {
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");

  if (!modal.classList.contains("is-open")) {
    document.body.style.overflow = "";
  }
}

function stepLightbox(direction) {
  const product = galleryProducts[currentProductIndex];
  const total = product.images.length;
  currentImageIndex = (currentImageIndex + direction + total) % total;
  renderModalImage(currentProductIndex, currentImageIndex);
  renderLightbox();
}

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => openModal(Number(card.dataset.product)));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openModal(Number(card.dataset.product));
    }
  });
});

document.querySelectorAll("[data-close='modal']").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.querySelectorAll("[data-close='lightbox']").forEach((element) => {
  element.addEventListener("click", closeLightbox);
});

openLightboxButton.addEventListener("click", openLightbox);
lightboxPrev.addEventListener("click", () => stepLightbox(-1));
lightboxNext.addEventListener("click", () => stepLightbox(1));

menuToggle?.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  siteNav?.classList.toggle("is-open", !expanded);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (lightbox.classList.contains("is-open")) {
      closeLightbox();
      return;
    }

    if (modal.classList.contains("is-open")) {
      closeModal();
    }
  }

  if (lightbox.classList.contains("is-open")) {
    if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    }

    if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  }
});

setHeroSlide(0);
applyNonBreakingSpaces();
startHeroSlider();
