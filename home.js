(() => {
  const grid = document.querySelector("#project-grid");
  const filters = document.querySelectorAll("[data-filter]");
  const projects = window.siteProjects ?? [];

  function renderProjects(category = "all") {
    const visibleProjects = projects.filter(
      (project) => category === "all" || project.category === category
    );

    grid.replaceChildren();
    visibleProjects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.dataset.category = project.category;
      card.style.setProperty("--card-index", index);

      const visual = document.createElement("div");
      visual.className = `project-visual ${project.visual}`;
      visual.setAttribute("aria-hidden", "true");
      visual.innerHTML = `
        <span class="visual-orbit visual-orbit-one"></span>
        <span class="visual-orbit visual-orbit-two"></span>
        <span class="visual-symbol">${project.symbol}</span>
        <span class="visual-index">${project.categoryLabel}</span>
      `;

      const content = document.createElement("div");
      content.className = "project-content";

      const meta = document.createElement("div");
      meta.className = "project-meta";
      meta.innerHTML = `<span>${project.categoryLabel}</span><span class="project-status"><i></i>${project.status}</span>`;

      const title = document.createElement("h3");
      title.textContent = project.name;

      const description = document.createElement("p");
      description.className = "project-description";
      description.textContent = project.description;

      const actions = document.createElement("div");
      actions.className = "project-actions";

      const appLink = document.createElement("a");
      appLink.className = "button button-dark project-open";
      appLink.href = project.url;
      if (project.download) {
        // 데스크톱 앱: 새 탭 없이 설치 파일을 바로 내려받음
        appLink.innerHTML = '설치 파일 받기 <span aria-hidden="true">↓</span>';
      } else {
        appLink.target = "_blank";
        appLink.rel = "noopener noreferrer";
        appLink.innerHTML = '프로그램 열기 <span aria-hidden="true">↗</span>';
      }

      const logLink = document.createElement("a");
      logLink.className = "project-log-link";
      logLink.href = `log.html?id=${encodeURIComponent(project.id)}`;
      logLink.innerHTML = '작업일지 <span aria-hidden="true">→</span>';

      actions.append(appLink, logLink);

      if (project.manualUrl) {
        const manualLink = document.createElement("a");
        manualLink.className = "project-log-link";
        manualLink.href = project.manualUrl;
        manualLink.target = "_blank";
        manualLink.rel = "noopener noreferrer";
        manualLink.innerHTML = '사용 설명서 <span aria-hidden="true">↗</span>';
        actions.append(manualLink);
      }
      content.append(meta, title, description, actions);
      card.append(visual, content);
      grid.append(card);
    });
  }

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((filter) => {
        const selected = filter === button;
        filter.classList.toggle("is-active", selected);
        filter.setAttribute("aria-pressed", String(selected));
      });
      renderProjects(button.dataset.filter);
    });
  });

  renderProjects();

  // 스크롤하면 섹션과 카드가 아래에서 부드럽게 떠오르도록
  const revealTargets = document.querySelectorAll(
    ".section-heading, .library-card, .interest-item, .story-card, .about-copy"
  );
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((target) => {
      const baseClass = target.classList[0];
      const siblings = Array.from(target.parentElement.children).filter((el) =>
        el.classList.contains(baseClass)
      );
      target.style.setProperty("--reveal-delay", `${Math.max(siblings.indexOf(target), 0) * 90}ms`);
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
})();
