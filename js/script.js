/* =========================================
   ARYA HENTIHU - MAIN JAVASCRIPT
========================================= */

/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMobileMenu() {
  if (!menuToggle || !navLinks) return;

  navLinks.classList.remove("active");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

/* =========================================
   2. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach((link) => {
          link.classList.remove("active");
        });

        const activeLink = document.querySelector(
          `.nav-links a[href="#${entry.target.id}"]`,
        );

        if (activeLink) {
          activeLink.classList.add("active");
        }
      });
    },
    {
      threshold: 0.3,
    },
  );

  sections.forEach((section) => {
    navObserver.observe(section);
  });
}

/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(`
  .hero-text > *,
  .hero-image,
  .section-heading,
  .about-text,
  .info-card,
  .skill-card,
  .project-card,
  .timeline-item,
  .contact-box,
  .github-header
`);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealElements.forEach((element, index) => {
    element.classList.add("reveal");

    const delay = Math.min(index % 5, 4) * 100;

    element.style.transitionDelay = `${delay}ms`;

    revealObserver.observe(element);
  });
}

/* =========================================
   4. GITHUB REPOSITORY INTEGRATION
========================================= */

async function loadGitHubRepositories() {
  const container = document.getElementById("github-repositories");
  const message = document.getElementById("github-message");

  if (!container || !message) return;

  const username = "KayHentihu";

  const featuredRepositories = [
    "cyber-toolkit",
    "DSA-Learning-Journey",
    "python-task-manager",
    "calculator-app",
  ];

  const apiURL = `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`;

  try {
    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error(`GitHub API returned status ${response.status}`);
    }

    const repositories = await response.json();

    const otherRepositories = repositories
      .filter((repo) => {
        return !repo.fork && !featuredRepositories.includes(repo.name);
      })
      .slice(0, 6);

    container.replaceChildren();
    container.setAttribute("aria-busy", "false");

    message.textContent = "";

    if (otherRepositories.length === 0) {
      message.textContent =
        "No additional public repositories found yet. Visit my GitHub profile to explore more.";

      return;
    }

    otherRepositories.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "github-card";

      const top = document.createElement("div");
      top.className = "github-card-top";

      const icon = document.createElement("span");
      icon.className = "github-repo-icon";
      icon.textContent = "⌘";

      const visibility = document.createElement("span");
      visibility.className = "github-visibility";
      visibility.textContent = "PUBLIC";

      top.append(icon, visibility);

      const title = document.createElement("h3");

      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = repo.name;

      title.appendChild(link);

      const description = document.createElement("p");
      description.className = "github-description";

      description.textContent =
        repo.description || "No description provided for this repository.";

      const footer = document.createElement("div");
      footer.className = "github-card-footer";

      const language = document.createElement("span");
      language.className = "github-stat";

      const languageDot = document.createElement("span");
      languageDot.className = "github-language-dot";

      language.appendChild(languageDot);

      language.appendChild(
        document.createTextNode(repo.language || "Not specified"),
      );

      const stars = document.createElement("span");
      stars.className = "github-stat";
      stars.textContent = `★ ${repo.stargazers_count}`;

      const updated = document.createElement("span");
      updated.className = "github-stat";

      const updatedDate = new Date(repo.updated_at);

      updated.textContent = `Updated ${updatedDate.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
      })}`;

      footer.append(language, stars, updated);

      card.append(top, title, description, footer);

      container.appendChild(card);
    });
  } catch (error) {
    console.error("GitHub Integration Error:", error);

    container.replaceChildren();
    container.setAttribute("aria-busy", "false");

    message.textContent =
      "Unable to load repositories. Please visit my GitHub profile directly.";
  }
}

loadGitHubRepositories();

/* =========================================
   5. CURRENT YEAR IN FOOTER
========================================= */

const copyright = document.querySelector(".copyright");

if (copyright) {
  copyright.textContent = `© ${new Date().getFullYear()} Arya Khaemuddin Hentihu. All rights reserved.`;
}

/* =========================================
   6. INTERACTIVE TERMINAL
========================================= */

const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

