/* ============================================================
   Smart Biology — motor de navegación del slide deck
   - Deriva las diapositivas del DOM (agregar un <section.slide>
     "simplemente funciona").
   - Navegación: teclado, botones prev/next y nodos superiores.
   ============================================================ */
(function () {
  "use strict";

  const track       = document.getElementById("track");
  const slides      = Array.from(track.querySelectorAll(".slide"));
  const nodesList   = document.getElementById("nodes");
  const sectionTitle = document.getElementById("sectionTitle");
  const prevBtn     = document.getElementById("prevBtn");
  const nextBtn     = document.getElementById("nextBtn");
  const pagerCurrent = document.getElementById("pagerCurrent");
  const pagerTotal  = document.getElementById("pagerTotal");

  const total = slides.length;
  let current = 0;

  // clave para recordar la diapositiva actual al recargar (F5)
  const SLIDE_KEY = "smartbio.slide";

  /* ---- Construir los nodos de sección (uno por diapositiva) ---- */
  const nodeEls = slides.map(function (slide, i) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "node";
    const name = slide.dataset.section || ("Sección " + (i + 1));
    btn.setAttribute("aria-label", "Ir a: " + name);
    btn.addEventListener("click", function () { goTo(i); });
    li.appendChild(btn);
    nodesList.appendChild(li);
    return btn;
  });

  pagerTotal.textContent = String(total);

  /* ---- Reiniciar la animación de intro de la diapositiva 1 ---- */
  function playIntro() {
    const intro = document.querySelector(".slide--intro");
    if (!intro) return;
    intro.classList.remove("playing");
    // forzar reflow para reiniciar las animaciones CSS
    void intro.offsetWidth;
    intro.classList.add("playing");
  }

  /* ---- Ir a una diapositiva ---- */
  /**
   * Muestra la diapositiva indicada y actualiza los controles de navegación.
   *
   * @param {number} index Índice de la diapositiva que se quiere mostrar.
   */
  function goTo(index) {
    const target = Math.max(0, Math.min(total - 1, index));
    const isSame = target === current;
    current = target;

    // recordar la posición para sobrevivir a un F5
    try { sessionStorage.setItem(SLIDE_KEY, String(current)); } catch (e) {}

    track.style.transform = "translateX(" + (-current * 100) + "%)";

    // pager
    pagerCurrent.textContent = String(current + 1);

    // título de la sección actual
    const active = slides[current];
    sectionTitle.textContent = active.dataset.section === "Índice"
      ? "Hoja de ruta"
      : active.dataset.section || "";
    sectionTitle.classList.toggle("is-index", active.dataset.section === "Índice");
    sectionTitle.classList.toggle("is-backend", active.dataset.section === "Organización del backend");
    sectionTitle.classList.toggle("is-blueprint", active.dataset.section === "Blueprints y rutas");
    sectionTitle.classList.toggle("is-mvc", active.dataset.section.startsWith("Patrón MVC"));
    sectionTitle.classList.toggle("is-ai", active.dataset.section === "Metodología y flujo");
    sectionTitle.classList.toggle("is-prg", active.dataset.section === "Flujo PRG");

    // estado de los nodos
    nodeEls.forEach(function (n, i) {
      n.classList.toggle("is-active", i === current);
      n.classList.toggle("is-visited", i < current);
    });

    // botones en los extremos
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    // re-ejecutar la animación de intro al entrar a la diapositiva Smart Biology
    if (active.classList.contains("slide--intro")) playIntro();
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  /* ---- Eventos ---- */
  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  document.addEventListener("keydown", function (e) {
    // no interceptar si el foco está en un enlace/campo editable
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
      case "Spacebar":
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        e.preventDefault();
        prev();
        break;
      case "Home":
        e.preventDefault();
        goTo(0);
        break;
      case "End":
        e.preventDefault();
        goTo(total - 1);
        break;
      default:
        break;
    }
  });

  /* ---- Soporte táctil básico (swipe horizontal) ---- */
  let touchX = null;
  track.addEventListener("touchstart", function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  track.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 60) { dx < 0 ? next() : prev(); }
    touchX = null;
  }, { passive: true });

  /* ---- Init: restaurar la diapositiva guardada (persiste al recargar) ---- */
  let startIndex = 0;
  try {
    const saved = parseInt(sessionStorage.getItem(SLIDE_KEY), 10);
    if (!isNaN(saved)) startIndex = saved;
  } catch (e) {}

  if (startIndex > 0) {
    // colocar sin animar el barrido desde la primera diapositiva
    track.style.transition = "none";
    goTo(startIndex);
    void track.offsetWidth; // forzar reflow
    track.style.transition = "";
  } else {
    goTo(0);
  }
})();
