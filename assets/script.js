/* ════════════════════════════════════════════════════════════
   FINESTRE
   ════════════════════════════════════════════════════════════ */

let contatoreZ = 500;
let finestreAperte = 0;

document.addEventListener('click', (evento) => {
  const linkApri = evento.target.closest('[data-apri]');
  if (linkApri) {
    evento.preventDefault();
    apriFinestra(linkApri.getAttribute('data-apri'));
    return;
  }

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

  if (window.innerWidth > 640) {
    const cicloOffset = finestreAperte % 3; 
    const offset = cicloOffset * 25; 
    finestra.style.top  = `${15 + offset}vh`;
    finestra.style.left = `${20 + offset * 0.5}vw`;
  } else {
    // mobile 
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
/* GLYPH HOVER                    */
/* -------------------------------------------------- */
const glyphs = ["+", "∕", "∖", "×", "¦", "·", "☆", "♡"];

// Conserva il testo "vero" di ogni elemento .glyph-link fuori dal DOM,
// così l'animazione non può mai leggere per errore un testo rimasto
// a metà scrambiato da un hover interrotto.
const testoOriginaleGlyph = new Map();

document.querySelectorAll(".glyph-link").forEach((element) => {
  testoOriginaleGlyph.set(element, element.textContent);

  let animationInterval = null;

  element.addEventListener("mouseenter", () => {
    if (animationInterval) clearInterval(animationInterval);
    const originalText = testoOriginaleGlyph.get(element);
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

  element.addEventListener("mouseleave", () => {
    if (animationInterval) {
      clearInterval(animationInterval);
      animationInterval = null;
      element.textContent = testoOriginaleGlyph.get(element);
    }
  });
});

/* ════════════════════════════════════════════════════════════
   CAMBIO LINGUA (IT / EN)
   ════════════════════════════════════════════════════════════ */
const traduzioni = {


  "data-luogo": {
    en: `MON 5 — TUE 6 OCTOBER 2026<br>UNIVERSITÀ IUAV DI VENEZIA<br>PALAZZO BADOER`,
    it: `LUN 5 — MAR 6 OTTOBRE 2026<br>UNIVERSITÀ IUAV DI VENEZIA<br>PALAZZO BADOER`
  },

  "opencall-scadenza": {
    en: `(DEADLINE EXTENDED 11th SEPTEMBER)`,
    it: `(DEADLINE EXTENDED 11th SEPTEMBER)`
  },

  "data-lun": {
    en: `(MON) 5 OCTOBER`,
    it: `(LUN) 5 OTTOBRE`
  },
  "data-mar": {
    en: `(TUE) 6 OCTOBER`,
    it: `(MAR) 6 OTTOBRE`
  },
  "panel-discussion": {
    en: `PANEL DISCUSSION`,
    it: `PANEL DISCUSSION`
  },
    "intro": {
    en: `INTRODUCTION`,
    it: `INTRODUZIONE`
  },

  "bio-arianna": {
    en: `Arianna Caserta (2001) is a writer, researcher and film curator whose research focuses on moving images and internet culture, with particular emphasis on identity and online self-narration. Previously a Staff Writer for i-D Italy, she has published excerpts of her research in 032c, Dazed, Institute of Network Cultures, Flash Art, NOT, Do Not Research, and more. She is the author of <span class="italic">Teen Nihil: cinema, adolescenza e nichilismo</span> (Inactual, 2026).`,
    it: `Arianna Caserta (2001) è una scrittrice, ricercatrice e curatrice cinematografica la cui ricerca si concentra sulle immagini in movimento e sulla  internet culture, con particolare attenzione all’identità e all’autonarrazione online. Già redattrice di i-D Italia, ha pubblicato estratti delle sue ricerche su 032c, Dazed, Institute of Network Cultures, Flash Art, NOT, Do Not Research e altre testate. È autrice di <span class="italic">Teen Nihil: cinema, adolescenza e nichilismo</span> (Inactual, 2026).`
  },
  "bio-alessandro": {
    en: `Alessandro Sbordoni is the author of <span class="italic">Beyond the Image: On Visual Culture in the Twenty-First Century</span> (Set Margins', 2025), <span class="italic">Semiotics of the End: On Capitalism and the Apocalypse</span> (Institute of Network Cultures, 2023) and <span class="italic">xThe Shadow of Being: Symbolic / Diabolic</span> (2nd edition, Miskatonic Virtual University Press, 2023). Alessandro contributes to the British journal <span class="italic">Blue Labyrinths</span> and the Italian journal <span class="italic">Charta Sporca</span>. He works for the scientific journal <span class="italic">Frontiers</span>.`,
    it: `Alessandro Sbordoni è autore di <span class="italic">Beyond the Image: On Visual Culture in the Twenty-First Century</span> (Set Margins', 2025), <span class="italic">Semiotics of the End: On Capitalism and the Apocalypse</span> (Institute of Network Cultures, 2023) e <span class="italic">xThe Shadow of Being: Symbolic / Diabolic</span> (2ª edizione, Miskatonic Virtual University Press, 2023). Collabora con la rivista britannica <span class="italic">Blue Labyrinths</span> e con la rivista italiana <span class="italic">Charta Sporca</span>. Lavora per la rivista scientifica <span class="italic">Frontiers</span>.`
  },
  "bio-martina": {
    en: `Martina Maccianti (1992) explores language, technology and the power structures that underpin them. After studying architecture, she gradually shifted her focus from the architecture of space to that of discourse: those often invisible systems that organise what can be said and thought. She works for <span class="italic">Immanence</span>, a company specialising in the ethics and governance of artificial intelligence. She is the author of <span class="italic">Hackerare il linguaggio. Parole, bug e politiche del dicibile</span> (Krisis, 2026).`,
    it: `Martina Maccianti (1992) indaga il linguaggio, la tecnologia e le strutture di potere che li sottendono. Dopo aver studiato architettura, ha progressivamente spostato la propria attenzione dall'architettura dello spazio a quella del discorso: quei sistemi spesso invisibili che organizzano ciò che può essere detto e pensato. Lavora per <span class="italic">Immanence</span>, azienda specializzata in etica e governance dell'intelligenza artificiale. È autrice di <span class="italic">Hackerare il linguaggio. Parole, bug e politiche del dicibile</span> (Krisis, 2026).`
  },
  "bio-giulia": {
    en: `Giulia Tomasello is an interaction designer and educator committed to female intimate care and its innovation. Co-founder of <span class="italic">ALMA Futura</span>, a research and consultancy studio where design, science and anthropology combine to co-create tools for a cultural and radical change in womxn's bodies.`,
    it: `Giulia Tomasello è interaction designer ed educatrice impegnata nella cura dell'intimità femminile e nella sua innovazione. È co-fondatrice di <span class="italic">ALMA Futura</span>, uno studio di ricerca e consulenza dove design, scienza e antropologia si fondono per co-creare strumenti per un cambiamento culturale e radicale di corpi con utero.`
  },
  "info-contenuto": {
    en: `<span class="italic">"Liminal Milieux: Matter, Agency, Ecology and the New Technical"</span> is a transdisciplinary seminar that combines design, critical theory, contemporary philosophy, spatial design, and multimedia arts. It is a first attempt to create a space for open dialogue between the disciplines of design and neo-materialist approaches; a collettive excercise in perception, before being one in method. It is a shared endeavor aimed at dissolving the assumed neutrality of infrastructures and algorithms, as well as that of non-human bodies and subjectivities. <br><br>
          The event is organized by the research collective <span class="italic">RUST</span> (Research Unit for Speculative Technologies), which brings together designers and researchers interested in the intersection of neo-materialist thought and design perspectives. <br><br>
          <a target="_blank" href="https://www.instagram.com/rust.speculative/">@rust.speculative</a><br>
          <a target="_blank" href="mailto:name@email.com">rust.speculative@gmail.com</a><br>`,
    it: `<span class="italic">"Liminal Milieux: Matter, Agency, Ecology and the New Technical"</span> è un seminario transdisciplinare che unisce design, teoria critica, filosofia contemporanea, progettazione spaziale e arti multimediali. È un primo tentativo di creare uno spazio di dialogo aperto tra le discipline del design e gli approcci neo-materialisti; un esercizio collettivo di percezione, prima ancora che di metodo. È un impegno condiviso volto a dissolvere la presunta neutralità delle infrastrutture e degli algoritmi, così come quella dei corpi e delle soggettività non umane. <br><br>
          L'evento è organizzato dal collettivo di ricerca <span class="italic">RUST</span> (Research Unit for Speculative Technologies), che riunisce designer e ricercatorx interessatx all'intersezione tra pensiero neo-materialista e prospettive progettuali. <br><br>
          <a target="_blank" href="https://www.instagram.com/rust.speculative/">@rust.speculative</a><br>
          <a target="_blank" href="mailto:name@email.com">rust.speculative@gmail.com</a><br>`
  },
  "opencall-contenuto": {
    en: `Abstract submission: by 11th September 2026, h.23:59.<br><br>Please submit your entry by completing <a target="_blank" href="https://forms.gle/WY1gwzMNFP5TD3K39">this form.</a><br><br>Selection notification: 15th September 2026. Selection results will be communicated to the email address provided in the submission form.<br><br>Seminar: 5–6 October 2026 at Palazzo Badoer, IUAV, Venice.<br><br>Download the full Call for Long Abstract <a target="_blank" href="assets/call-pdf.pdf">here.</a>`,
    it: `Invio abstract: entro l'11 settembre 2026, h.23:59.<br><br>È possibile inviare la propria candidatura compilando <a target="_blank" href="https://forms.gle/WY1gwzMNFP5TD3K39">questo modulo.</a><br><br>Comunicazione degli esiti: 15 settembre 2026. I risultati della selezione saranno comunicati all'indirizzo email fornito nel modulo di iscrizione.<br><br>Seminario: 5–6 ottobre 2026 presso Palazzo Badoer, IUAV, Venezia.<br><br>Scarica la Call for Long Abstract completa <a target="_blank" href="assets/call-pdf.pdf">qui.</a>`
  }

};

let linguaCorrente = "en";

function applicaLingua(lingua) {
  document.querySelectorAll("[data-i18n]").forEach((elemento) => {
    const chiave = elemento.getAttribute("data-i18n");

    if (!traduzioni[chiave]) {
      console.warn(`Manca la traduzione per la chiave: "${chiave}"`);
      return;
    }

  elemento.innerHTML = traduzioni[chiave][lingua];

    if (elemento.classList.contains("glyph-link")) {
      testoOriginaleGlyph.set(elemento, elemento.textContent);
    }
  });

  document.documentElement.lang = lingua;

    const bottone = document.getElementById("cambia-lingua");
  if (bottone) {
    bottone.textContent = lingua === "en" ? "ITA" : "ENG";
    testoOriginaleGlyph.set(bottone, bottone.textContent);
  }

  linguaCorrente = lingua;
}

document.getElementById("cambia-lingua")?.addEventListener("click", () => {
  const nuovaLingua = linguaCorrente === "en" ? "it" : "en";
  applicaLingua(nuovaLingua);
});
