/**
 * OKUPA AWARDS 2026 - LÓGICA PRINCIPAL DE LA APLICACIÓN
 * Manejo reactivo de votos, validación, localStorage, webhook y confeti.
 */

// Estado global de la aplicación
const AppState = {
  voterName: "",
  votes: {}, // { categoryId: nomineeId }
  hasVoted: false
};

// Elementos DOM principales
let dom = {};

/**
 * ============================================================================
 * FOTOS: perfiles, nominados y avatares de respaldo
 * ============================================================================
 */

// Genera un avatar SVG (data URI) con las iniciales, en tonos dorados de gala.
function initialsAvatar(name) {
  const initials = String(name || "?")
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join("") || "?";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2a2418"/><stop offset="1" stop-color="#0d0d12"/>
    </linearGradient></defs>
    <rect width="200" height="200" fill="url(#g)"/>
    <text x="100" y="100" dy=".35em" text-anchor="middle" font-family="Georgia, serif"
      font-size="80" font-weight="700" fill="#d4af37">${initials}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Atributo onerror para <img>: si la foto no existe, cae al avatar de iniciales.
function imgFallbackAttr(name) {
  const safe = String(name || "").replace(/["'\\<>]/g, "");
  return `onerror="this.onerror=null;this.src=initialsAvatar('${safe}')"`;
}

function getProfileById(id) {
  return (OKUPA_DATA.profiles || []).find(p => p.id === id);
}

// Lista de perfiles referenciados por un nominado (acepta string o array).
function getNomineeProfiles(nominee) {
  const ids = Array.isArray(nominee.profiles)
    ? nominee.profiles
    : (nominee.profiles ? [nominee.profiles] : []);
  return ids.map(getProfileById).filter(Boolean);
}

// HTML de la imagen de un nominado: foto propia, foto(s) de perfil o iniciales.
function renderNomineeMedia(nominee) {
  const imgClass = "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105";

  if (nominee.image) {
    return `<img src="${nominee.image}" alt="${nominee.name}" loading="lazy" class="${imgClass}" ${imgFallbackAttr(nominee.name)} />`;
  }

  const profiles = getNomineeProfiles(nominee);
  if (profiles.length === 1) {
    const p = profiles[0];
    return `<img src="${p.avatar}" alt="${p.name}" loading="lazy" class="${imgClass} object-[50%_40%]" ${imgFallbackAttr(p.name)} />`;
  }
  if (profiles.length > 1) {
    const shown = profiles.slice(0, 4);
    const cols = shown.length === 2 ? "grid-cols-2 grid-rows-1" : "grid-cols-2 grid-rows-2";
    return `<div class="w-full h-full grid ${cols} gap-0.5 bg-black transition-transform duration-500 group-hover:scale-105">
      ${shown.map((p, i) => `
        <img src="${p.avatar}" alt="${p.name}" loading="lazy"
          class="w-full h-full object-cover object-[50%_40%] ${shown.length === 3 && i === 0 ? "row-span-2" : ""}"
          ${imgFallbackAttr(p.name)} />`).join("")}
    </div>`;
  }

  return `<img src="${initialsAvatar(nominee.subtitle || nominee.name)}" alt="${nominee.name}" class="${imgClass}" />`;
}

// Inicialización cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  cacheDOMElements();
  initCountdown();
  populateFriendsDropdown();
  renderCategories();
  renderNostalgia();
  renderProfiles();
  renderRankings();
  checkExistingVote();
  setupEventListeners();
  initPageRouter();
  if (window.lucide) {
    window.lucide.createIcons();
  }
});

/**
 * Enrutador de Páginas / Secciones (SPA)
 */
function initPageRouter() {
  window.addEventListener("hashchange", () => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      window.navigateToPage(hash, false);
    }
  });

  // Carga inicial basada en la URL o por defecto 'inicio'
  const initialHash = window.location.hash.replace("#", "") || "inicio";
  window.navigateToPage(initialHash, false);
}

/**
 * Cambia suavemente entre páginas (Inicio, Votar, Archivo Histórico) con animación
 */
