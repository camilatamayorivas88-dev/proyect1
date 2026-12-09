document.addEventListener("DOMContentLoaded", () => {
  const toastEl = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.add("hidden");
    }, 2600);
  }

  /* 1. Navegación entre las 3 interfaces */
  const segmentButtons = document.querySelectorAll(".segment-btn");
  const interfaceViews = document.querySelectorAll(".interface-view");

  segmentButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;

      segmentButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      interfaceViews.forEach((view) => {
        view.classList.toggle("active", view.id === targetId);
      });
    });
  });

  /* 2. Selección interactiva en botones al hacer clic */
  const selectableButtons = document.querySelectorAll(".selectable-btn");
  selectableButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Si pertenece a una barra de navegación o pasos, alterna grupo exclusivo
      if (btn.classList.contains("nav-item")) {
        const siblingNavs = btn.parentElement.querySelectorAll(".nav-item");
        siblingNavs.forEach((n) => n.classList.remove("active"));
        btn.classList.add("active");
        showToast(`Sección seleccionada: ${btn.textContent.trim()}`);
        return;
      }

      if (btn.classList.contains("step-pill")) {
        const siblingSteps = btn.parentElement.querySelectorAll(".step-pill");
        siblingSteps.forEach((s) => s.classList.remove("active"));
        btn.classList.add("active");
        showToast(`Paso ${btn.dataset.step} seleccionado`);
        return;
      }

      // Alternar estado seleccionado en botones generales
      btn.classList.toggle("selected");
    });
  });

  /* 3. Botones "Postular" y "Guardar" en Interfaz 1 */
  document.querySelectorAll(".apply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.dataset.role;
      const isApplied = btn.classList.contains("selected");
      btn.textContent = isApplied ? "Postulado ✓" : "Postular";
      showToast(
        isApplied
          ? `¡Postulación enviada para ${role}!`
          : `Postulación cancelada para ${role}`
      );
    });
  });

  document.querySelectorAll(".bookmark-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const saved = btn.classList.contains("selected");
      showToast(saved ? "Oferta guardada en favoritos" : "Oferta quitada de favoritos");
    });
  });

  /* 4. Filtro y búsqueda en tiempo real (Interfaz 1) */
  const filterCheckboxes = document.querySelectorAll(".job-filter");
  const searchInput = document.getElementById("job-search-input");
  const searchBtn = document.getElementById("job-search-btn");
  const jobCards = document.querySelectorAll(".job-card");
  const noJobsMsg = document.getElementById("no-jobs-msg");

  function filterJobs() {
    const activeFilters = Array.from(filterCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);
    const query = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    jobCards.forEach((card) => {
      const tags = card.dataset.tags.split(" ");
      const title = card.dataset.title;

      const matchesFilter =
        activeFilters.length === 0 ||
        activeFilters.some((filter) => tags.includes(filter));
      const matchesSearch = query === "" || title.includes(query);

      if (matchesFilter && matchesSearch) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    noJobsMsg.classList.toggle("hidden", visibleCount > 0);
  }

  filterCheckboxes.forEach((cb) => cb.addEventListener("change", filterJobs));
  searchInput.addEventListener("input", filterJobs);
  searchBtn.addEventListener("click", () => {
    filterJobs();
    showToast("Búsqueda actualizada");
  });

  /* 5. Interruptor de Alertas de Empleo (Interfaz 2) */
  const alertsToggle = document.getElementById("job-alerts-toggle");
  if (alertsToggle) {
    alertsToggle.addEventListener("change", () => {
      showToast(
        alertsToggle.checked
          ? "Alertas de empleo activadas"
          : "Alertas de empleo desactivadas"
      );
    });
  }

  /* 6. Modal informativo para botones de acción ("Ver cursos", "Comparar", etc.) */
  const modal = document.getElementById("info-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const confirmModalBtn = document.getElementById("confirm-modal-btn");

  document.querySelectorAll(".action-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      modalTitle.textContent = btn.dataset.title;
      modalBody.textContent = btn.dataset.desc;
      modal.classList.remove("hidden");
    });
  });

  function closeModal() {
    modal.classList.add("hidden");
  }

  closeModalBtn.addEventListener("click", closeModal);
  confirmModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
});
