/* ════════════════════════════════════════════════════════════
   FINESTRE
   ════════════════════════════════════════════════════════════ */

let contatoreZ = 500;
let finestreAperte = 0;

// ── Event Delegation Unificata per Click (Apri e Chiudi) ──
document.addEventListener('click', (evento) => {
  // Gestione Apertura Finestre
  const linkApri = evento.target.closest('[data-apri]');
  if (linkApri) {
    evento.preventDefault();
    apriFinestra(linkApri.getAttribute('data-apri'));
    return;
  }

  // Gestione Chiusura Finestre
  const bottoneChiudi = evento.target.closest('.finestra-chiudi');
  if (bottoneChiudi) {
    chiudiFinestra(bottoneChiudi.closest('.finestra'));
  }
});

function apriFinestra(id) {
  const finestra = document.getElementById(id);
  if (!finestra) return;

  if (finestra.classList.contains('aperta')) {
    portaInPrimoPiano(finestra);
    return;
  }

  // Applica le posizioni dinamiche SOLO se siamo su Desktop (> 640px)
  if (window.innerWidth > 640) {
    const cicloOffset = finestreAperte % 3; 
    const offset = cicloOffset * 25; 
    finestra.style.top  = `${15 + offset}vh`;
    finestra.style.left = `${20 + offset * 0.5}vw`;
  } else {
    // Su mobile rimuoviamo qualsiasi stile top/left inline
    finestra.style.top = '';
    finestra.style.left = '';
  }

  finestra.classList.add('aperta');
  finestreAperte++;
  portaInPrimoPiano(finestra);
}

function chiudiFinestra(finestra) {
  if (!finestra) return;
  finestra.classList.remove('aperta');
  finestreAperte = Math.max(0, finestreAperte - 1);
}

function portaInPrimoPiano(finestra) {
  contatoreZ++;
  finestra.style.zIndex = contatoreZ;
}

// ── Gestione Focus al tocco su qualsiasi parte della finestra ──
document.addEventListener('pointerdown', (evento) => {
  const finestra = evento.target.closest('.finestra');
  if (finestra) {
    portaInPrimoPiano(finestra);
  }
});

// ── Drag & Drop Dinamico (Solo Desktop) ──
let finestraAttiva = null;
let staTrascinando = false;
let offsetX = 0;
let offsetY = 0;

document.addEventListener('pointerdown', (evento) => {
  // Su mobile (<= 640px) il drag è disattivato
  if (window.innerWidth <= 640) return;

  const barra = evento.target.closest('.finestra-barra');
  if (!barra || evento.target.closest('.finestra-chiudi')) return;

  finestraAttiva = barra.closest('.finestra');
  staTrascinando = true;
  
  portaInPrimoPiano(finestraAttiva);
  const rect = finestraAttiva.getBoundingClientRect();
  offsetX = evento.clientX - rect.left;
  offsetY = evento.clientY - rect.top;
  
  barra.setPointerCapture(evento.pointerId);
});

document.addEventListener('pointermove', (evento) => {
  if (!staTrascinando || !finestraAttiva) return;
  finestraAttiva.style.left = `${evento.clientX - offsetX}px`;
  finestraAttiva.style.top  = `${evento.clientY - offsetY}px`;
});

document.addEventListener('pointerup', () => {
  if (staTrascinando) {
    staTrascinando = false;
    finestraAttiva = null;
  }
});

/* -------------------------------------------------- */
/* GLYPH HOVER (Effetto Scrittura)                   */
/* -------------------------------------------------- */
const glyphs = ["+", "∕", "∖", "×", "¦", "·", "☆", "♡"];

document.querySelectorAll(".glyph-link").forEach((element) => {
  const originalText = element.textContent;
  let animationInterval = null;

  element.addEventListener("mouseenter", () => {
    if (animationInterval) clearInterval(animationInterval);

    const length = originalText.length;
    let framesPerChar = Array.from({ length }, (_, i) => i + Math.floor(Math.random() * 5) + 3);

    animationInterval = setInterval(() => {
      let completato = true;

      const nuovoTesto = originalText
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (framesPerChar[index] <= 0) return char;

          framesPerChar[index]--;
          completato = false;
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");

      element.textContent = nuovoTesto;

      if (completato) {
        clearInterval(animationInterval);
        element.textContent = originalText; 
      }
    }, 60);
  });
});