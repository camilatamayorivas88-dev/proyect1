document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     ESTADO GLOBAL UNIFICADO DE LA PLATAFORMA
  ========================================================================== */
  const state = {
    user: {
      name: "Camila Mendoza",
      role: "Desarrolladora Web & Analista Digital"
    },
    studentJobs: [
      {
        id: "st-1",
        title: "Practicante de Desarrollo Web",
        company: "TechSoft",
        salary: "S/ 1,300 / mes",
        tags: ["practicas", "remoto"],
        labels: ["Prácticas", "Remoto"]
      },
      {
        id: "st-2",
        title: "Analista Junior TI",
        company: "DataCorp",
        salary: "S/ 2,400 / mes",
        tags: ["junior", "presencial"],
        labels: ["Junior", "Presencial"]
      },
      {
        id: "st-3",
        title: "Practicante de Diseño UX/UI",
        company: "Creatic Lab",
        salary: "S/ 1,250 / mes",
        tags: ["practicas", "remoto"],
        labels: ["Prácticas", "Remoto"]
      },
      {
        id: "st-4",
        title: "Soporte Técnico & QA Junior",
        company: "NubeAndina",
        salary: "S/ 2,200 / mes",
        tags: ["junior", "remoto"],
        labels: ["Junior", "Remoto"]
      }
    ],
    courses: [
      { id: "c-1", title: "Desarrollo Web Frontend Moderno", duration: "4 semanas", level: "Inicial" },
      { id: "c-2", title: "SQL y Fundamentos de Analítica", duration: "3 semanas", level: "Inicial" },
      { id: "c-3", title: "Git, GitHub y Flujo Ágil Scrum", duration: "2 semanas", level: "Práctico" }
    ],
    proOffers: [
      {
        id: "pro-1",
        role: "Líder de proyectos TI",
        company: "FinTech Global",
        salary: "S/ 8,500",
        modality: "Híbrido (2 días oficina)",
        benefits: "EPS 100%, Bono anual, Capacitación",
        match: "96% afinidad IA",
        selectedForCompare: true
      },
      {
        id: "pro-2",
        role: "Analista de sistemas senior",
        company: "InnovaCloud",
        salary: "S/ 7,800",
        modality: "100% Remoto",
        benefits: "Seguro privado, Horario flexible",
        match: "93% afinidad IA",
        selectedForCompare: true
      },
      {
        id: "pro-3",
        role: "Arquitecto de Soluciones",
        company: "Grupo Pacífico",
        salary: "S/ 9,400",
        modality: "Presencial",
        benefits: "Bono por desempeño, Utilidades",
        match: "89% afinidad IA",
        selectedForCompare: true
      }
    ],
    reconversionJobs: [
      {
        id: "rec-1",
        title: "Coordinador Junior de Proyectos Digitales",
        company: "Agiliza Perú",
        sector: "proyectos",
        sectorLabel: "Gestión de proyectos",
        note: "Valora experiencia previa liderando equipos o clientes"
      },
      {
        id: "rec-2",
        title: "Analista de Datos de Negocio (Trainee)",
        company: "Métrica Sur",
        sector: "datos",
        sectorLabel: "Análisis de datos",
        note: "Ideal si dominas Excel, reportes e indicadores"
      },
      {
        id: "rec-3",
        title: "Investigador UX & Servicio al Usuario",
        company: "Estudio Pulso",
        sector: "ux",
        sectorLabel: "Experiencia de usuario",
        note: "Aprovecha tu experiencia en atención y empatía con clientes"
      }
    ],
    roadmapSteps: [
      { id: "rm-1", week: "Semanas 1-3", title: "Mapeo de competencias transferibles y portafolio base", done: true },
      { id: "rm-2", week: "Semanas 4-8", title: "Certificación práctica en herramientas del nuevo sector", done: false },
      { id: "rm-3", week: "Semanas 9-12", title: "Proyecto aplicado real y simulación de entrevistas", done: false }
    ],
    savedJobIds: new Set(["st-1"]),
    enrolledCourseIds: new Set(["c-1"]),
    applications: [
      { id: "pro-1", title: "Líder de proyectos TI", company: "FinTech Global", segment: "Profesionales", status: "Entrevista técnica" },
      { id: "st-2", title: "Analista Junior TI", company: "DataCorp", segment: "Estudiantes", status: "En revisión" }
    ]
  };

  /* ==========================================================================
     1. NAVEGACIÓN UNIFICADA ENTRE PORTADA Y LOS 3 SEGMENTOS
  ========================================================================== */
  const pageViews = document.querySelectorAll(".page-view");
  const navLinks = document.querySelectorAll(".global-nav-links .nav-link");

  function navigateTo(route) {
    pageViews.forEach((view) => {
      view.classList.toggle("active", view.id === `view-${route}`);
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === route);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-route]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      navigateTo(trigger.dataset.route);
    });
  });

  /* ==========================================================================
     2. PANEL LATERAL DE MI PERFIL (SINCRONIZACIÓN GLOBAL)
  ========================================================================== */
  const profileBackdrop = document.getElementById("profile-drawer-backdrop");
  const openProfileBtn = document.getElementById("open-profile-btn");
  const closeProfileBtn = document.getElementById("close-profile-btn");
  const profileEditForm = document.getElementById("profile-edit-form");

  openProfileBtn.addEventListener("click", () => {
    renderProfileDrawer();
    profileBackdrop.classList.remove("hidden");
  });

  closeProfileBtn.addEventListener("click", () => {
    profileBackdrop.classList.add("hidden");
  });

  profileBackdrop.addEventListener("click", (e) => {
    if (e.target === profileBackdrop) profileBackdrop.classList.add("hidden");
  });

  profileEditForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.user.name = document.getElementById("profile-name-input").value.trim();
    state.user.role = document.getElementById("profile-role-input").value.trim();
    document.getElementById("nav-user-name").textContent = state.user.name.split(" ")[0];
    renderProfileDrawer();
  });

  function updateGlobalBadges() {
    document.getElementById("nav-badge-count").textContent = state.applications.length;
  }

  function renderProfileDrawer() {
    document.getElementById("drawer-apps-count").textContent = state.applications.length;
    document.getElementById("drawer-saved-count").textContent = state.savedJobIds.size;
    document.getElementById("drawer-courses-count").textContent = state.enrolledCourseIds.size;

    const appsList = document.getElementById("drawer-apps-list");
    appsList.innerHTML = state.applications.length
      ? state.applications
          .map(
            (app) => `
            <li>
              <div>
                <strong>${app.title}</strong><br />
                <small>${app.company} · <span class="tag">${app.status}</span></small>
              </div>
              <button type="button" class="btn-outline btn-sm withdraw-app-btn" data-id="${app.id}">Retirar</button>
            </li>`
          )
          .join("")
      : `<li>No tienes postulaciones activas aún.</li>`;

    appsList.querySelectorAll(".withdraw-app-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleApplication(btn.dataset.id, "", "", "");
        renderAllViews();
        renderProfileDrawer();
      });
    });

    const savedList = document.getElementById("drawer-saved-list");
    const allJobs = [...state.studentJobs, ...state.reconversionJobs];
    const savedItems = Array.from(state.savedJobIds)
      .map((id) => allJobs.find((j) => j.id === id))
      .filter(Boolean);

    savedList.innerHTML = savedItems.length
      ? savedItems
          .map(
            (job) => `
            <li>
              <span><strong>${job.title}</strong> (${job.company})</span>
              <button type="button" class="btn-outline btn-sm remove-saved-btn" data-id="${job.id}">Quitar</button>
            </li>`
          )
          .join("")
      : `<li>Aún no has guardado vacantes.</li>`;

    savedList.querySelectorAll(".remove-saved-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedJobIds.delete(btn.dataset.id);
        renderStudentJobs();
        renderProfileDrawer();
      });
    });

    const coursesList = document.getElementById("drawer-courses-list");
    const enrolled = state.courses.filter((c) => state.enrolledCourseIds.has(c.id));
    coursesList.innerHTML = enrolled.length
      ? enrolled
          .map(
            (c) => `
            <li>
              <span>🎓 ${c.title}</span>
              <span class="tag">${c.duration}</span>
            </li>`
          )
          .join("")
      : `<li>No te has inscrito en cursos todavía.</li>`;
  }

  function hasApplied(jobId) {
    return state.applications.some((a) => a.id === jobId);
  }

  function toggleApplication(id, title, company, segment) {
    const idx = state.applications.findIndex((a) => a.id === id);
    if (idx >= 0) {
      state.applications.splice(idx, 1);
    } else {
      state.applications.push({
        id,
        title,
        company,
        segment,
        status: "Postulación enviada"
      });
    }
    updateGlobalBadges();
  }

  /* ==========================================================================
     3. SEGMENTO 1: ESTUDIANTES Y RECIÉN EGRESADOS
  ========================================================================== */
  const searchInput = document.getElementById("job-search-input");
  const clearSearchBtn = document.getElementById("clear-search-btn");
  const filterCheckboxes = document.querySelectorAll(".job-filter");

  function renderStudentJobs() {
    const container = document.getElementById("student-jobs-list");
    const counter = document.getElementById("jobs-counter");
    const query = searchInput.value.trim().toLowerCase();
    const activeFilters = Array.from(filterCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    clearSearchBtn.classList.toggle("hidden", query.length === 0);

    const filtered = state.studentJobs.filter((job) => {
      const matchesQuery =
        query === "" ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query) ||
        job.labels.some((l) => l.toLowerCase().includes(query));

      const matchesTags =
        activeFilters.length === 0 ||
        activeFilters.every((f) => job.tags.includes(f));

      return matchesQuery && matchesTags;
    });

    counter.textContent = `${filtered.length} ${filtered.length === 1 ? "vacante" : "vacantes"}`;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No se encontraron vacantes con esos filtros. Prueba limpiar la búsqueda o desmarcar algún filtro.</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((job) => {
        const saved = state.savedJobIds.has(job.id);
        const applied = hasApplied(job.id);
        return `
        <article class="job-card">
          <div class="job-card-left">
            <div class="job-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="4" y="2" width="16" height="20" rx="2"></rect>
                <line x1="9" y1="6" x2="9" y2="6.01"></line>
                <line x1="15" y1="6" x2="15" y2="6.01"></line>
                <line x1="9" y1="10" x2="9" y2="10.01"></line>
                <line x1="15" y1="10" x2="15" y2="10.01"></line>
              </svg>
            </div>
            <div class="job-info">
              <h3>${job.title}</h3>
              <p class="company">${job.company} · ${job.salary} · ${job.labels
          .map((lbl) => `<span class="tag">${lbl}</span>`)
          .join(" ")}</p>
            </div>
          </div>
          <div class="job-actions">
            <button type="button" class="bookmark-btn ${saved ? "saved" : ""}" data-save-id="${job.id}" title="${saved ? "Quitar de guardados" : "Guardar vacante"}">
              <svg class="icon-sm" viewBox="0 0 24 24" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </button>
            <button type="button" class="${applied ? "btn-applied" : "btn-outline"} student-apply-btn" data-id="${job.id}">
              ${applied ? "Postulado ✓" : "Postular"}
            </button>
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll("[data-save-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.saveId;
        if (state.savedJobIds.has(id)) {
          state.savedJobIds.delete(id);
        } else {
          state.savedJobIds.add(id);
        }
        renderStudentJobs();
      });
    });

    container.querySelectorAll(".student-apply-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const job = state.studentJobs.find((j) => j.id === btn.dataset.id);
        if (job) {
          toggleApplication(job.id, job.title, job.company, "Estudiantes");
          renderAllViews();
        }
      });
    });
  }

  document.getElementById("student-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    renderStudentJobs();
  });

  searchInput.addEventListener("input", renderStudentJobs);

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderStudentJobs();
  });

  filterCheckboxes.forEach((cb) => cb.addEventListener("change", renderStudentJobs));

  document.getElementById("reset-filters-btn").addEventListener("click", () => {
    filterCheckboxes.forEach((cb) => (cb.checked = false));
    searchInput.value = "";
    renderStudentJobs();
  });

  document.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const preset = chip.dataset.filterPreset;
      filterCheckboxes.forEach((cb) => {
        cb.checked = preset !== "all" && cb.value === preset;
      });
      renderStudentJobs();
    });
  });

  /* Panel de Cursos en Capacítate */
  const coursesPanel = document.getElementById("courses-panel");
  document.getElementById("toggle-courses-btn").addEventListener("click", () => {
    coursesPanel.classList.toggle("hidden");
    renderCourses();
  });
  document.getElementById("close-courses-btn").addEventListener("click", () => {
    coursesPanel.classList.add("hidden");
  });

  function renderCourses() {
    const grid = document.getElementById("courses-grid");
    grid.innerHTML = state.courses
      .map((course) => {
        const enrolled = state.enrolledCourseIds.has(course.id);
        return `
        <div class="card">
          <span class="badge-turquoise">${course.level} · ${course.duration}</span>
          <h4 style="margin: 0.6rem 0; color: var(--violet-10);">${course.title}</h4>
          <button type="button" class="${enrolled ? "btn-applied" : "btn-primary"} full-width enroll-course-btn" data-id="${course.id}">
            ${enrolled ? "Inscrito ✓" : "Inscribirme gratis"}
          </button>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".enroll-course-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (state.enrolledCourseIds.has(id)) {
          state.enrolledCourseIds.delete(id);
        } else {
          state.enrolledCourseIds.add(id);
        }
        renderCourses();
      });
    });
  }

  /* ==========================================================================
     4. SEGMENTO 2: PROFESIONALES CON EXPERIENCIA
  ========================================================================== */
  document.querySelectorAll(".pro-tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pro-tool-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const targetPanel = btn.dataset.proPanel;
      document.querySelectorAll(".pro-dynamic-panel").forEach((panel) => {
        panel.classList.toggle("hidden", panel.id !== targetPanel);
      });
    });
  });

  function renderComparator() {
    const pillsContainer = document.getElementById("offer-selector-pills");
    const headRow = document.getElementById("compare-table-head");
    const bodyEl = document.getElementById("compare-table-body");

    pillsContainer.innerHTML = state.proOffers
      .map(
        (offer) => `
        <button type="button" class="offer-pill ${offer.selectedForCompare ? "selected" : ""}" data-offer-id="${offer.id}">
          ${offer.selectedForCompare ? "✓" : "+"} ${offer.role}
        </button>`
      )
      .join("");

    pillsContainer.querySelectorAll(".offer-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const offer = state.proOffers.find((o) => o.id === pill.dataset.offerId);
        const activeCount = state.proOffers.filter((o) => o.selectedForCompare).length;
        if (offer.selectedForCompare && activeCount <= 1) return;
        offer.selectedForCompare = !offer.selectedForCompare;
        renderComparator();
      });
    });

    const selectedOffers = state.proOffers.filter((o) => o.selectedForCompare);

    headRow.innerHTML = `<th>Criterio</th>` + selectedOffers.map((o) => `<th>${o.role}<br><small>${o.company}</small></th>`).join("");

    const rows = [
      { label: "Compensación mensual", key: "salary" },
      { label: "Modalidad de trabajo", key: "modality" },
      { label: "Paquete de beneficios", key: "benefits" },
      { label: "Compatibilidad perfil IA", key: "match" }
    ];

    bodyEl.innerHTML =
      rows
        .map(
          (row) => `
          <tr>
            <td><strong>${row.label}</strong></td>
            ${selectedOffers.map((o) => `<td>${o[row.key]}</td>`).join("")}
          </tr>`
        )
        .join("") +
      `<tr>
        <td><strong>Acción</strong></td>
        ${selectedOffers
          .map((o) => {
            const applied = hasApplied(o.id);
            return `<td><button type="button" class="${applied ? "btn-applied" : "btn-primary"} btn-sm pro-apply-btn" data-id="${o.id}">${applied ? "Postulado ✓" : "Postular ahora"}</button></td>`;
          })
          .join("")}
      </tr>`;

    bodyEl.querySelectorAll(".pro-apply-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const offer = state.proOffers.find((o) => o.id === btn.dataset.id);
        if (offer) {
          toggleApplication(offer.id, offer.role, offer.company, "Profesionales");
          renderAllViews();
        }
      });
    });
  }

  function renderProApplications() {
    const list = document.getElementById("pro-applications-list");
    if (state.applications.length === 0) {
      list.innerHTML = `<div class="empty-state">No tienes postulaciones registradas. Postula desde el comparador o el Asistente IA.</div>`;
      return;
    }

    list.innerHTML = state.applications
      .map(
        (app) => `
        <div class="job-card">
          <div>
            <h3>${app.title}</h3>
            <p class="company">${app.company} · Ruta: ${app.segment}</p>
          </div>
          <div class="job-actions">
            <span class="badge-turquoise">${app.status}</span>
            <button type="button" class="btn-outline btn-sm pro-withdraw-btn" data-id="${app.id}">Retirar</button>
          </div>
        </div>`
      )
      .join("");

    list.querySelectorAll(".pro-withdraw-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleApplication(btn.dataset.id, "", "", "");
        renderAllViews();
      });
    });
  }

  function renderSeniorAssistantOffers() {
    const drawer = document.getElementById("senior-offers-drawer");
    drawer.innerHTML = state.proOffers
      .slice(0, 2)
      .map((offer) => {
        const applied = hasApplied(offer.id);
        return `
        <div class="senior-offer-card">
          <div>
            <strong>• ${offer.role}</strong>
            <p class="company">${offer.company} · ${offer.salary} · ${offer.modality}</p>
          </div>
          <button type="button" class="${applied ? "btn-applied" : "btn-outline"} btn-sm ai-pro-apply-btn" data-id="${offer.id}">
            ${applied ? "Postulado ✓" : "Postular"}
          </button>
        </div>`;
      })
      .join("");

    drawer.querySelectorAll(".ai-pro-apply-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const offer = state.proOffers.find((o) => o.id === btn.dataset.id);
        if (offer) {
          toggleApplication(offer.id, offer.role, offer.company, "Profesionales");
          renderAllViews();
        }
      });
    });
  }

  document.getElementById("toggle-senior-offers-btn").addEventListener("click", (e) => {
    const drawer = document.getElementById("senior-offers-drawer");
    drawer.classList.toggle("hidden");
    e.target.textContent = drawer.classList.contains("hidden") ? "Ver más →" : "Ocultar ↑";
  });

  /* Alertas de empleo */
  const alertsToggle = document.getElementById("job-alerts-toggle");
  const alertsForm = document.getElementById("alerts-config-form");

  alertsToggle.addEventListener("change", () => {
    alertsForm.classList.toggle("hidden", !alertsToggle.checked);
  });

  alertsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const saveBtn = alertsForm.querySelector("button[type='submit']");
    const originalText = saveBtn.textContent;
    saveBtn.textContent = "Alerta guardada ✓";
    setTimeout(() => {
      saveBtn.textContent = originalText;
    }, 1800);
  });

  /* ==========================================================================
     5. SEGMENTO 3: CAMBIO DE SECTOR (RECONVERSIÓN)
  ========================================================================== */
  function activateReconversionStep(stepPanelId) {
    document.querySelectorAll(".step-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.stepTarget === stepPanelId);
    });
    document.querySelectorAll(".reconversion-workspace").forEach((ws) => {
      ws.classList.toggle("hidden", ws.id !== stepPanelId);
    });
  }

  document.querySelectorAll("[data-step-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activateReconversionStep(btn.dataset.stepTarget);
    });
  });

  /* Evaluación de habilidades -> Recalcula afinidad y pasa al Paso 2 */
  document.getElementById("skills-assessment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const checkedSkills = Array.from(e.target.querySelectorAll("input[name='skill']:checked")).map((i) => i.value);

    const scoreProyectos = Math.min(98, 68 + (checkedSkills.includes("liderazgo") ? 14 : 0) + (checkedSkills.includes("procesos") ? 14 : 0));
    const scoreDatos = Math.min(98, 65 + (checkedSkills.includes("datos") ? 16 : 0) + (checkedSkills.includes("resolucion") ? 14 : 0));
    const scoreUx = Math.min(98, 64 + (checkedSkills.includes("empatia") ? 16 : 0) + (checkedSkills.includes("creatividad") ? 16 : 0));

    document.getElementById("recommended-sectors-summary").innerHTML = `
      <li>✓ Gestión de proyectos (${scoreProyectos}% afinidad)</li>
      <li>✓ Análisis de datos (${scoreDatos}% afinidad)</li>
      <li>✓ Experiencia de usuario (${scoreUx}% afinidad)</li>
    `;

    activateReconversionStep("step-panel-2");
  });

  /* Filtro de vacantes de reconversión (Paso 2) */
  let activeSectorFilter = "all";

  document.querySelectorAll(".sector-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".sector-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeSectorFilter = pill.dataset.sector;
      renderReconversionJobs();
    });
  });

  function renderReconversionJobs() {
    const list = document.getElementById("reconversion-jobs-list");
    const filtered = state.reconversionJobs.filter(
      (j) => activeSectorFilter === "all" || j.sector === activeSectorFilter
    );

    list.innerHTML = filtered
      .map((job) => {
        const applied = hasApplied(job.id);
        return `
        <article class="job-card">
          <div>
            <span class="tag">${job.sectorLabel}</span>
            <h3 style="margin-top: 0.35rem;">${job.title}</h3>
            <p class="company">${job.company} · ${job.note}</p>
          </div>
          <button type="button" class="${applied ? "btn-applied" : "btn-primary"} rec-apply-btn" data-id="${job.id}">
            ${applied ? "Postulado ✓" : "Postular"}
          </button>
        </article>`;
      })
      .join("");

    list.querySelectorAll(".rec-apply-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const job = state.reconversionJobs.find((j) => j.id === btn.dataset.id);
        if (job) {
          toggleApplication(job.id, job.title, job.company, "Cambio de sector");
          renderAllViews();
        }
      });
    });
  }

  /* Plan de reconversión de 12 semanas (Paso 3) */
  function renderRoadmap() {
    const list = document.getElementById("reconversion-roadmap-list");
    const completedCount = state.roadmapSteps.filter((s) => s.done).length;
    const pct = Math.round((completedCount / state.roadmapSteps.length) * 100);

    document.getElementById("plan-progress-label").textContent = `Progreso: ${pct}%`;
    document.getElementById("plan-progress-bar").style.width = `${pct}%`;

    list.innerHTML = state.roadmapSteps
      .map(
        (step) => `
        <div class="roadmap-item">
          <label>
            <input type="checkbox" data-rm-id="${step.id}" ${step.done ? "checked" : ""} />
            <span>${step.title}</span>
          </label>
          <span class="badge-turquoise">${step.week}</span>
        </div>`
      )
      .join("");

    list.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const step = state.roadmapSteps.find((s) => s.id === cb.dataset.rmId);
        if (step) {
          step.done = cb.checked;
          renderRoadmap();
        }
      });
    });
  }

  /* ==========================================================================
     INICIALIZACIÓN GLOBAL
  ========================================================================== */
  function renderAllViews() {
    updateGlobalBadges();
    renderStudentJobs();
    renderComparator();
    renderProApplications();
    renderSeniorAssistantOffers();
    renderReconversionJobs();
    renderRoadmap();
  }

  renderAllViews();
});
