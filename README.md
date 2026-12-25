# DriveChat v2 — Local-Only WhatsApp to Gemini Consolidated PDF Maker

A 100% local, zero-login PWA that acts as a staging queue between WhatsApp and Gemini. Paste text messages or **Share → DriveChat** for PDFs, photos, and voice notes, then tap **Bundle & Share to Gemini** to merge everything into one clean PDF and hand it straight to Gemini via Android's native Share Sheet.

## What's New in v2
- **100% Local-Only (No Drive OAuth Setup):** Everything is stored locally on your phone in IndexedDB—no Google Cloud project or login required.
- **One-Tap Consolidated PDF Maker:** Merges text messages (full Hindi/Devanagari + English + emoji support), photos (JPG/PNG/WebP), and PDFs (page-by-page vector copy) into one PDF with a Page 1 Batch Index.
- **Smart Audio Handling:**
  - **Default (100% Offline):** Inserts a chronological marker in the PDF and shares audio clips alongside the PDF (plus 1-tap individual audio share buttons if Android splits mixed file types).
  - **Optional Auto-Transcribe Toggle (Settings):** Paste a free Gemini API key to automatically transcribe WhatsApp voice notes (`.opus`/`.ogg`/`.m4a`/`.mp3`) directly into the PDF.
- **Auto "Bundled" Divider:** Each tap only bundles new items added since your last share (with a **Select** mode to cherry-pick specific bubbles anytime).

## Deploy in 2 Steps
1. Unzip `drivechat-pwa-v2.zip` and upload the `drivechat-pwa-v2` folder to **GitHub Pages** or **Netlify Drop** (`https://app.netlify.com/drop`).
2. Open the HTTPS URL in **Chrome on Android** → tap **⋮ → Add to Home screen → Install**.
   - DriveChat now appears directly in WhatsApp's **Share** menu.
