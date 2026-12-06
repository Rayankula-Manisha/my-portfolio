// Project information used by the details popup
const projectDetails = {
  attention: {
    title: "Attention Monitoring System",
    category: "Computer Vision Project",
    description:
      "This project explores how computer vision can help estimate student attention during a learning session. It uses webcam input and facial information to generate an attention score.",
    tech: ["Python", "OpenCV", "MediaPipe", "MobileNetV2", "Deep Learning"],
    working:
      "The system uses MediaPipe to identify facial landmarks. MobileNetV2 is used for expression classification. The system combines the available information to calculate an attention score. A teacher confirmation step is included. The project is designed without storing raw video recordings."
  },

  mindguide: {
    title: "MindGuide AI",
    category: "Python Project",
    description:
      "MindGuide AI is a Python-based assistant designed to provide personalised suggestions. The main idea is to make it easier for users to explore suitable suggestions based on their inputs.",
    tech: ["Python", "Logical Decision-Making", "AI Concepts"],
    working:
      "The user provides information or selects an option. The program follows a logical decision-making flow and uses the given inputs to provide a relevant suggestion. The project helped me practise Python programming and problem-solving."
  },

  student: {
    title: "Student Management System",
    category: "Academic Project",
    description:
      "The Student Management System is an academic project focused on organising student details in a structured way. It demonstrates how a software application can make handling student records easier.",
    tech: ["Add your actual technologies here"],
    working:
      "The project is intended to organise student information and make student-record tasks easier to manage. Update this section with the exact features you implemented, such as adding, viewing, updating or deleting records."
  },

  icecream: {
    title: "Ice Cream Website",
    category: "Web Development Project",
    description:
      "This website project is based on an ice cream theme. I worked on presenting the website content in an attractive and organised layout, with a focus on the user interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    working:
      "The website uses HTML to structure its content and CSS to style the pages. JavaScript can be used for interactive elements. Add the exact pages and features you implemented, such as product sections, flavour details or navigation."
  }
};

// Read saved information safely
function getSavedItems(key) {
  try {
    const items = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(items) ? items : [];
  } catch (error) {
    return [];
  }
}

// Open project popup
function openProject(projectId) {
  const project = projectDetails[projectId];

  if (!project) return;

  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-category").textContent = project.category;
  document.getElementById("modal-description").textContent = project.description;
  document.getElementById("modal-working").textContent = project.working;

  const techContainer = document.getElementById("modal-tech");
  techContainer.replaceChildren();

  project.tech.forEach(function (technology) {
    const tag = document.createElement("span");
    tag.textContent = technology;
    techContainer.appendChild(tag);
  });

  const link = document.getElementById("modal-link");
  link.classList.add("hidden");

  document.getElementById("project-modal").classList.remove("hidden");
  document.getElementById("project-modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Close popup
function closeProject() {
  document.getElementById("project-modal").classList.add("hidden");
  document.getElementById("project-modal").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Close popup when clicking outside it
document.getElementById("project-modal").addEventListener("click", function (event) {
  if (event.target.id === "project-modal") {
    closeProject();
  }
});

// Close popup with Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProject();
  }
});

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
});

// Project form
function showProjectForm() {
  document.getElementById("project-form").classList.remove("hidden");
}

function hideProjectForm() {
  document.getElementById("project-form").classList.add("hidden");
}

function addProject() {
  const title = document.getElementById("new-project-title").value.trim();
  const description = document.getElementById("new-project-description").value.trim();
  const tech = document.getElementById("new-project-tech").value.trim();
  const link = document.getElementById("new-project-link").value.trim();

  if (!title || !description || !tech) {
    alert("Please enter the project title, description and technologies.");
    return;
  }

  if (link && !isValidUrl(link)) {
    alert("Please enter a valid project URL.");
    return;
  }

  const projects = getSavedItems("manuPortfolioProjects");

  projects.push({
    id: Date.now(),
    title: title,
    description: description,
    tech: tech,
    link: link
  });

  localStorage.setItem("manuPortfolioProjects", JSON.stringify(projects));

  displayProjects();
  document.getElementById("new-project-title").value = "";
  document.getElementById("new-project-description").value = "";
  document.getElementById("new-project-tech").value = "";
  document.getElementById("new-project-link").value = "";

  hideProjectForm();
  alert("Project added successfully!");
}

