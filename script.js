// Project data
const projects = [
  {
    id: 1,
    image: "./assets/projects/proj-1.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS", "HTML", "MongoDB"],
  },
  {
    id: 2,
    image: "./assets/projects/proj-2.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS"],
  },
  {
    id: 3,
    image: "./assets/projects/proj-3.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS", "HTML", "MongoDB"],
  },
  {
    id: 4,
    image: "./assets/projects/proj-4.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS", "HTML", "MongoDB"],
  },
  {
    id: 5,
    image: "./assets/projects/proj-5.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS", "HTML", "MongoDB"],
  },
  {
    id: 6,
    image: "./assets/projects/proj-6.png",
    title: "How To Make Flyer Design",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consec Adipiscing Elit Awd And Lorem Ipsum...",
    tags: ["Typescript", "ReactJs", "NextJs", "CSS", "HTML", "MongoDB"],
  },
];
// Testimonials data
const testimonials = [
  {
    title: "Great Quality!",
    content:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vitae Nulla Diam In Ac Dictum A Urna Viverra Morbi. Morbi Donec Amet....",
    name: "James Gouse",
    profession: "Graphic Designer",
    image: "./assets/recommendation/p1.png",
  },
  {
    title: "Amazing Work!",
    content:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vitae Nulla Diam In Ac Dictum A Urna Viverra Morbi. Morbi Donec Amet....",
    name: "Tiana Philips",
    profession: "Photographer",
    image: "./assets/recommendation/p2.png",
  },

  {
    title: "Great Quality!",
    content:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vitae Nulla Diam In Ac Dictum A Urna Viverra Morbi. Morbi Donec Amet....",
    name: "Talan Westervelt",
    profession: "Business Man",
    image: "./assets/recommendation/p3.png",
  },
  {
    title: "Great Quality!",
    content:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vitae Nulla Diam In Ac Dictum A Urna Viverra Morbi. Morbi Donec Amet....",
    name: "James Gouse",
    profession: "Graphic Designer",
    image: "./assets/recommendation/p1.png",
  },
  {
    title: "Amazing Work!",
    content:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Vitae Nulla Diam In Ac Dictum A Urna Viverra Morbi. Morbi Donec Amet....",
    name: "Tiana Philips",
    profession: "Photographer",
    image: "./assets/recommendation/p2.png",
  },
];
// Contact information data
const contactInfo = [
  {
    icon: "./assets/contact/c1.png",
    items: [
      { label: "Country:", value: "Bangladesh" },
      { label: "City:", value: "Dhaka" },
      { label: "Street:", value: "35 Vhatara, Badda" },
    ],
  },
  {
    icon: "./assets/contact/c2.png",
    items: [
      { label: "Email:", value: "Youremail@gmail.com" },
      { label: "Skype:", value: "@yourusername" },
      { label: "Telegram:", value: "@yourusername" },
    ],
  },
  {
    icon: "./assets/contact/c3.png",
    items: [
      { label: "Support Services:", value: "15369" },
      { label: "Office:", value: "+58 (021)356 587 235" },
      { label: "Personal:", value: "+58 (021)356 587 235" },
    ],
  },
];

