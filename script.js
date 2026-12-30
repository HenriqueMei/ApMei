/* ============================================================================
   ApMei — Interatividade Liquid Glass & Flip 3D para Pix
   Simples, modular e sem dependências externas (ideal para GitHub Pages).
   ============================================================================ */

/* ----------------------------------------------------------------------------
   CONFIGURAÇÃO RÁPIDA (OPCIONAL)
   Se quiser exibir um botão "Copiar chave Pix" no verso de todos os cards,
   basta colocar sua chave Pix entre as aspas abaixo.
   Se deixar vazio (""), apenas a imagem img/pix.png será exibida.
   ---------------------------------------------------------------------------- */
const PIX_CONFIG = {
  chave: "", // Exemplo: "seuemail@exemplo.com" ou CPF/telefone/chave aleatória
  nomeRecebedor: "", // Exemplo: "Mei"
  imagemPadrao: "img/pix.png",
};

const THEME_STORAGE_KEY = "apmei-theme";

// Aplica o tema salvo imediatamente (evita flash branco/escuro ao trocar de página)
applyInitialTheme();

document.addEventListener("DOMContentLoaded", () => {
  injectLiquidGlassFilter();
  setupThemeToggle();
  setupPageTransitions();
  setupSpecularHover();
  setupGiftCards();
  setupImageFallbacks();
  setupPixModal();
});

/* ----------------------------------------------------------------------------
   0. Tema Claro / Escuro (apenas ícone de Lua / Sol)
   ---------------------------------------------------------------------------- */
function applyInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
      return;
    }
  } catch {}

  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
}

function setupThemeToggle() {
  if (document.querySelector(".theme-toggle-btn")) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle-btn specular-surface";
  btn.setAttribute("aria-label", "Alternar tema claro e escuro");
  btn.setAttribute("title", "Alternar tema");
  btn.innerHTML = `
    <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
    <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  `;

  btn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#0a1b2e" : "#74c0fc");

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {}
  });

  document.body.appendChild(btn);
}

/* ----------------------------------------------------------------------------
   1. Filtro SVG de Refração (efeito Apple Liquid Glass em bordas)
   ---------------------------------------------------------------------------- */
function injectLiquidGlassFilter() {
  if (document.getElementById("liquid-glass-svg-defs")) return;

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("id", "liquid-glass-svg-defs");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.style.overflow = "hidden";
  svg.style.pointerEvents = "none";

  svg.innerHTML = `
    <defs>
      <filter id="liquid-refraction" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.012 0.018"
          numOctaves="2"
          seed="7"
          result="noise"
        />
        <feGaussianBlur in="noise" stdDeviation="2.2" result="softNoise" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="softNoise"
          scale="8"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </defs>
  `;

  document.body.prepend(svg);
}

/* ----------------------------------------------------------------------------
   2. Transições suaves entre páginas (funciona mesmo sem View Transitions API)
   ---------------------------------------------------------------------------- */
function setupPageTransitions() {
  const supportsViewTransition = "startViewTransition" in document;

  if (!supportsViewTransition) {
    document.body.classList.add("page-entering");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove("page-entering");
      });
    });
  }

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving", "page-entering");
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      link.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (supportsViewTransition) return;

    event.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
}

/* ----------------------------------------------------------------------------
   3. Brilho especular que acompanha o mouse em cards e botões
   ---------------------------------------------------------------------------- */
function setupSpecularHover() {
  const surfaces = document.querySelectorAll(".specular-surface");
  surfaces.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--mx", `${x.toFixed(1)}%`);
      el.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });
}

/* ----------------------------------------------------------------------------
   4. Cards com rotação 3D para revelar a imagem padrão img/pix.png
   ---------------------------------------------------------------------------- */
