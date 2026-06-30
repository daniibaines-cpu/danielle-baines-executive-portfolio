import { portfolioData } from "./data.js";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const iconArrow = `
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;

const profile = portfolioData.profile;

$("[data-profile-name]").textContent = profile.name;
$("[data-profile-role]").textContent = profile.role;
$("[data-profile-tagline]").textContent = profile.tagline;
$("[data-profile-location]").textContent = profile.location;
$("[data-profile-summary]").textContent = profile.summary;
$("[data-email-text]").textContent = profile.email;
$("[data-year]").textContent = new Date().getFullYear();

$$("[data-email-link]").forEach((link) => {
  link.href = `mailto:${profile.email}`;
});

$$("[data-linkedin-link]").forEach((link) => {
  link.href = profile.linkedin;
});

const metricsRoot = $("[data-metrics]");
metricsRoot.innerHTML = portfolioData.metrics
  .map(
    (metric) => `
      <div class="metric reveal">
        <strong>${escapeHtml(metric.value)}</strong>
        <span>${escapeHtml(metric.label)}</span>
      </div>`
  )
  .join("");

const capabilitiesRoot = $("[data-capabilities]");
capabilitiesRoot.innerHTML = portfolioData.capabilities
  .map(
    (capability, index) => `
      <article class="capability-card reveal">
        <span class="capability-number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(capability.title)}</h3>
        <p>${escapeHtml(capability.text)}</p>
      </article>`
  )
  .join("");

const experienceRoot = $("[data-experience]");
experienceRoot.innerHTML = portfolioData.experience
  .map(
    (item) => `
      <article class="timeline-item reveal">
        <div class="timeline-period">${escapeHtml(item.period)}</div>
        <div class="timeline-content">
          <h3>${escapeHtml(item.role)}</h3>
          <strong>${escapeHtml(item.company)}</strong>
          <p>${escapeHtml(item.text)}</p>
        </div>
      </article>`
  )
  .join("");

const toolsRoot = $("[data-tools]");
toolsRoot.innerHTML = portfolioData.tools
  .map((tool) => `<span class="tool">${escapeHtml(tool)}</span>`)
  .join("");

const projectGrid = $("[data-project-grid]");
projectGrid.innerHTML = portfolioData.projects
  .map(
    (project) => `
      <article class="project-card reveal">
        <div class="project-card-media">
          <img src="${escapeHtml(project.hero)}" alt="${escapeHtml(project.client)} project evidence" loading="lazy">
        </div>
        <div class="project-card-body">
          <p class="eyebrow">${escapeHtml(project.eyebrow)}</p>
          <h3>${escapeHtml(project.client)}</h3>
          <p>${escapeHtml(project.title)}</p>
          <div class="project-card-footer">
            <div class="project-tags">
              ${project.tags.slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <button class="project-open" type="button" data-project="${escapeHtml(project.slug)}" aria-label="Open ${escapeHtml(project.client)} case study">↗</button>
          </div>
        </div>
      </article>`
  )
  .join("");

const projectDialog = $("[data-project-dialog]");
const projectDialogContent = $("[data-dialog-content]");
const projectDialogClose = $("[data-dialog-close]");

let activeGallery = [];
let activeGalleryIndex = 0;

function renderProject(project) {
  const metrics = project.metrics
    .map(
      (metric) => `
        <div class="case-metric">
          <strong>${escapeHtml(metric.value)}</strong>
          <span>${escapeHtml(metric.label)}</span>
        </div>`
    )
    .join("");

  const approach = project.approach
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const outcomes = project.outcomes
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const gallery = project.images
    .map(
      (image, index) => `
        <button class="gallery-button" type="button" data-gallery-index="${index}" aria-label="View ${escapeHtml(project.client)} image ${index + 1}">
          <img src="${escapeHtml(image)}" alt="${escapeHtml(project.client)} project evidence ${index + 1}" loading="lazy">
        </button>`
    )
    .join("");

  projectDialogContent.innerHTML = `
    <section class="case-hero">
      <img src="${escapeHtml(project.hero)}" alt="${escapeHtml(project.client)} project hero">
      <div class="case-hero-copy">
        <p class="eyebrow">${escapeHtml(project.eyebrow)}</p>
        <h2>${escapeHtml(project.client)}</h2>
        <p>${escapeHtml(project.title)}</p>
      </div>
    </section>
    <div class="case-body">
      <div class="case-metrics">${metrics}</div>

      <section class="case-section">
        <h3>Executive overview</h3>
        <p>${escapeHtml(project.summary)}</p>
      </section>

      <section class="case-section">
        <h3>Business challenge</h3>
        <p>${escapeHtml(project.challenge)}</p>
      </section>

      <section class="case-section">
        <h3>Leadership and delivery</h3>
        <ul>${approach}</ul>
      </section>

      <section class="case-section">
        <h3>Stakeholder leadership</h3>
        <p>${escapeHtml(project.leadership)}</p>
      </section>

      <section class="case-section">
        <h3>Outcomes</h3>
        <ul>${outcomes}</ul>
      </section>

      <div class="case-gallery" aria-label="${escapeHtml(project.client)} project gallery">
        ${gallery}
      </div>
    </div>`;

  activeGallery = project.images;
  activeGalleryIndex = 0;
  projectDialog.showModal();
  document.body.classList.add("dialog-open");

  $$("[data-gallery-index]", projectDialogContent).forEach((button) => {
    button.addEventListener("click", () => {
      activeGalleryIndex = Number(button.dataset.galleryIndex);
      openLightbox(project.client);
    });
  });
}

$$("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = portfolioData.projects.find((item) => item.slug === button.dataset.project);
    if (project) renderProject(project);
  });
});

function closeProjectDialog() {
  projectDialog.close();
  document.body.classList.remove("dialog-open");
}

projectDialogClose.addEventListener("click", closeProjectDialog);
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) closeProjectDialog();
});

const lightbox = $("[data-lightbox]");
const lightboxImage = $("[data-lightbox-image]");
const lightboxCaption = $("[data-lightbox-caption]");
const lightboxClose = $("[data-lightbox-close]");
const lightboxPrev = $("[data-lightbox-prev]");
const lightboxNext = $("[data-lightbox-next]");
let activeGalleryClient = "";

function updateLightbox() {
  const image = activeGallery[activeGalleryIndex];
  lightboxImage.src = image;
  lightboxImage.alt = `${activeGalleryClient} project evidence ${activeGalleryIndex + 1}`;
  lightboxCaption.textContent = `${activeGalleryClient} · Image ${activeGalleryIndex + 1} of ${activeGallery.length}`;
}

function openLightbox(client) {
  activeGalleryClient = client;
  updateLightbox();
  lightbox.showModal();
}

function closeLightbox() {
  lightbox.close();
}

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

lightboxPrev.addEventListener("click", () => {
  activeGalleryIndex = (activeGalleryIndex - 1 + activeGallery.length) % activeGallery.length;
  updateLightbox();
});

lightboxNext.addEventListener("click", () => {
  activeGalleryIndex = (activeGalleryIndex + 1) % activeGallery.length;
  updateLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.open && event.key === "ArrowLeft") lightboxPrev.click();
  if (lightbox.open && event.key === "ArrowRight") lightboxNext.click();
});

const navToggle = $("[data-nav-toggle]");
const nav = $("[data-nav]");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

$$("a", nav).forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const header = $("[data-header]");
const handleHeader = () => header.classList.toggle("scrolled", window.scrollY > 20);
handleHeader();
window.addEventListener("scroll", handleHeader, { passive: true });

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px" }
);

$$(".reveal").forEach((element) => observer.observe(element));

// Close open menus/dialogs safely when the viewport changes.
window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});