// Initialize the application 
document.addEventListener("DOMContentLoaded", function () {
  initializeNavigation();
  renderProjects();
  renderTestimonials();
  renderContactCards();
  initializeContactForm();
  initializeScrollEffects();
  startAutoScroll();
  document.getElementById("pfx-prev-btn").addEventListener("click", () => {
    currentIndex =
      (currentIndex - 1 + testimonials.length) % testimonials.length;
    scrollToTestimonial(currentIndex);
  });
  document.getElementById("pfx-next-btn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    scrollToTestimonial(currentIndex);
  });
});
function initializeNavigation() {
  const navLinks = document.querySelectorAll(".pfx-nav-link");
  navLinks.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      navLinks.forEach((nav) => nav.classList.remove("pfx-active"));
      this.classList.add("pfx-active");
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 152;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });
}
function renderProjects() {
  const projectsGrid = document.getElementById("pfx-projects-grid");
  projects.forEach((project) => {
    const projectCard = document.createElement("div");
    projectCard.className = "pfx-project-card";
    projectCard.innerHTML = `
            <img src="${
              project.image
            }" alt="Project thumbnail" class="pfx-project-image">
            <div class="pfx-project-content">
                <h3 class="pfx-project-title">${project.title}</h3>
                <p class="pfx-project-description">${project.description}</p>
                <div class="pfx-project-tags">
                    ${project.tags
                      .map((tag) => `<span class="pfx-project-tag">${tag}</span>`)
                      .join("")}
                </div>
            </div>
        `;
    projectsGrid.appendChild(projectCard);
  });
}
function renderContactCards() {
  const contactCards = document.getElementById("pfx-contact-cards");
  contactInfo.forEach((card) => {
    const contactCard = document.createElement("div");
    contactCard.className = "pfx-contact-card";
    contactCard.innerHTML = `
            <div class="pfx-contact-icon">
                <img src="${card.icon}" alt="Contact icon">
            </div>
            ${card.items
              .map(
                (item) => `
                <div class="pfx-contact-item">
                    <span class="pfx-label">${item.label}</span>
                    <span class="pfx-value">${item.value}</span>
                </div>
            `
              )
              .join("")}
        `;

    contactCards.appendChild(contactCard);
  });
}
function initializeContactForm() {
  const form = document.getElementById("pfx-contact-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const formData = new FormData(form);
    const requiredFields = form.querySelectorAll("[required]");
    let isValid = true;
    requiredFields.forEach((field) => {
      if (!field.value.trim()) {
        field.style.borderColor = "#ff0000";
        isValid = false;
      } else {
        field.style.borderColor = "#ddd";
      }
    });

    if (isValid) {
      alert("Thank you for your message! I will get back to you soon.");
      form.reset();
    } else {
      alert("Please fill in all required fields.");
    }
  });
}
function initializeScrollEffects() {
  const hireBtn = document.querySelector(".pfx-hire-btn");
  hireBtn.addEventListener("click", function () {
    document.querySelector("#pfx-contact").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".pfx-nav-link");
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 200;
      const sectionHeight = section.clientHeight;
      if (
        window.pageYOffset >= sectionTop &&
        window.pageYOffset < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((item) => {
      item.classList.remove("pfx-active");
      if (item.getAttribute("href") === `#${current}`) {
        item.classList.add("pfx-active");
      }
    });
  });
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);
  const animatedElements = document.querySelectorAll(
    ".pfx-project-card, .pfx-testimonial-card, .pfx-contact-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}
document.addEventListener("DOMContentLoaded", function () {
  const projectCards = document.querySelectorAll(".pfx-project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
      this.style.boxShadow = "10px 10px 20px rgba(0, 0, 0, 0.15)";
    });
    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "5px 5px 10px rgba(0, 0, 0, 0.1)";
    });
  });
});
let currentIndex = 0;
function createTestimonialCard(t) {
  const card = document.createElement("div");
  card.className = "pfx-testimonial-card";
  card.innerHTML = `
    <div class="pfx-testimonial-rating">
      ${'<img src="./assets/recommendation/star.png" alt="Star">'.repeat(5)}
    </div>
    <h4 class="pfx-testimonial-title">${t.title}</h4>
    <p class="pfx-testimonial-content">${t.content}</p>
    <div class="pfx-testimonial-author">
      <img src="${t.image}" alt="${t.name}" class="pfx-author-avatar">
      <div class="pfx-author-info">
        <h4>${t.name}</h4>
        <p>${t.profession}</p>
      </div>
    </div>
  `;
  return card;
}
function renderTestimonials() {
  const carousel = document.getElementById("pfx-testimonials-carousel");
  const indicators = document.getElementById("pfx-carousel-indicators");
  carousel.innerHTML = "";
  indicators.innerHTML = "";
  testimonials.forEach((t, index) => {
    const card = createTestimonialCard(t);
    carousel.appendChild(card);
    const dot = document.createElement("span");
    dot.className = "pfx-indicator";
    if (index === 0) dot.classList.add("pfx-active");
    dot.addEventListener("click", () => scrollToTestimonial(index));
    indicators.appendChild(dot);
  });
  const clone = createTestimonialCard(testimonials[0]);
  carousel.appendChild(clone);
}
function scrollToTestimonial(index) {
  const carousel = document.getElementById("pfx-testimonials-carousel");
  const card = carousel.querySelector(".pfx-testimonial-card");
  const cardWidth = card.offsetWidth + 20;

  carousel.scrollTo({
    left: index * cardWidth,
    behavior: "smooth",
  });
  updateIndicators(index % testimonials.length);
  currentIndex = index;
}
function updateIndicators(index) {
  const indicators = document.querySelectorAll(".pfx-indicator");
  indicators.forEach((ind, i) => {
    ind.classList.toggle("pfx-active", i === index);
  });
}
function startAutoScroll() {
  setInterval(() => {
    currentIndex++;
    if (currentIndex > testimonials.length) {
      currentIndex = 0;
      const carousel = document.getElementById("pfx-testimonials-carousel");
      carousel.scrollTo({ left: 0, behavior: "auto" });
    }
    scrollToTestimonial(currentIndex);
  }, 5000);
}
function initializeScrollEffects() {
  const carousel = document.getElementById("pfx-testimonials-carousel");
  let wheelTimeout = null;
  carousel.addEventListener("wheel", (e) => {
    e.preventDefault();
    if (wheelTimeout) return;
    if (e.deltaY < 0 || e.deltaX < 0) {
      currentIndex =
        (currentIndex - 1 + testimonials.length) % testimonials.length;
    } else {
      currentIndex = (currentIndex + 1) % (testimonials.length + 1);
      if (currentIndex === testimonials.length) {
        setTimeout(() => {
          currentIndex = 0;
          const cardWidth =
            carousel.querySelector(".pfx-testimonial-card").offsetWidth + 20;
          carousel.scrollTo({ left: 0, behavior: "auto" });
          updateIndicators(currentIndex);
        }, 300);
      }
    }
    scrollToTestimonial(currentIndex);
    wheelTimeout = setTimeout(() => {
      wheelTimeout = null;
    }, 400);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  renderTestimonials();
  initializeScrollEffects();
  startAutoScroll();
});
const modal = document.getElementById("pfx-project-modal");
const modalBody = document.getElementById("pfx-modal-body");
const closeModalBtn = document.getElementById("pfx-close-modal");
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("pfx-project-modal");
  const modalBody = document.getElementById("pfx-modal-body");
  const closeModalBtn = document.getElementById("pfx-close-modal");
  const projectCards = document.querySelectorAll(".pfx-project-card");
  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const imgElement = card.querySelector("img");
      const imgSrc = imgElement ? imgElement.src : "";
      const title =
        card.querySelector(".pfx-project-title")?.innerText || "Project Title";
      const desc =
        card.querySelector(".pfx-project-description")?.innerText ||
        "Project description goes here.";
      modalBody.innerHTML = `
        <img src="${imgSrc}" alt="${title}" style="width: 100%; max-height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 1rem;">
        <h2>${title}</h2>
        <p style="font-size: 1rem; line-height: 1.6;">${desc}</p>`;
      modal.classList.remove("pfx-hidden");
      document.body.style.overflow = "hidden"; // prevent background scroll
    });
  });
  closeModalBtn.addEventListener("click", () => {
    modal.classList.add("pfx-hidden");
    document.body.style.overflow = "";
  });
});
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("pfx-hidden");
  document.body.classList.remove("pfx-modal-open");
});
document.addEventListener("DOMContentLoaded", function () {
  const menuBtn = document.getElementById("pfx-menu-btn");
  const navMenu = document.getElementById("pfx-nav-menu");
  menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("pfx-active");
  });
});
document.querySelectorAll(".pfx-nav-link").forEach(function (item) {
  item.addEventListener("click", function () {
    document.getElementById("pfx-nav-menu").classList.remove("pfx-active");
  });
});
