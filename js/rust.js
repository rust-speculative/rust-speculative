/* ════════════════════════════════════════════════════════════
   RUST — script del sito.
   Caricato nel <head> SENZA defer: imposta la lingua prima che la
   pagina venga disegnata, così non c'è il lampeggio dell'altra lingua.
   ════════════════════════════════════════════════════════════ */

/* ── LINGUA (ita / eng) ─────────────────────────────────────── */

const CHIAVE_LINGUA = 'rust-lingua';

function leggiLingua() {
  try { return localStorage.getItem(CHIAVE_LINGUA) === 'en' ? 'en' : 'it'; }
  catch { return 'it'; }
}

function impostaLingua(lingua) {
  const html = document.documentElement;
  html.dataset.lingua = lingua;
  html.lang = lingua;
  try { localStorage.setItem(CHIAVE_LINGUA, lingua); } catch {}
  document.querySelectorAll('.lingue button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lingua === lingua));
  });
}

document.documentElement.dataset.lingua = leggiLingua();
document.documentElement.lang = leggiLingua();

/* ── AL CARICAMENTO ─────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  impostaLingua(leggiLingua());

  document.querySelectorAll('.lingue button').forEach((b) => {
    b.addEventListener('click', () => impostaLingua(b.dataset.lingua));
  });

  /* ── Mescola: ordine casuale delle immagini ──────────────────
     Le immagini cambiano posto, ma ogni posto tiene la sua larghezza
     e il suo allineamento (w90, a-destra…), così la griglia resta
     quella disegnata e le colonne mantengono gli stessi spazi. */
  const griglia = document.querySelector('.archivio, .immagini');
  if (griglia) {
    const CLASSI_POSTO = /^(w\d+|a-destra|centro)$/;
    const colonne = [...griglia.querySelectorAll(':scope > .colonna')];
    const posti = colonne.flatMap((col) =>
      [...col.querySelectorAll(':scope > .figura')].map((fig) => ({
        colonna: col,
        classi: [...fig.classList].filter((c) => CLASSI_POSTO.test(c)),
      })));

    const mescola = () => {
      const figure = [...griglia.querySelectorAll('.figura')];
      for (let i = figure.length - 1; i > 0; i--) {          // Fisher–Yates
        const j = Math.floor(Math.random() * (i + 1));
        [figure[i], figure[j]] = [figure[j], figure[i]];
      }
      figure.forEach((fig, i) => {
        fig.classList.remove(...[...fig.classList].filter((c) => CLASSI_POSTO.test(c)));
        fig.classList.add(...posti[i].classi);
        posti[i].colonna.append(fig);
      });
    };

    mescola();   // all'apertura le immagini sono già in ordine casuale

    const bottone = document.createElement('button');
    bottone.type = 'button';
    bottone.className = 'mescola';
    bottone.setAttribute('aria-label', 'mescola le immagini');
    bottone.title = 'shuffle';
    bottone.innerHTML =
      // due diagonali incrociate con punte piene piccole; il disegno occupa
      // tutto il riquadro 0–18, così i bordi coincidono con i margini della pagina
      '<svg viewBox="0 0 18 18" aria-hidden="true">' +
      '<path d="M.7 17.3 14.6 3.4M.7.7l13.9 13.9" stroke="currentColor" stroke-width="1.9" fill="none"/>' +
      '<path d="M18 0l-1.6 5.6-4-4zM18 18l-5.6-1.6 4-4z" fill="currentColor"/></svg>';
    bottone.addEventListener('click', mescola);
    document.body.append(bottone);
  }

  /* ── Lente: nelle pagine evento l'immagine si ingrandisce ──
     clic sull'immagine per aprire; clic, "chiudi" o Esc per tornare. */
  const immagini = document.querySelectorAll('.dettaglio .figura img');
  if (!immagini.length) return;

  const lente = document.createElement('figure');
  lente.className = 'lente';
  lente.setAttribute('role', 'dialog');
  lente.setAttribute('aria-modal', 'true');
  lente.innerHTML =
    '<button class="chiudi" type="button" aria-label="chiudi">×</button>' +
    '<img alt=""><figcaption></figcaption>';
  document.body.append(lente);

  const grande = lente.querySelector('img');
  const didascalia = lente.querySelector('figcaption');
  let origine = null;

  function apri(img) {
    origine = img;
    const figura = img.closest('.figura');
    grande.src = img.currentSrc || img.src;
    grande.alt = img.alt;
    didascalia.innerHTML = figura.querySelector('figcaption')?.innerHTML || '';
    lente.classList.toggle('foto', figura.classList.contains('foto'));
    lente.classList.add('aperta');
    lente.querySelector('.chiudi').focus({ preventScroll: true });
  }

  function chiudi() {
    if (!lente.classList.contains('aperta')) return;
    lente.classList.remove('aperta');
    origine?.focus({ preventScroll: true });
    origine = null;
  }

  immagini.forEach((img) => {
    img.tabIndex = 0;
    img.addEventListener('click', () => apri(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apri(img); }
    });
  });
  lente.addEventListener('click', chiudi);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') chiudi(); });
});
