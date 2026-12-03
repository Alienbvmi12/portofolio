/* ==========================================================================
   Portfolio Interactivity
   - Stack category filtering + logo error fallback
   - Project data rendering, filtering, search, loading/empty/error states
   - Accessible project gallery modal
   - Active nav scroll tracking + mobile menu auto-close
   - Email copy & validated contact form
   ========================================================================== */

(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "svara",
      title: "SVARA",
      categories: ["ml", "android"],
      categoryLabel: "Machine Learning & Android",
      featured: true,
      description:
        "A mobile app for detecting potential heart disease, powered by a deep learning model for heart sound classification using the ResNet18 architecture.",
      images: [
        "Gambar/SVARA.jpeg",
        "Gambar/SVARA-AI-landscape.png"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Boejang09/SVARA" }
      ]
    },
    {
      id: "weapon-detection",
      title: "Weapon Detection",
      categories: ["ml"],
      categoryLabel: "Machine Learning & AI",
      featured: false,
      description:
        "Deep learning model for detecting and classifying weapons using the YOLOv8 and RT-DETR architectures.",
      images: ["Gambar/Weapon Detection.png"],
      links: [
        { label: "View Output", url: "https://drive.google.com/file/d/1_kx7N5fKPCm4kSAWdHYp01V87rf8RLPj/view?usp=sharing" }
      ]
    },
    {
      id: "psab",
      title: "PSAB",
      categories: ["web"],
      categoryLabel: "Web Application",
      featured: false,
      description:
        "A real-time monitoring system for river cleanliness and clean water conditions.",
      images: ["Gambar/PSAB.png"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Anggiarahma/psab_neuro" }
      ]
    },
    {
      id: "lingkunganku",
      title: "LingkunganKu",
      categories: ["web"],
      categoryLabel: "Web Application",
      featured: false,
      description:
        "A public complaint platform for reporting environmental issues nearby.",
      images: ["Gambar/Linkunganku.jpeg"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/RioAdrna/LingkunganKu" }
      ]
    },
    {
      id: "k-sir",
      title: "K-Sir",
      categories: ["web"],
      categoryLabel: "Web Application",
      featured: false,
      description:
        "A simple web-based point-of-sale application.",
      images: [
        "Gambar/k-sir1.png",
        "Gambar/k-sir2.png",
        "Gambar/k-sir3.png"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Alienbvmi12/ujikom2024" }
      ]
    },
    {
      id: "infomotor",
      title: "Infomotor",
      categories: ["android"],
      categoryLabel: "Android App",
      featured: false,
      description:
        "Android-based motorcycle specifications catalog app.",
      images: [
        "Gambar/Motorcycle Catalog App (1)-landscape.png",
        "Gambar/Motorcycle Catalog App (2)-landscape.png"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/cenahcoid/infomotor_android" }
      ]
    },
    {
      id: "anime-list",
      title: "Anime List",
      categories: ["web"],
      categoryLabel: "Web Application",
      featured: false,
      description:
        "Web-based application to list anime and favorite anime characters.",
      images: [
        "Gambar/anime-list.png",
        "Gambar/anime-list (1).png",
        "Gambar/anime-list (2).png"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Alienbvmi12/web-anime-list-seme" }
      ]
    },
    {
      id: "sikemas",
      title: "Sikemas",
      categories: ["android"],
      categoryLabel: "Android App",
      featured: false,
      description:
        "Android-based digital neighborhood watch app.",
      images: [
        "Gambar/SIKEMAS (1)-landscape.png",
        "Gambar/SIKEMAS (2)-landscape.png",
        "Gambar/SIKEMAS (3)-landscape.png"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Alienbvmi12/sikemas-android" }
      ]
    },
    {
      id: "cpu-price-prediction",
      title: "CPU Price Prediction",
      categories: ["ml"],
      categoryLabel: "Machine Learning & AI",
      featured: false,
      description:
        "Linear regression program for predicting CPU prices.",
      images: ["Gambar/CPU-Benchmark.jpg"],
      links: [
        { label: "Open Colab Notebook", url: "https://colab.research.google.com/drive/1o76Rp-faIYCZmq0zecunPiAVZJlxoRJR?usp=sharing" }
      ]
    },
    {
      id: "politic-sentiment-analysis",
      title: "Politic Sentiment Analysis",
      categories: ["ml"],
      categoryLabel: "Machine Learning & AI",
      featured: false,
      description:
        "A sentiment analysis program for classifying the sentiment of political comments in Indonesia.",
      images: ["Gambar/Sentimen-analisis-politik.jpg"],
      links: [
        { label: "Open Colab Notebook", url: "https://colab.research.google.com/drive/1ergHU3T-awmOONQ5-P1nlYLYSDiY_ipS?usp=sharing" }
      ]
    },
    {
      id: "gdp-prediction",
      title: "GDP Prediction",
      categories: ["ml"],
      categoryLabel: "Machine Learning & AI",
      featured: false,
      description:
        "Linear regression program for predicting a country's GDP from its corruption perception index.",
      images: ["Gambar/Prediksi DGP.png"],
      links: [
        { label: "Open Colab Notebook", url: "https://colab.research.google.com/drive/1nhgIwgZSyEl-Mln0xLkkTcxpRsRiY44v?usp=sharing" }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     Stack Category Filter
     ------------------------------------------------------------------------ */
  function initStackFilter() {
    const filterButtons = document.querySelectorAll("[data-stack-filter]");
    const stackItems = document.querySelectorAll("#stackGrid .stack-item");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-stack-filter");
        filterButtons.forEach((other) => {
          const isMatch = other === btn;
          other.classList.toggle("active", isMatch);
          other.setAttribute("aria-selected", String(isMatch));
        });

        stackItems.forEach((item) => {
          const cat = item.getAttribute("data-stack-category");
          const visible = selected === "all" || cat === selected;
          item.classList.toggle("d-none", !visible);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Rendering, Filtering & Modal Gallery
     ------------------------------------------------------------------------ */
  function initProjects() {
    const grid = document.getElementById("projectsGrid");
    const countEl = document.getElementById("projectsCount");
    const emptyBox = document.getElementById("projectsEmpty");
    const loadingBox = document.getElementById("projectsLoading");
    const errorBox = document.getElementById("projectsError");
    const searchInput = document.getElementById("projectSearch");
    const filterButtons = document.querySelectorAll("[data-project-filter]");
    const resetEmptyBtn = document.getElementById("resetProjectsEmptyBtn");
    const resetErrorBtn = document.getElementById("resetProjectsErrorBtn");

    const modalEl = document.getElementById("projectModal");
    const modalTitle = document.getElementById("projectModalTitle");
    const modalCategory = document.getElementById("projectModalCategory");
    const modalMainImg = document.getElementById("projectModalMainImg");
    const modalThumbs = document.getElementById("projectModalThumbs");
    const modalDesc = document.getElementById("projectModalDesc");
    const modalLinks = document.getElementById("projectModalLinks");

    const modalInstance =
      window.bootstrap && modalEl ? new window.bootstrap.Modal(modalEl) : null;

    let activeFilter = "all";
    let searchQuery = "";
    let lastModalTrigger = null;
    let isModalHiding = false;
    let queuedModalRequest = null;

    if (modalEl) {
      modalEl.addEventListener("hide.bs.modal", () => {
        isModalHiding = true;
      });

      modalEl.addEventListener("hidden.bs.modal", () => {
        isModalHiding = false;
        if (queuedModalRequest) {
          const nextReq = queuedModalRequest;
          queuedModalRequest = null;
          openProjectModal(nextReq.project, nextReq.triggerEl);
          return;
        }
        if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
          lastModalTrigger.focus();
          lastModalTrigger = null;
        }
      });
    }

    function openProjectModal(project, triggerEl) {
      if (!modalInstance) return;
      if (isModalHiding) {
        queuedModalRequest = { project, triggerEl };
        return;
      }
      lastModalTrigger = triggerEl || null;

      modalTitle.textContent = project.title;
      modalCategory.textContent = project.categoryLabel;
      modalDesc.textContent = project.description;

      const primarySrc = encodeURI(project.images[0]);
      modalMainImg.src = primarySrc;
      modalMainImg.alt = `${project.title} screenshot 1`;

      modalThumbs.innerHTML = "";
      if (project.images.length > 1) {
        project.images.forEach((imgPath, idx) => {
          const thumbBtn = document.createElement("button");
          thumbBtn.type = "button";
          thumbBtn.className = `modal-thumb-btn${idx === 0 ? " active" : ""}`;
          thumbBtn.setAttribute("aria-label", `View ${project.title} screenshot ${idx + 1}`);

          const thumbImg = document.createElement("img");
          thumbImg.src = encodeURI(imgPath);
          thumbImg.alt = `${project.title} thumbnail ${idx + 1}`;
          thumbImg.width = 84;
          thumbImg.height = 48;
          thumbBtn.appendChild(thumbImg);

          thumbBtn.addEventListener("click", () => {
            modalMainImg.src = encodeURI(imgPath);
            modalMainImg.alt = `${project.title} screenshot ${idx + 1}`;
            modalThumbs.querySelectorAll(".modal-thumb-btn").forEach((b) => {
              b.classList.remove("active");
            });
            thumbBtn.classList.add("active");
          });

          modalThumbs.appendChild(thumbBtn);
        });
      }

      modalLinks.innerHTML = "";
      project.links.forEach((link) => {
        const anchor = document.createElement("a");
        anchor.href = link.url;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.className = "btn-project-link";
        anchor.textContent = link.label;
        modalLinks.appendChild(anchor);
      });

      modalInstance.show();
    }

    function renderProjects() {
      try {
        loadingBox.classList.add("d-none");
        errorBox.classList.add("d-none");

        const query = searchQuery.trim().toLowerCase();
        const filtered = PROJECTS.filter((project) => {
          const matchesCat =
            activeFilter === "all" || project.categories.includes(activeFilter);
          const matchesText =
            !query ||
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.categoryLabel.toLowerCase().includes(query);
          return matchesCat && matchesText;
        });

        countEl.textContent = `Showing ${filtered.length} of ${PROJECTS.length} projects`;
        grid.innerHTML = "";

        if (filtered.length === 0) {
          emptyBox.classList.remove("d-none");
          return;
        }
        emptyBox.classList.add("d-none");

        filtered.forEach((project, idx) => {
          const isFeaturedCard =
            activeFilter === "all" && !query && project.featured;

          const card = document.createElement("article");
          card.className = `project-card${
            isFeaturedCard ? " project-card--featured" : ""
          }`;

          const media = document.createElement("div");
          media.className = "project-media";

          const img = document.createElement("img");
          img.src = encodeURI(project.images[0]);
          img.alt = `${project.title} project preview`;
          img.width = 960;
          img.height = 540;
          img.loading = "lazy";
          media.appendChild(img);

          if (project.images.length > 1) {
            const shotBadge = document.createElement("span");
            shotBadge.className = "project-shot-count";
            shotBadge.textContent = `${project.images.length} screenshots`;
            media.appendChild(shotBadge);
          }

          const body = document.createElement("div");
          body.className = "project-body";

          const metaRow = document.createElement("div");
          metaRow.className = "project-meta-row";

          const catTag = document.createElement("span");
          catTag.className = "project-cat-tag";
          catTag.textContent = project.categoryLabel;

          const numTag = document.createElement("span");
          numTag.className = "project-num";
          numTag.textContent = String(idx + 1).padStart(2, "0");

          metaRow.append(catTag, numTag);

          const titleEl = document.createElement("h3");
          titleEl.className = "project-title";
          titleEl.textContent = project.title;

          const descEl = document.createElement("p");
          descEl.className = "project-desc";
          descEl.textContent = project.description;

          const actions = document.createElement("div");
          actions.className = "project-actions";

          project.links.forEach((link, linkIdx) => {
            const anchor = document.createElement("a");
            anchor.href = link.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            anchor.className =
              linkIdx === 0 ? "btn-project-link" : "btn-project-preview";
            anchor.textContent = link.label;
            actions.appendChild(anchor);
          });

          const previewBtn = document.createElement("button");
          previewBtn.type = "button";
          previewBtn.className = "btn-project-preview";
          previewBtn.textContent =
            project.images.length > 1 ? "Gallery" : "Inspect";
          previewBtn.setAttribute(
            "aria-label",
            `Inspect ${project.title} details and screenshots`
          );
          previewBtn.addEventListener("click", () =>
            openProjectModal(project, previewBtn)
          );
          actions.appendChild(previewBtn);

          body.append(metaRow, titleEl, descEl, actions);
          card.append(media, body);
          grid.appendChild(card);
        });
      } catch (err) {
        console.error("Failed to render projects:", err);
        errorBox.classList.remove("d-none");
      }
    }

    function resetAllFilters() {
      activeFilter = "all";
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      filterButtons.forEach((btn) => {
        const isAll = btn.getAttribute("data-project-filter") === "all";
        btn.classList.toggle("active", isAll);
        btn.setAttribute("aria-selected", String(isAll));
      });
      renderProjects();
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-project-filter") || "all";
        filterButtons.forEach((other) => {
          const isMatch = other === btn;
          other.classList.toggle("active", isMatch);
          other.setAttribute("aria-selected", String(isMatch));
        });
        renderProjects();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        searchQuery = event.target.value;
        renderProjects();
      });
    }

    if (resetEmptyBtn) resetEmptyBtn.addEventListener("click", resetAllFilters);
    if (resetErrorBtn) resetErrorBtn.addEventListener("click", resetAllFilters);

    renderProjects();
  }


  document.addEventListener("DOMContentLoaded", () => {
    initStackFilter();
    initProjects();
    initNavigation();
    initContact();
  });
})();