function setupGiftCards() {
  const cards = document.querySelectorAll(".gift-card");
  if (!cards.length) return;

  cards.forEach((card) => {
    // Cards já comprados/garantidos ([x]) não giram para o Pix
    if (card.classList.contains("gift-card--owned")) return;

    const itemName = card.dataset.item || card.querySelector(".gift-name")?.textContent?.trim() || "Presente";
    const itemPrice = card.dataset.price || card.querySelector(".gift-price")?.textContent?.trim() || "";

    // Se o HTML do card só tiver a frente, monta o verso com img/pix.png automaticamente!
    // Assim fica muito mais fácil para você copiar e colar novos blocos no HTML.
    let inner = card.querySelector(".gift-card-inner");
    let front = card.querySelector(".gift-face--front");
    if (!inner || !front) return;

    let back = card.querySelector(".gift-face--back");
    if (!back) {
      back = document.createElement("div");
      back.className = "gift-face gift-face--back";
      back.innerHTML = `
        <div class="gift-image-box gift-image-box--pix" role="button" tabindex="0" aria-label="Ampliar QR Code Pix de ${escapeAttr(itemName)}">
          <img src="${PIX_CONFIG.imagemPadrao}" alt="QR Code Pix" loading="lazy" />
        </div>
        <div>
          <p class="pix-title">${escapeHtml(itemName)}</p>
          <p class="pix-subtitle">${itemPrice ? `${escapeHtml(itemPrice)} · ` : ""}Escaneie ou toque no QR Code para ampliar</p>
        </div>
        <div class="pix-actions">
          ${
            PIX_CONFIG.chave
              ? `<button type="button" class="gift-btn gift-btn--copy" data-copy-pix>Copiar chave</button>`
              : ""
          }
          <button type="button" class="gift-btn gift-btn--secondary" data-unflip>Voltar</button>
        </div>
      `;
      inner.appendChild(back);
    }

    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", `${itemName} — clique para mostrar o Pix`);

    const flipCard = (forceState) => {
      const willFlip = typeof forceState === "boolean" ? forceState : !card.classList.contains("is-flipped");

      // Desvira outros cards abertos para manter o foco no QR Code escolhido
      if (willFlip) {
        cards.forEach((other) => {
          if (other !== card) other.classList.remove("is-flipped");
        });
      }

      card.classList.toggle("is-flipped", willFlip);
    };

    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-copy-pix]")) {
        e.stopPropagation();
        copyPixKey(e.target.closest("[data-copy-pix]"));
        return;
      }

      if (e.target.closest("[data-unflip]")) {
        e.stopPropagation();
        flipCard(false);
        return;
      }

      if (card.classList.contains("is-flipped") && e.target.closest(".gift-image-box--pix")) {
        e.stopPropagation();
        openPixModal(itemName, itemPrice);
        return;
      }

      flipCard();
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && card.classList.contains("is-flipped")) {
        flipCard(false);
        return;
      }
      if ((e.key === "Enter" || e.key === " ") && e.target === card) {
        e.preventDefault();
        flipCard();
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("pix-modal");
      if (modal?.classList.contains("is-open")) {
        closePixModal();
      }
    }
  });
}

async function copyPixKey(button) {
  if (!PIX_CONFIG.chave) return;
  try {
    await navigator.clipboard.writeText(PIX_CONFIG.chave);
    const original = button.textContent;
    button.textContent = "Chave copiada!";
    setTimeout(() => {
      button.textContent = original;
    }, 2000);
  } catch {
    prompt("Copie a chave Pix abaixo:", PIX_CONFIG.chave);
  }
}

/* ----------------------------------------------------------------------------
   5. Modal para ampliar o QR Code Pix (super prático no celular/tablet)
   ---------------------------------------------------------------------------- */
function setupPixModal() {
  if (!document.querySelector(".gift-card")) return;

  const modal = document.createElement("div");
  modal.id = "pix-modal";
  modal.className = "pix-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="pix-modal-card" role="dialog" aria-modal="true" aria-labelledby="pix-modal-title">
      <p class="pix-title" id="pix-modal-title">Pix</p>
      <p class="pix-subtitle" id="pix-modal-subtitle">Escaneie o QR Code no app do seu banco</p>
      <div class="pix-modal-img-wrap">
        <img src="${PIX_CONFIG.imagemPadrao}" alt="QR Code Pix ampliado" />
      </div>
      <div class="pix-actions">
        ${
          PIX_CONFIG.chave
            ? `<button type="button" class="gift-btn gift-btn--copy" id="pix-modal-copy">Copiar chave</button>`
            : ""
        }
        <button type="button" class="gift-btn" id="pix-modal-close">Fechar</button>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePixModal();
  });

  modal.querySelector("#pix-modal-close")?.addEventListener("click", closePixModal);
  modal.querySelector("#pix-modal-copy")?.addEventListener("click", (e) => copyPixKey(e.currentTarget));
}

function openPixModal(itemName, itemPrice) {
  const modal = document.getElementById("pix-modal");
  if (!modal) return;

  const titleEl = modal.querySelector("#pix-modal-title");
  const subEl = modal.querySelector("#pix-modal-subtitle");
  if (titleEl) titleEl.textContent = itemName || "Presente via Pix";
  if (subEl) {
    const parts = [];
    if (itemPrice) parts.push(itemPrice);
    if (PIX_CONFIG.nomeRecebedor) parts.push(`Para: ${PIX_CONFIG.nomeRecebedor}`);
    parts.push("Escaneie no app do seu banco");
    subEl.textContent = parts.join(" · ");
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closePixModal() {
  const modal = document.getElementById("pix-modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

/* ----------------------------------------------------------------------------
   6. Aviso visual caso você adicione um bloco antes de colocar a foto em img/
   ---------------------------------------------------------------------------- */
function setupImageFallbacks() {
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";

      const src = img.getAttribute("src") || "imagem.png";
      const box = document.createElement("div");
      box.className = "img-missing";
      box.innerHTML = `<span>📷</span><span>Adicione:<br/><strong>${escapeHtml(src)}</strong></span>`;
      img.replaceWith(box);
    });
  });
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(text) {
  return escapeHtml(text).replaceAll('"', "&quot;");
}
