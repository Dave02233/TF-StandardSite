# Sito TEC ENERGIE

Sito statico (HTML + CSS + JS, senza dipendenze né build) pronto per GitHub Pages.

## Struttura

| Pagina | File |
|---|---|
| Home | `index.html` |
| Trattamento acque | `trattamento-acque.html` |
| Biogas | `biogas.html` |
| Impianti elettrici e idraulici | `impianti.html` |
| Efficientamento energetico | `efficientamento.html` |
| Facility e manutenzione | `facility.html` |
| Realizzazioni (depuratore + biogas) | `realizzazioni.html` |
| Chi siamo, responsabilità sociale, certificazioni | `azienda.html` |
| Contatti | `contatti.html` |
| Pagina di errore | `404.html` |

- Stili: `assets/css/style.css` (colori del marchio come variabili in `:root`)
- Script: `assets/js/main.js` (menu mobile, anno nel footer, modulo contatti)
- Immagini: `assets/img/` (foto in WebP a 1600 px e 800 px, logo e GIF animate)

Header e footer sono ripetuti in ogni pagina: se si modifica una voce di menu va aggiornata in tutti i file.

## Pubblicazione su GitHub Pages

1. Fare push del branch `main` su GitHub.
2. Nel repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, cartella `/ (root)`.
3. Per usare il dominio `tecenergie.com`: in **Settings → Pages → Custom domain** inserire il dominio e configurare i DNS come indicato da GitHub.

Il file `.nojekyll` disattiva l'elaborazione Jekyll.

## Anteprima in locale

```powershell
python -m http.server 8080
```

Poi aprire http://localhost:8080.

## Modulo contatti

GitHub Pages non esegue codice lato server. Di default il modulo apre il programma di posta con un messaggio precompilato per `info@tecenergie.com`.
Per l'invio diretto, creare un modulo su un servizio come Formspree e aggiungere l'endpoint al form in `contatti.html`:

```html
<form class="form" id="contact-form" data-endpoint="https://formspree.io/f/XXXXXXX" novalidate>
```

## Crediti foto

Le foto in `assets/img/` sono dell'azienda, tranne due foto stock con [licenza Unsplash](https://unsplash.com/license), che permette l'uso commerciale senza attribuzione obbligatoria:

- `fotovoltaico*.webp`: https://unsplash.com/photos/luDQbVWkF5o
- `quadro-collaudo*.webp`: https://unsplash.com/photos/PkHf7BUWbtk