// Display projects added through the form
function displayProjects() {
  const container = document.getElementById("projects-grid");
  const projects = getSavedItems("manuPortfolioProjects");

  container.querySelectorAll(".saved-project-card").forEach(function (card) {
    card.remove();
  });

  projects.forEach(function (project) {
    const card = document.createElement("article");
    card.className = "project-card saved-project-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    const top = document.createElement("div");
    top.className = "project-top";

    const number = document.createElement("span");
    number.className = "project-number";
    number.textContent = "ADDED PROJECT";

    const arrow = document.createElement("span");
    arrow.className = "project-arrow";
    arrow.textContent = "↗";

    top.append(number, arrow);

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "tag-list";

    project.tech.split(",").forEach(function (item) {
      const tag = document.createElement("span");
      tag.textContent = item.trim();
      tags.appendChild(tag);
    });

    const details = document.createElement("span");
    details.className = "view-details";
    details.textContent = "View project details →";

    card.append(top, heading, paragraph, tags, details);

    card.addEventListener("click", function () {
      openSavedProject(project);
    });

    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        openSavedProject(project);
      }
    });

    container.appendChild(card);
  });
}

// Open details for a project added through the form
function openSavedProject(project) {
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-category").textContent = "ADDED PROJECT";
  document.getElementById("modal-description").textContent = project.description;
  document.getElementById("modal-working").textContent =
    "Technologies and details: " + project.tech;

  const techContainer = document.getElementById("modal-tech");
  techContainer.replaceChildren();

  project.tech.split(",").forEach(function (technology) {
    const tag = document.createElement("span");
    tag.textContent = technology.trim();
    techContainer.appendChild(tag);
  });

  const link = document.getElementById("modal-link");

  if (project.link && isValidUrl(project.link)) {
    link.href = project.link;
    link.classList.remove("hidden");
  } else {
    link.classList.add("hidden");
    link.removeAttribute("href");
  }

  document.getElementById("project-modal").classList.remove("hidden");
  document.getElementById("project-modal").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

// Certificate form
function showCertificateForm() {
  document.getElementById("certificate-form").classList.remove("hidden");
}

function hideCertificateForm() {
  document.getElementById("certificate-form").classList.add("hidden");
}

function addCertificate() {
  const title = document.getElementById("certificate-title").value.trim();
  const provider = document.getElementById("certificate-provider").value.trim();
  const date = document.getElementById("certificate-date").value.trim();
  const link = document.getElementById("certificate-link").value.trim();

  if (!title || !provider || !date) {
    alert("Please enter the certificate name, organisation and date.");
    return;
  }

  if (link && !isValidUrl(link)) {
    alert("Please enter a valid certificate URL.");
    return;
  }

  const certificates = getSavedItems("manuPortfolioCertificates");

  certificates.push({
    id: Date.now(),
    title: title,
    provider: provider,
    date: date,
    link: link
  });

  localStorage.setItem("manuPortfolioCertificates", JSON.stringify(certificates));

  displayCertificates();

  document.getElementById("certificate-title").value = "";
  document.getElementById("certificate-provider").value = "";
  document.getElementById("certificate-date").value = "";
  document.getElementById("certificate-link").value = "";

  hideCertificateForm();
  alert("Certificate added successfully!");
}

// Display saved certificates
function displayCertificates() {
  const container = document.getElementById("certificates-list");
  const certificates = getSavedItems("manuPortfolioCertificates");

  container.querySelectorAll(".saved-certificate").forEach(function (item) {
    item.remove();
  });

  certificates.forEach(function (certificate) {
    const card = document.createElement("div");
    card.className = "certificate-card saved-certificate";

    const details = document.createElement("div");

    const heading = document.createElement("h3");
    heading.textContent = certificate.title;

    const description = document.createElement("p");
    description.textContent = certificate.provider + " · " + certificate.date;

    details.append(heading, description);

    if (certificate.link && isValidUrl(certificate.link)) {
      const certificateLink = document.createElement("a");
      certificateLink.href = certificate.link;
      certificateLink.target = "_blank";
      certificateLink.rel = "noopener noreferrer";
      certificateLink.textContent = "View certificate ↗";
      details.appendChild(certificateLink);
    }

    const mark = document.createElement("span");
    mark.className = "certificate-mark";
    mark.textContent = "✓";

    card.append(details, mark);
    container.appendChild(card);
  });
}

// Basic URL validation
function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (error) {
    return false;
  }
}

// Set current year and load saved items
document.getElementById("year").textContent = new Date().getFullYear();

displayProjects();
displayCertificates();