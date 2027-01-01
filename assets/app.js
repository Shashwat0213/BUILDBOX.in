
const projectGrid = document.getElementById("projectGrid");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const projectTotal = document.getElementById("projectTotal");
const filterButtons = document.querySelectorAll(".filter-btn");

let projects = [];
let activeFilter = "all";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

function safeUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url, window.location.href);
    return ["http:", "https:", "mailto:"].includes(parsed.protocol) ? parsed.href : "";
  } catch {
    return "";
  }
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-card-top";

  const icon = document.createElement("span");
  icon.className = "project-icon";
  icon.textContent = project.icon || "✦";

  const type = document.createElement("span");
  type.className = "project-type";
  type.textContent = project.categoryLabel || project.category || "Project";

  top.append(icon, type);

  const title = document.createElement("h3");
  title.textContent = project.name || "Untitled project";

  const description = document.createElement("p");
  description.textContent = project.description || "";

  const footer = document.createElement("div");
  footer.className = "project-card-footer";

  const websiteUrl = safeUrl(project.website);
  const githubUrl = safeUrl(project.github);

  if (websiteUrl) {
    const websiteLink = document.createElement("a");
    websiteLink.className = "project-link";
    websiteLink.href = websiteUrl;
    websiteLink.target = "_blank";
    websiteLink.rel = "noopener noreferrer";
    websiteLink.textContent = "Visit Project ↗";
    footer.appendChild(websiteLink);
  }

  if (githubUrl) {
    const githubLink = document.createElement("a");
    githubLink.className = "project-link";
    githubLink.href = githubUrl;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubLink.textContent = "GitHub ↗";
    footer.appendChild(githubLink);
  }

  if (!websiteUrl && !githubUrl) {
    const unavailable = document.createElement("span");
    unavailable.className = "project-link disabled";
    unavailable.textContent = "Link coming soon";
    footer.appendChild(unavailable);
  }

  card.append(top, title, description, footer);

  card.addEventListener("click", event => {
    if (event.target.closest("a")) return;
    openProjectDialog(project);
  });

  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `View details for ${project.name}`);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProjectDialog(project);
    }
  });

  return card;
}

function openProjectDialog(project) {
  const dialog = document.getElementById("projectDialog");
  const content = document.getElementById("dialogContent");
  content.replaceChildren();

  const category = document.createElement("div");
  category.className = "eyebrow";
  category.textContent = project.categoryLabel || project.category || "PROJECT";

  const heading = document.createElement("h2");
  heading.textContent = project.name || "Project";

  const description = document.createElement("p");
  description.textContent = project.details || project.description || "";

  const actions = document.createElement("div");
  actions.className = "dialog-actions";

  [
    ["website", "Open Project ↗"],
    ["github", "View GitHub ↗"],
    ["download", "Download ↗"]
  ].forEach(([key, label]) => {
    const url = safeUrl(project[key]);
    if (!url) return;

    const link = document.createElement("a");
    link.className = "btn btn-primary";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    actions.appendChild(link);
  });

  content.append(category, heading, description, actions);
  dialog.showModal();
}

document.getElementById("dialogClose").addEventListener("click", () => {
  document.getElementById("projectDialog").close();
});

document.getElementById("projectDialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) {
    event.currentTarget.close();
  }
});

function renderProjects() {
  const search = searchInput.value.trim().toLowerCase();

  const filtered = projects.filter(project => {
    const matchesCategory =
      activeFilter === "all" || project.category === activeFilter;

    const searchableText = [
      project.name,
      project.description,
      project.details,
      project.category,
      ...(project.tags || [])
    ].join(" ").toLowerCase();

    return matchesCategory && searchableText.includes(search);
  });

  projectGrid.replaceChildren();
  filtered.forEach(project => projectGrid.appendChild(createProjectCard(project)));

  emptyState.hidden = filtered.length !== 0;
  projectTotal.textContent = `${filtered.length} PROJECT${filtered.length === 1 ? "" : "S"} SHOWN`;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    renderProjects();
  });
});

searchInput.addEventListener("input", renderProjects);

function renderTimeline(items) {
  const timeline = document.getElementById("timeline");
  timeline.replaceChildren();

  items.forEach(item => {
    const entry = document.createElement("article");
    entry.className = "timeline-item";

    const date = document.createElement("span");
    date.className = "timeline-date";
    date.textContent = item.date || "";

    const title = document.createElement("h3");
    title.textContent = item.title || "";

    const description = document.createElement("p");
    description.textContent = item.description || "";

    entry.append(date, title, description);
    timeline.appendChild(entry);
  });
}

async function loadPortfolio() {
  try {
    const response = await fetch("./data/projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load projects.json (${response.status})`);

    const data = await response.json();
    projects = Array.isArray(data.projects) ? data.projects : [];

    document.getElementById("websiteCount").textContent =
      projects.filter(item => item.category === "website").length;

    document.getElementById("appCount").textContent =
      projects.filter(item => item.category === "app").length;

    const milestones = Array.isArray(data.milestones) ? data.milestones : [];
    document.getElementById("milestoneCount").textContent = milestones.length;

    renderProjects();
    renderTimeline(milestones);
  } catch (error) {
    console.error("BuildBox loading error:", error);
    projectGrid.textContent = "Projects could not be loaded. Please check data/projects.json.";
    document.getElementById("timeline").textContent = "Journey information could not be loaded.";
    projectTotal.textContent = "Loading error";
  }
}

loadPortfolio();