window.navigateToPage = function(pageName, updateHash = true) {
  const validPages = ["inicio", "votar", "historico"];
  const targetName = validPages.includes(pageName) ? pageName : "inicio";

  // Ocultar todas las páginas
  document.querySelectorAll(".page-view").forEach(page => {
    page.classList.remove("active");
  });

  // Mostrar la página destino con animación de entrada
  const targetPage = document.getElementById(`page-${targetName}`);
  if (targetPage) {
    targetPage.classList.add("active");
  }

  // Actualizar estado activo en los botones de navegación
  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.classList.remove("active");
  });
  const activeTab = document.getElementById(`nav-btn-${targetName}`);
  if (activeTab) {
    activeTab.classList.add("active");
  }

  // Actualizar el hash en la URL para permitir compartir enlaces directos y volver atrás
  if (updateHash && window.location.hash !== `#${targetName}`) {
    window.location.hash = targetName;
  }

  // Scroll suave hacia arriba
  window.scrollTo({ top: 0, behavior: "smooth" });

  // Re-crear iconos de Lucide en la vista activa
  if (window.lucide) {
    window.lucide.createIcons();
  }
};

/**
 * Cachea referencias a elementos DOM para mejor rendimiento
 */
function cacheDOMElements() {
  dom = {
    // Secciones
    votingSection: document.getElementById("voting-section"),
    alreadyVotedSection: document.getElementById("already-voted-section"),
    categoriesContainer: document.getElementById("categories-container"),
    nostalgiaContainer: document.getElementById("nostalgia-container"),
    summaryVotesList: document.getElementById("summary-votes-list"),

    // Identificación
    friendSelect: document.getElementById("friend-select"),
    customNameInput: document.getElementById("custom-name-input"),
    voterNameDisplay: document.getElementById("voter-name-display"),

    // Progreso y Envío
    progressBar: document.getElementById("voting-progress-bar"),
    progressText: document.getElementById("voting-progress-text"),
    submitBtn: document.getElementById("submit-votes-btn"),
    validationNotice: document.getElementById("validation-notice"),

    // Cuenta regresiva
    countdownDays: document.getElementById("countdown-days"),
    countdownHours: document.getElementById("countdown-hours"),
    countdownMinutes: document.getElementById("countdown-minutes"),
    countdownSeconds: document.getElementById("countdown-seconds"),

    // Admin / Testing
    adminResetBtn: document.getElementById("admin-reset-btn"),
    shareWhatsappBtn: document.getElementById("share-whatsapp-btn")
  };
}

/**
 * Cuenta regresiva dinámica
 */
