# DriveChat — Chat-Style WhatsApp to Google Drive PWA

Each **chat** in DriveChat represents one **Google Drive folder**. Paste messages, attach files, or share directly from WhatsApp into any folder-chat—everything queues and uploads to Google Drive in the background with WhatsApp-style status ticks (`🕒` → `✓✓`).

## Features

- **Chat-per-Folder UX**: Organize Google Drive folders like familiar chat threads.
- **All Common WhatsApp Files**: Accepts PDF, Word (`.doc`/`.docx`), Excel (`.xls`/`.xlsx`), PowerPoint (`.ppt`/`.pptx`), images, audio, TXT, and ZIP archives.
- **Running `Chat Log.txt`**: Text messages dropped or shared into a folder-chat are automatically appended with timestamps to `Chat Log.txt` inside that Google Drive folder.
- **Direct Google Drive API OAuth 2.0**: Uses fast multipart upload for files ≤ 5 MB and **resumable uploads** with live progress for large files (> 40 MB+).
- **Background Queue**: Drop multiple messages or files and switch chats immediately while uploads finish in the background.

## Setup (3 Steps)

### 1. Host the PWA on HTTPS (Free)
Unzip `drivechat-pwa.zip` and host the `drivechat-pwa` folder on any HTTPS host:
- **Netlify Drop**: Open [app.netlify.com/drop](https://app.netlify.com/drop) and drag-and-drop the `drivechat-pwa` folder.
- **GitHub Pages**: Push the files to a GitHub repo and enable **Settings → Pages**.

Copy your hosted HTTPS origin (for example, `https://your-app.netlify.app`).

### 2. Create a Free Google Cloud OAuth Client ID
1. Open [console.cloud.google.com](https://console.cloud.google.com) and create a project.
2. Enable **Google Drive API** under **APIs & Services → Library**.
3. Configure **OAuth consent screen** (External → add your Gmail as a Test User).
4. Go to **Credentials → Create Credentials → OAuth client ID → Web application**.
5. Under **Authorized JavaScript origins**, add your hosted HTTPS URL (e.g. `https://your-app.netlify.app`).
6. Copy the **Client ID** (`xxxx.apps.googleusercontent.com`).

### 3. Install on Android Chrome & Connect Drive
1. Open your hosted URL in **Chrome on Android**.
2. Tap **⋮ → Add to Home screen → Install** (Chrome installs DriveChat as a native WebAPK).
3. Open **DriveChat**, tap **⚙️ Settings**, paste your **OAuth Client ID**, and tap **Authorize Drive**.
4. Tap **+ Folder** to add your Google Drive folders by pasting their Drive links.
5. In **WhatsApp**, share any message or file(s) → pick **DriveChat** → tap the folder-chat → done!
