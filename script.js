
/* ==============================
   MARY ROSE PORTFOLIO SCRIPT
================================ */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// AUTOMATIC FOOTER YEAR

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// PROFILE PHOTO CHECK

const profilePhoto = document.getElementById("profilePhoto");
const photoFallback = document.getElementById("photoFallback");

function showPhotoFallback() {
  profilePhoto.style.display = "none";
  photoFallback.hidden = false;

  console.warn(
    "Photo not found. Make sure maryrose.jpg is beside index.html."
  );
}

profilePhoto.addEventListener("error", showPhotoFallback);

profilePhoto.addEventListener("load", () => {
  profilePhoto.style.display = "block";
  photoFallback.hidden = true;
});

// CHECK IF THE IMAGE IS ALREADY LOADED OR FAILED

if (profilePhoto.complete) {
  if (profilePhoto.naturalWidth === 0) {
    showPhotoFallback();
  } else {
    photoFallback.hidden = true;
  }
}

// PERSONAL ABILITIES
// Add another ability by copying one object below.

const abilities = [
  {
    number: "01",
    title: "Problem-Solving Skills",
    points: [
      "Analyzing situations before making decisions.",
      "Finding possible solutions to different challenges.",
      "Learning from mistakes and improving my approach."
    ]
  },
  {
    number: "02",
    title: "Social and Interpersonal Skills",
    points: [
      "Building good relationships with other people.",
      "Respecting different ideas and opinions.",
      "Cooperating with classmates during group activities."
    ]
  },
  {
    number: "03",
    title: "Learning and Adaptability",
    points: [
      "Understanding new instructions and information.",
      "Adjusting to different situations and responsibilities.",
      "Being open to suggestions and constructive criticism."
    ]
  },
  {
    number: "04",
    title: "Personal Responsibility",
    points: [
      "Managing school-related tasks.",
      "Completing assigned activities.",
      "Practicing discipline and time management."
    ]
  }
];

const abilitiesGrid = document.getElementById("abilitiesGrid");

abilities.forEach(ability => {
  const card = document.createElement("article");
  card.className = "ability-card reveal";

  const number = document.createElement("span");
  number.className = "ability-number";
  number.textContent = ability.number;

  const title = document.createElement("h3");
  title.textContent = ability.title;

  const list = document.createElement("ul");

  ability.points.forEach(point => {
    const item = document.createElement("li");
    item.textContent = point;
    list.appendChild(item);
  });

  card.append(number, title, list);
  abilitiesGrid.appendChild(card);
});

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

// ACTIVE NAVIGATION WHILE SCROLLING

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
  let currentSection = "home";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 160;

    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );
  });
}

window.addEventListener("scroll", updateActiveNavigation);
updateActiveNavigation();