function initCountdown() {
  const targetDate = new Date(OKUPA_DATA.config.votingDeadline).getTime();

  function update() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      if (dom.countdownDays) dom.countdownDays.textContent = "00";
      if (dom.countdownHours) dom.countdownHours.textContent = "00";
      if (dom.countdownMinutes) dom.countdownMinutes.textContent = "00";
      if (dom.countdownSeconds) dom.countdownSeconds.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (dom.countdownDays) dom.countdownDays.textContent = String(days).padStart(2, "0");
    if (dom.countdownHours) dom.countdownHours.textContent = String(hours).padStart(2, "0");
    if (dom.countdownMinutes) dom.countdownMinutes.textContent = String(minutes).padStart(2, "0");
    if (dom.countdownSeconds) dom.countdownSeconds.textContent = String(seconds).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/**
 * Carga el selector de amigos
 */
function populateFriendsDropdown() {
  if (!dom.friendSelect) return;

  dom.friendSelect.innerHTML = `<option value="" disabled selected>👉 Selecciona tu nombre...</option>`;

  OKUPA_DATA.friends.forEach(friend => {
    const option = document.createElement("option");
    option.value = friend.name;
    option.textContent = friend.name;
    dom.friendSelect.appendChild(option);
  });

  const customOption = document.createElement("option");
  customOption.value = "__custom__";
  customOption.textContent = "✍️ No estoy en la lista / Escribir apodo";
  dom.friendSelect.appendChild(customOption);
}

/**
 * Renderiza las categorías y tarjetas de nominados
 */
function renderCategories() {
  if (!dom.categoriesContainer) return;

  dom.categoriesContainer.innerHTML = "";

  OKUPA_DATA.categories.forEach(category => {
    const categoryCard = document.createElement("div");
    categoryCard.className = "category-block glass-panel rounded-2xl p-6 sm:p-8 relative overflow-hidden transition-all duration-300";
    categoryCard.id = `category-card-${category.id}`;

    // Encabezado de la categoría
    const isRuby = category.badgeColor === "ruby";
    const badgeBg = isRuby 
      ? "bg-red-950/60 text-red-300 border-red-500/40" 
      : "bg-amber-950/60 text-amber-300 border-amber-500/40";
    const typeLabel = category.type === "mencion" ? "Mención Honorífica" : "Terna";
    // Con 3 opciones usamos 3 columnas para no dejar un hueco en la grilla
    const gridCols = category.nominees.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
    const titleGradient = isRuby ? "text-ruby-gradient" : "text-gold-gradient";

    categoryCard.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${badgeBg} mb-2">
            <i data-lucide="${category.icon || 'trophy'}" class="w-3.5 h-3.5"></i>
            <span>${typeLabel}</span>
          </div>
          <h3 class="text-2xl sm:text-3xl font-bold font-gala ${titleGradient}">${category.title}</h3>
          <p class="text-slate-400 text-sm sm:text-base mt-1">${category.description}</p>
        </div>
        <div id="status-badge-${category.id}" class="self-start md:self-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-800/80 text-slate-400 border border-slate-700/60 flex items-center gap-1.5 whitespace-nowrap">
          <span class="w-2 h-2 rounded-full bg-slate-500"></span>
          <span>Pendiente de voto</span>
        </div>
      </div>

      <!-- Grid de Nominados -->
      <div class="grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-4 sm:gap-6">
        ${category.nominees.map(nominee => `
          <div 
            class="nominee-card p-4 flex flex-col justify-between group" 
            data-category="${category.id}" 
            data-nominee="${nominee.id}"
            onclick="handleNomineeSelect('${category.id}', '${nominee.id}')"
          >
            <!-- Badge de Selección (Checked) -->
            <div class="selection-badge absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-lg font-bold">
              <i data-lucide="check" class="w-5 h-5 stroke-[3]"></i>
            </div>

            <!-- Imagen del Nominado -->
            <div class="relative w-full aspect-video sm:aspect-square rounded-xl overflow-hidden mb-3 border border-white/10 card-image-wrapper transition-all duration-300">
              ${renderNomineeMedia(nominee)}
              <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              ${nominee.subtitle ? `
              <div class="absolute bottom-2 left-2 right-2">
                <span class="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-black/60 text-amber-200 border border-amber-500/20 backdrop-blur-sm">
                  ${nominee.subtitle}
                </span>
              </div>` : ""}
            </div>

            <!-- Datos del Nominado -->
            <div>
              <h4 class="text-base sm:text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                ${nominee.name}
              </h4>
              ${nominee.desc ? `
              <p class="text-xs text-slate-300 mt-1 line-clamp-3 leading-relaxed">
                ${nominee.desc}
              </p>` : ""}
            </div>

            <!-- Botón táctil dentro de la tarjeta -->
            <div class="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-amber-300">
              <span class="card-action-text">Toca para elegir</span>
              <i data-lucide="chevron-right" class="w-4 h-4 transition-transform group-hover:translate-x-1"></i>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    dom.categoriesContainer.appendChild(categoryCard);
  });

  updateProgress();
}

/**
 * Maneja la selección de un nominado
 */
window.handleNomineeSelect = function(categoryId, nomineeId) {
  // Guardar en estado
  AppState.votes[categoryId] = nomineeId;

  // Actualizar UI de tarjetas de esa categoría
  const categoryCard = document.getElementById(`category-card-${categoryId}`);
  if (!categoryCard) return;

  const cards = categoryCard.querySelectorAll(".nominee-card");
  cards.forEach(card => {
    const cardNomineeId = card.getAttribute("data-nominee");
    const actionText = card.querySelector(".card-action-text");
    if (cardNomineeId === nomineeId) {
      card.classList.add("selected");
      if (actionText) actionText.textContent = "¡Seleccionado!";
    } else {
      card.classList.remove("selected");
      if (actionText) actionText.textContent = "Toca para elegir";
    }
  });

  // Actualizar badge de la categoría a "Votado"
  const statusBadge = document.getElementById(`status-badge-${categoryId}`);
  if (statusBadge) {
    statusBadge.className = "self-start md:self-center px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/50 flex items-center gap-1.5 whitespace-nowrap shadow-[0_0_15px_rgba(212,175,55,0.2)]";
    statusBadge.innerHTML = `
      <i data-lucide="check-circle" class="w-3.5 h-3.5 text-amber-400"></i>
      <span>Voto Registrado</span>
    `;
    if (window.lucide) window.lucide.createIcons();
  }

  updateProgress();
  validateForm();
};

/**
 * Actualiza la barra de progreso
 */
function updateProgress() {
  const totalCategories = OKUPA_DATA.categories.length;
  const votedCategoriesCount = Object.keys(AppState.votes).length;
  const percentage = Math.round((votedCategoriesCount / totalCategories) * 100);

  if (dom.progressBar) {
    dom.progressBar.style.width = `${percentage}%`;
  }

  if (dom.progressText) {
    dom.progressText.textContent = `${votedCategoriesCount} de ${totalCategories} categorías votadas (${percentage}%)`;
  }
}

/**
 * Valida si el usuario seleccionó su nombre y votó en todas las categorías
 */
function validateForm() {
  const totalCategories = OKUPA_DATA.categories.length;
  const votedCount = Object.keys(AppState.votes).length;
  const hasName = AppState.voterName.trim().length > 0;
  const allVoted = votedCount === totalCategories;

  if (dom.submitBtn) {
    dom.submitBtn.disabled = !(hasName && allVoted);
  }

  if (dom.validationNotice) {
    if (!hasName) {
      dom.validationNotice.textContent = "⚠️ Por favor, selecciona o escribe tu nombre arriba para identificarte.";
      dom.validationNotice.classList.remove("text-emerald-400");
      dom.validationNotice.classList.add("text-amber-400");
    } else if (!allVoted) {
      const remaining = totalCategories - votedCount;
      dom.validationNotice.textContent = `⚠️ Te falta votar en ${remaining} categoría${remaining > 1 ? 's' : ''} para completar tu boleta.`;
      dom.validationNotice.classList.remove("text-emerald-400");
      dom.validationNotice.classList.add("text-amber-400");
    } else {
      dom.validationNotice.textContent = "✨ ¡Todo listo! Ya podés enviar tus votos definitivos.";
      dom.validationNotice.classList.remove("text-amber-400");
      dom.validationNotice.classList.add("text-emerald-400");
    }
  }
}

/**
 * Configura los event listeners
 */
function setupEventListeners() {
  // Selector de amigo
  if (dom.friendSelect) {
    dom.friendSelect.addEventListener("change", (e) => {
      const val = e.target.value;
      if (val === "__custom__") {
        dom.customNameInput.classList.remove("hidden");
        dom.customNameInput.focus();
        AppState.voterName = dom.customNameInput.value.trim();
      } else {
        dom.customNameInput.classList.add("hidden");
        AppState.voterName = val;
      }
      validateForm();
    });
  }

  // Input de apodo personalizado
  if (dom.customNameInput) {
    dom.customNameInput.addEventListener("input", (e) => {
      AppState.voterName = e.target.value.trim();
      validateForm();
    });
  }

  // Botón de envío de votos
  if (dom.submitBtn) {
    dom.submitBtn.addEventListener("click", handleVoteSubmission);
  }

  // Botón de reseteo para admin / pruebas
  if (dom.adminResetBtn) {
    dom.adminResetBtn.addEventListener("click", () => {
      if (confirm("¿Estás seguro de que deseas reiniciar tu voto local para realizar una nueva prueba?")) {
        adminResetVote();
      }
    });
  }

  // Compartir en WhatsApp
  if (dom.shareWhatsappBtn) {
    dom.shareWhatsappBtn.addEventListener("click", () => {
      const text = encodeURIComponent("¡Ya dejé mis votos para los Okupa Awards 2026! 🏆 Entrá a votar las ternas y menciones de este año.");
      window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
    });
  }

  // Botones de llamada a la acción para votar
  const heroVoteBtn = document.getElementById("hero-vote-cta");
  if (heroVoteBtn) {
    heroVoteBtn.addEventListener("click", () => {
      setTimeout(() => {
        if (dom.friendSelect && !AppState.voterName) {
          dom.friendSelect.focus();
        }
      }, 400);
    });
  }
}

/**
 * Envío de votos y guardado de voto único
 */
async function handleVoteSubmission() {
  if (dom.submitBtn.disabled) return;

  // Estado de carga en el botón
  dom.submitBtn.disabled = true;
  const originalBtnHTML = dom.submitBtn.innerHTML;
  dom.submitBtn.innerHTML = `
    <span class="inline-block animate-spin mr-2">⏳</span>
    <span>Sellando tus votos en la urna...</span>
  `;

  // Construir objeto detallado de votos
  const detailedVotes = [];
  OKUPA_DATA.categories.forEach(cat => {
    const selectedNomineeId = AppState.votes[cat.id];
    const nominee = cat.nominees.find(n => n.id === selectedNomineeId);
    detailedVotes.push({
      categoryId: cat.id,
      categoryTitle: cat.title,
      nomineeId: selectedNomineeId,
      nomineeName: nominee ? nominee.name : "N/A",
      nomineeSubtitle: (nominee && nominee.subtitle) || ""
    });
  });

  const payload = {
    voterName: AppState.voterName,
    editionYear: OKUPA_DATA.config.editionYear,
    timestamp: new Date().toISOString(),
    votes: detailedVotes
  };

  // 1) Enviar la boleta por mail (obligatorio si hay endpoint configurado)
  const emailEndpoint = (OKUPA_DATA.config.voteEmailEndpoint || "").trim();
  if (emailEndpoint && location.protocol !== "file:") {
    try {
      const res = await fetch(emailEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const isLocalhost = ["localhost", "127.0.0.1"].includes(location.hostname);
      if (res.status === 404 && isLocalhost) {
        console.warn("Servidor local sin /api/vote: se omite el envío por mail (solo pruebas).");
      } else if (!res.ok) {
        const info = await res.json().catch(() => ({}));
        throw new Error(info.error || `Error ${res.status}`);
      }
      console.log("Boleta enviada por mail.");
    } catch (err) {
      console.error("No se pudo enviar la boleta por mail:", err);
      dom.submitBtn.innerHTML = originalBtnHTML;
      dom.submitBtn.disabled = false;
      showSubmitError("No pudimos enviar tu voto. Revisá tu conexión y probá de nuevo. (" + err.message + ")");
      return; // No se marca como votado: puede reintentar
    }
  } else {
    console.log("Envío por mail desactivado (sin endpoint o abierto como archivo local).");
  }

  // 2) Intentar enviar al Webhook adicional si está configurado
  if (OKUPA_DATA.config.webhookUrl && OKUPA_DATA.config.webhookUrl.trim() !== "") {
    try {
      await fetch(OKUPA_DATA.config.webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        mode: "no-cors" // Compatible con Google Apps Script redirects
      });
      console.log("Votos enviados exitosamente al webhook.");
    } catch (err) {
      console.warn("No se pudo enviar al webhook, guardando localmente:", err);
    }
  } else {
    console.log("Modo simulación local: Webhook no configurado, guardando en localStorage.");
  }

  // Guardar en localStorage para prevenir votos duplicados
  localStorage.setItem(OKUPA_DATA.config.storageKeyVoted, "true");
  localStorage.setItem(OKUPA_DATA.config.storageKeyVoter, AppState.voterName);
  localStorage.setItem(OKUPA_DATA.config.storageKeyVotes, JSON.stringify(detailedVotes));

  // Lanzar explosión de confeti
  triggerCelebrationConfetti();

  // Transición suave a pantalla de confirmación
  setTimeout(() => {
    showAlreadyVotedScreen(AppState.voterName, detailedVotes);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1000);
}

/**
 * Muestra un mensaje de error debajo del botón de envío
 */
function showSubmitError(message) {
  let box = document.getElementById("submit-error-msg");
  if (!box) {
    box = document.createElement("p");
    box.id = "submit-error-msg";
    box.className = "mt-3 text-sm text-red-300 bg-red-900/30 border border-red-500/40 rounded-xl px-4 py-2 text-center";
    dom.submitBtn.insertAdjacentElement("afterend", box);
  }
  box.textContent = message;
}

/**
 * Comprueba si el usuario ya votó anteriormente en este navegador
 */
function checkExistingVote() {
  const hasVoted = localStorage.getItem(OKUPA_DATA.config.storageKeyVoted) === "true";

  if (hasVoted) {
    const savedVoter = localStorage.getItem(OKUPA_DATA.config.storageKeyVoter) || "Amigo";
    let savedVotes = [];
    try {
      savedVotes = JSON.parse(localStorage.getItem(OKUPA_DATA.config.storageKeyVotes)) || [];
    } catch (e) {
      savedVotes = [];
    }
    showAlreadyVotedScreen(savedVoter, savedVotes);
  } else {
    if (dom.votingSection) dom.votingSection.classList.remove("hidden");
    if (dom.alreadyVotedSection) dom.alreadyVotedSection.classList.add("hidden");
  }
}

/**
 * Muestra la pantalla de agradecimiento y oculta el formulario de votación
 */
function showAlreadyVotedScreen(voterName, votesList) {
  if (dom.votingSection) dom.votingSection.classList.add("hidden");
  if (dom.alreadyVotedSection) dom.alreadyVotedSection.classList.remove("hidden");

  if (dom.voterNameDisplay) {
    dom.voterNameDisplay.textContent = voterName;
  }

  // Renderizar resumen de votos realizados
  if (dom.summaryVotesList) {
    if (votesList && votesList.length > 0) {
      dom.summaryVotesList.innerHTML = votesList.map((item, idx) => `
        <div class="flex items-start sm:items-center justify-between p-3.5 rounded-xl bg-slate-900/60 border border-amber-500/20">
          <div>
            <span class="text-xs uppercase tracking-wider text-amber-400 font-semibold block">${item.categoryTitle}</span>
            <span class="text-white font-bold text-base">${item.nomineeName}</span>
            ${item.nomineeSubtitle ? `<span class="text-slate-400 text-xs block">${item.nomineeSubtitle}</span>` : ""}
          </div>
          <div class="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold whitespace-nowrap ml-3">
            ✓ Tu Voto
          </div>
        </div>
      `).join("");
    } else {
      dom.summaryVotesList.innerHTML = `
        <p class="text-slate-400 text-sm text-center py-4">Tus votos han sido asegurados en la base de datos oficial.</p>
      `;
    }
  }

  if (window.lucide) window.lucide.createIcons();
}

/**
 * Efecto de fuegos artificiales y confeti dorado
 */
function triggerCelebrationConfetti() {
  if (typeof confetti !== "function") return;

  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  const interval = setInterval(function() {
    const timeLeft = animationEnd - Date.now();
    if (timeLeft <= 0) {
      return clearInterval(interval);
    }
    const particleCount = 50 * (timeLeft / duration);
    // Oro, champán, rojo gala y blanco
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#ffd700', '#d4af37', '#ffffff', '#ef4444'] }));
    confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#ffd700', '#d4af37', '#ffffff', '#ef4444'] }));
  }, 250);
}

/**
 * Renderiza el Salón de la Fama / Sección Nostalgia por Año
 */
function renderNostalgia() {
  if (!dom.nostalgiaContainer || !OKUPA_DATA.nostalgiaHistory) return;

  dom.nostalgiaContainer.innerHTML = OKUPA_DATA.nostalgiaHistory.map(edition => `
    <div class="glass-panel-subtle rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between">
      <div>
        <!-- Encabezado de Edición -->
        <div class="flex items-center gap-3 mb-2 pb-3 border-b border-white/10">
          <span class="px-3 py-1 rounded-full text-xs font-black font-gala bg-amber-400 text-black shadow-md">
            ${edition.year}
          </span>
          <div>
            <h4 class="text-lg font-bold text-white font-gala leading-tight">${edition.title}</h4>
            <span class="text-xs text-amber-300/80 italic font-italic-quote">${edition.subtitle}</span>
          </div>
        </div>

        <!-- Categorías Oficiales -->
        <div class="mt-4 mb-5">
          <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2.5">
            <i data-lucide="trophy" class="w-3.5 h-3.5"></i>
            <span>Categorías Oficiales (${edition.categories.length})</span>
          </div>
          <div class="space-y-1.5">
            ${edition.categories.map(c => `
              <div class="p-2 sm:p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between gap-2 text-xs hover:border-amber-500/30 transition">
                <span class="text-slate-300 font-medium">${c.award}</span>
                <span class="text-amber-300 font-bold text-right">${c.winner}</span>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- Menciones Honoríficas -->
        <div>
          <div class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            <i data-lucide="medal" class="w-3.5 h-3.5 text-slate-400"></i>
            <span>Menciones Honoríficas (${edition.mentions.length})</span>
          </div>
          <div class="space-y-1.5">
            ${edition.mentions.map(m => `
              <div class="p-2 sm:p-2.5 rounded-lg bg-slate-900/40 border border-white/5 flex items-center justify-between gap-2 text-xs">
                <span class="text-slate-400">${m.award} <strong class="text-amber-500/80">(m)</strong></span>
                <span class="text-slate-200 font-semibold text-right">${m.winner}</span>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

/**
 * Renderiza los Perfiles de los 8 Amigos
 */
function renderProfiles() {
  const container = document.getElementById("profiles-container");
  if (!container || !OKUPA_DATA.profiles) return;

  container.innerHTML = OKUPA_DATA.profiles.map(p => `
    <div class="glass-panel rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-amber-500/50 transition-all duration-300 group hover:shadow-[0_0_25px_rgba(212,175,55,0.15)] flex flex-col justify-between">
      <div>
        <!-- Cabecera de Perfil -->
        <div class="flex items-start gap-4 mb-4">
          <div class="relative w-16 h-16 rounded-full overflow-hidden border-2 border-amber-500/40 shrink-0 shadow-md">
            <img 
              src="${p.avatar}" 
              alt="${p.name}" 
              class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
              ${imgFallbackAttr(p.name)}
            />
          </div>
          <div>
            <h4 class="text-xl font-bold font-gala text-white group-hover:text-amber-300 transition-colors leading-tight">${p.name}</h4>
            <span class="text-xs text-amber-400 font-semibold block mt-0.5">${p.alias}</span>
            <span class="text-[11px] text-slate-400 block">${p.role}</span>
          </div>
        </div>

        <!-- Medallero Personal -->
        <div class="flex items-center gap-2 mb-3">
          <span class="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold text-xs">
            🏆 ${p.categoriesCount} Categorías
          </span>
          <span class="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs">
            🎖️ ${p.mentionsCount} Menciones
          </span>
        </div>

        <!-- Frase / Bio Cómica -->
        <p class="text-xs text-slate-300 leading-relaxed mb-4 italic bg-black/40 p-3 rounded-xl border border-white/5">
          "${p.bio}"
        </p>
      </div>

      <!-- Historial de Premios -->
      <div class="space-y-1.5 pt-3 border-t border-white/5">
        <span class="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Palmarés del Okupa:</span>
        <div class="flex flex-wrap gap-1.5">
          ${p.awards.map(a => `
            <span class="px-2 py-0.5 rounded text-[10px] font-semibold ${
              a.isMention 
                ? 'bg-slate-800 text-slate-300 border border-slate-700' 
                : 'bg-amber-500/15 text-amber-300 border border-amber-500/40 shadow-sm'
            }">
              ${a.isMention ? '🎖️' : '🏆'} ${a.title}
            </span>
          `).join('')}
        </div>
      </div>
    </div>
  `).join("");
}

/**
 * Renderiza los Rankings y Estadísticas Generales
 */
function renderRankings() {
  const container = document.getElementById("rankings-container");
  if (!container || !OKUPA_DATA.rankings) return;

  const { stats, leaderboard, curiosities } = OKUPA_DATA.rankings;

  container.innerHTML = `
    <!-- Estadísticas Generales -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      ${stats.map(s => `
        <div class="glass-panel rounded-2xl p-4 sm:p-5 text-center border border-white/10">
          <div class="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-2">
            <i data-lucide="${s.icon}" class="w-5 h-5"></i>
          </div>
          <span class="text-2xl sm:text-3xl font-extrabold font-gala text-gold-gradient block">${s.value}</span>
          <span class="text-xs text-white font-bold block mt-0.5">${s.label}</span>
          <span class="text-[10px] text-slate-400 block">${s.sub}</span>
        </div>
      `).join("")}
    </div>

    <!-- Leaderboard / Palmarés General -->
    <div class="glass-panel rounded-2xl p-6 border border-white/10 mb-8">
      <div class="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
        <div class="flex items-center gap-2">
          <i data-lucide="crown" class="w-5 h-5 text-amber-400"></i>
          <h3 class="text-xl font-bold font-gala text-white">Tabla Histórica de Galardones</h3>
        </div>
        <span class="text-xs text-slate-400">Total acumulado (2023 - 2025)</span>
      </div>
      
      <div class="space-y-2.5">
        ${leaderboard.map((item, index) => {
          const medalDisplay = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `<span class="text-slate-500 font-mono font-bold">#${item.rank}</span>`;
          const isTop3 = index < 3;
          return `
            <div class="flex items-center justify-between p-3 sm:p-3.5 rounded-xl ${isTop3 ? 'bg-amber-950/20 border border-amber-500/30' : 'bg-slate-900/60 border border-white/5'} hover:border-amber-500/50 transition">
              <div class="flex items-center gap-3">
                <span class="text-xl font-bold w-8 text-center shrink-0">${medalDisplay}</span>
                <div>
                  <div class="flex items-center gap-2">
                    <h4 class="text-sm sm:text-base font-bold text-white">${item.name}</h4>
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${isTop3 ? 'bg-amber-400 text-black' : 'bg-slate-800 text-slate-300'}">
                      ${item.badge}
                    </span>
                  </div>
                  <span class="text-xs text-slate-400 block mt-0.5">
                    ${item.categories} Categorías • ${item.mentions} Menciones
                  </span>
                </div>
              </div>
              
              <div class="text-right">
                <span class="text-base sm:text-lg font-black font-gala text-amber-400 block">${item.total}</span>
                <span class="text-[9px] uppercase tracking-wider text-slate-500 block">Premios</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <!-- Récords y Curiosidades -->
    <div class="glass-panel-subtle rounded-2xl p-6 border border-white/10">
      <div class="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
        <i data-lucide="sparkles" class="w-5 h-5 text-amber-400"></i>
        <h3 class="text-xl font-bold font-gala text-white">Récords, Dinastías y Curiosidades</h3>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        ${curiosities.map(c => `
          <div class="bg-black/40 p-4 rounded-xl border border-white/5 flex flex-col justify-between">
            <div>
              <h4 class="text-sm font-bold text-amber-300 mb-2">${c.title}</h4>
              <p class="text-xs text-slate-300 leading-relaxed">${c.desc}</p>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

/**
 * Cambia entre las subpestañas del Archivo Histórico
 */
window.switchHistoricoSubtab = function(subtabName) {
  const valid = ['anos', 'perfiles', 'rankings'];
  const target = valid.includes(subtabName) ? subtabName : 'anos';

  // Actualizar botones
  document.querySelectorAll('.subtab-pill').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`subtab-btn-${target}`);
  if (activeBtn) activeBtn.classList.add('active');

  // Actualizar subvistas
  document.querySelectorAll('.historico-subview').forEach(view => view.classList.remove('active'));
  const activeView = document.getElementById(`subview-${target}`);
  if (activeView) activeView.classList.add('active');

  if (window.lucide) window.lucide.createIcons();
};

/**
 * Función para desarrolladores y administradores: Reiniciar el voto local
 */
function adminResetVote() {
  localStorage.removeItem(OKUPA_DATA.config.storageKeyVoted);
  localStorage.removeItem(OKUPA_DATA.config.storageKeyVoter);
  localStorage.removeItem(OKUPA_DATA.config.storageKeyVotes);
  AppState.voterName = "";
  AppState.votes = {};
  location.reload();
}