if (terminalForm && terminalInput && terminalOutput) {
  const terminalCommands = {
    help: [
      "Available commands:",
      "",
      "about     - Learn more about me",
      "skills    - View my technical skills",
      "projects  - Explore my projects",
      "github    - Open my GitHub profile",
      "contact   - View contact information",
      "clear     - Clear the terminal",
      "help      - Show available commands",
    ],

    about: [
      "ABOUT ME",
      "--------------------------------",
      "Name     : Arya Khaemuddin Hentihu",
      "Role     : Informatics Student",
      "Interest : Cybersecurity & Software Development",
      "",
      "I enjoy learning technology,",
      "building projects, and improving",
      "my technical skills continuously.",
    ],

    skills: [
      "TECHNICAL SKILLS",
      "--------------------------------",
      "Programming : Python, C++",
      "Web         : HTML, CSS, JavaScript",
      "Database    : SQL, MySQL, MongoDB",
      "Tools       : Git, GitHub, Linux",
      "Networking  : TCP/IP, Subnetting",
      "Security    : Security Fundamentals",
    ],

    projects: [
      "MY PROJECTS",
      "--------------------------------",
      "1. Cyber Toolkit",
      "   github.com/KayHentihu/cyber-toolkit",
      "",
      "2. DSA Learning Journey",
      "   github.com/KayHentihu/DSA-Learning-Journey",
      "",
      "3. Python Task Manager",
      "   github.com/KayHentihu/python-task-manager",
      "",
      "4. Calculator App",
      "   github.com/KayHentihu/calculator-app",
    ],

    contact: [
      "CONTACT INFORMATION",
      "--------------------------------",
      "GitHub : github.com/KayHentihu",
      "",
      "You can visit my GitHub profile",
      "to explore my projects and connect.",
    ],
  };

  function printTerminalLine(text, className = "terminal-result") {
    const line = document.createElement("p");

    line.className = className;
    line.textContent = text;

    terminalOutput.appendChild(line);
  }

  function executeTerminalCommand(command) {
    const normalizedCommand = command.trim().toLowerCase();

    if (!normalizedCommand) return;

    printTerminalLine(`arya@portfolio:~$ ${command}`, "terminal-command");

    if (normalizedCommand === "clear") {
      terminalOutput.replaceChildren();
      return;
    }

    if (normalizedCommand === "github") {
      printTerminalLine("Opening GitHub profile...");

      window.open(
        "https://github.com/KayHentihu",
        "_blank",
        "noopener,noreferrer",
      );

      return;
    }

    if (normalizedCommand === "help") {
      terminalCommands.help.forEach((line) => {
        printTerminalLine(line);
      });

      return;
    }

    if (terminalCommands[normalizedCommand]) {
      terminalCommands[normalizedCommand].forEach((line) => {
        printTerminalLine(line);
      });

      return;
    }

    printTerminalLine(
      `Command not found: ${command}. Type "help" to see available commands.`,
      "terminal-error",
    );
  }

  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const command = terminalInput.value;

    executeTerminalCommand(command);

    terminalInput.value = "";

    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  });
}

/* =========================================
   7. GITHUB CONTRIBUTION ACTIVITY
========================================= */

(async function loadGitHubContributions() {
  const username = "KayHentihu";

  const calendar = document.getElementById("contribution-grid");
  const monthsContainer = document.getElementById("contribution-months");
  const totalElement = document.getElementById("contribution-total");
  const message = document.getElementById("contribution-message");

  if (!calendar || !monthsContainer || !totalElement || !message) {
    return;
  }

  const apiURL = `https://github-contributions-api.jogruber.de/v4/${username}?y=last`;

  try {
    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("Unable to fetch GitHub contribution data.");
    }

    const data = await response.json();

    const contributions = data.contributions || [];

    if (contributions.length === 0) {
      throw new Error("No contribution data available.");
    }

    const total =
      data.total?.lastYear ??
      contributions.reduce((sum, day) => sum + day.count, 0);

    totalElement.textContent = total.toLocaleString("en-US");

    calendar.replaceChildren();
    monthsContainer.replaceChildren();

    const firstDate = new Date(`${contributions[0].date}T00:00:00Z`);

    const startingDay = firstDate.getUTCDay();

    const calendarDays = [...Array(startingDay).fill(null), ...contributions];

    while (calendarDays.length % 7 !== 0) {
      calendarDays.push(null);
    }

    const weeks = [];

    for (let i = 0; i < calendarDays.length; i += 7) {
      weeks.push(calendarDays.slice(i, i + 7));
    }

    let previousMonth = -1;

    weeks.forEach((week) => {
      const firstContribution = week.find((day) => day !== null);

      const monthLabel = document.createElement("span");

      if (firstContribution) {
        const date = new Date(`${firstContribution.date}T00:00:00Z`);

        const month = date.getUTCMonth();

        if (month !== previousMonth) {
          monthLabel.textContent = date.toLocaleString("en-US", {
            month: "short",
            timeZone: "UTC",
          });

          previousMonth = month;
        }
      }

      monthsContainer.appendChild(monthLabel);

      week.forEach((day) => {
        const cell = document.createElement("span");

        if (!day) {
          cell.className = "contribution-day";
          cell.style.visibility = "hidden";
          cell.setAttribute("aria-hidden", "true");
        } else {
          const level = Math.min(4, Math.max(0, Number(day.level) || 0));

          cell.className = `contribution-day level-${level}`;

          cell.title = `${day.date}: ${day.count} contributions`;

          cell.setAttribute(
            "aria-label",
            `${day.date}: ${day.count} contributions`,
          );
        }

        calendar.appendChild(cell);
      });
    });

    message.textContent = "Contribution data successfully loaded from GitHub.";
  } catch (error) {
    console.error("GitHub Contribution Error:", error);

    totalElement.textContent = "--";

    calendar.replaceChildren();
    monthsContainer.replaceChildren();

    message.textContent =
      "Unable to load contribution data right now. Please visit my GitHub profile directly.";
  }
})();

/* =========================================
   8. SCROLL PROGRESS BAR
========================================= */

const scrollProgress = document.getElementById("scrollProgress");

if (scrollProgress) {
  let scrollTicking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollTicking) return;

      scrollTicking = true;

      window.requestAnimationFrame(() => {
        const scrollTop = window.scrollY;

        const documentHeight =
          document.documentElement.scrollHeight - window.innerHeight;

        const percentage =
          documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

        scrollProgress.style.width = `${percentage}%`;

        scrollTicking = false;
      });
    },
    { passive: true },
  );
}

/* =========================================
   9. BACK TO TOP BUTTON
========================================= */

(function () {
  const backToTopButton = document.getElementById("backToTop");

  if (!backToTopButton) return;

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY > 400) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    },
    { passive: true },
  );

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
})();
