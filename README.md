<div align="center">

<img src="assets/px/og.png" alt="Santa's Christmas Parcel Banner" width="720" />

# Santa's Christmas Parcel

**An interactive 3D Christmas gift web experience featuring a festive village, photo album, memory-matching mini-game, video message, and personalized letters.**

[Preview](#-preview) · [Features](#-features) · [Structure](#-project-structure) · [Customize](#-how-to-customize) · [Run Locally](#-run-locally)

</div>

> [!NOTE]
> Personal album photos (`foto1.jpg` – `foto9.jpg` and their `-thumb.jpg` thumbnails) in `gifts/demo/` have been replaced with emoji placeholder cards so this repository is safe to share and easy to customize.

---

## ✨ Preview

A small look at some of the pixel-art scenes and characters included in the experience:

| Christmas Village | Postcard Memories | Santa's Parcel |
| :---: | :---: | :---: |
| <img src="assets/px/ending-lg.png" alt="Christmas Village Scene" width="220" /> | <img src="assets/px/postcard-1.png" alt="Christmas Village Postcard" width="220" /> | <img src="assets/px/santa-present.png" alt="Santa Holding Gift" width="140" /> |
| *3D & pixel-art festive village* | *Collectible postcards & album stories* | *Interactive gift & letter delivery* |

---

## 🎁 Features

- **Interactive 3D Village** — Explore a cozy winter scene built with Three.js, complete with background music and sound effects.
- **Photo Album** — Browse 9 curated memories with custom titles, stories, and locations.
- **Memory-Matching Mini-Game** — Play a festive card-matching game using your own photos.
- **Video Message** — Play a dedicated video greeting with a custom poster cover.
- **Personalized Cast & Letters** — Customize sender/recipient names, nicknames, special dates, and character genders.

---

## 📁 Project Structure

```text
.
├── index.html                  # Page title & social preview metadata
├── gifts/
│   └── demo/
│       ├── config.json         # Main configuration (names, album, memory game, video)
│       ├── foto1.jpg ... foto9.jpg
│       ├── foto1-thumb.jpg ... foto9-thumb.jpg
│       ├── video1.mp4          # Video message
│       └── video1.jpg          # Video poster/thumbnail image
├── assets/                     # 3D models, textures, pixel art, UI assets
└── media/                      # Background music & sound effects
```

---

## 🛠 How to Customize

### 1. Sender & Receiver Names

Open [`gifts/demo/config.json`](gifts/demo/config.json) and update the following fields:

```json
{
  "recipient": "Receiver Name",
  "nickname": "Receiver Nickname",
  "sender": "Sender Name",
  "since": "2026-12-11",
  "cast": {
    "sender": {
      "gender": "m",
      "name": "Sender Name",
      "art": ""
    },
    "recipient": {
      "gender": "f",
      "name": "Receiver Name",
      "art": ""
    }
  }
}
```

| Field | Description |
| :--- | :--- |
| `recipient` | Full or display name of the person receiving the gift |
| `nickname` | Short or affectionate name used in letters and dialogues |
| `sender` | Name of the person sending the gift |
| `since` | Special date in `YYYY-MM-DD` format |
| `cast.sender` / `cast.recipient` | Character names and genders (`"m"` or `"f"`) |

<details>
<summary>Optional: Update the browser tab & link preview title in <code>index.html</code></summary>

Replace `"Aria's Christmas Parcel"` in these three tags inside [`index.html`](index.html):

```html
<title>Sender's Christmas Parcel</title>
<meta property="og:title" content="Sender's Christmas Parcel" />
<meta name="twitter:title" content="Sender's Christmas Parcel" />
```

</details>

---

### 2. Album & Memory Game Photos

Choose whichever workflow fits best:

#### Option A — Quick Replace *(keep the same filenames)*
1. Prepare 9 `.jpg` photos named `foto1.jpg` through `foto9.jpg` and place them in `gifts/demo/`.
2. Overwrite `foto1-thumb.jpg` – `foto9-thumb.jpg` with your photos (or cropped/resized versions) so the memory-matching mini-game displays them instead of the emoji placeholders.
3. Update each entry's `"title"`, `"story"`, and `"place"` inside `"album"` in [`gifts/demo/config.json`](gifts/demo/config.json):

```json
"album": [
  {
    "photo": "gifts/demo/foto1.jpg",
    "title": "Your Photo Title",
    "story": "Write the memory or caption for this photo here.",
    "place": "Location name"
  }
]
```

#### Option B — Custom Filenames or Formats *(e.g. `.png`, `.webp`)*
1. Place your image files inside `gifts/demo/` (for example: `my-photo-1.png`, `my-photo-2.webp`).
2. Update the `"photo"` paths in `"album"` and the paths in `"memoryPhotos"` (up to 6 photos) inside [`gifts/demo/config.json`](gifts/demo/config.json):

```json
"memoryPhotos": [
  "gifts/demo/my-photo-1.png",
  "gifts/demo/my-photo-2.webp",
  "gifts/demo/my-photo-3.jpg",
  "gifts/demo/my-photo-4.jpg",
  "gifts/demo/my-photo-5.jpg",
  "gifts/demo/my-photo-6.jpg"
]
```

> [!TIP]
> Files **not** named `foto<number>.jpg` do not require a separate `-thumb.jpg` file—the app loads the image path directly.

---

### 3. Video Message

1. Place your `.mp4` video inside `gifts/demo/` (e.g. overwrite `gifts/demo/video1.mp4` or add `gifts/demo/our-video.mp4`).
2. Place a poster/cover image (`.jpg`) inside `gifts/demo/` (e.g. overwrite `gifts/demo/video1.jpg`).
3. Update the `"video"` section in [`gifts/demo/config.json`](gifts/demo/config.json):

```json
"video": {
  "src": "gifts/demo/video1.mp4",
  "poster": "gifts/demo/video1.jpg",
  "caption": "Your custom video caption here."
}
```

---

## 🚀 Run Locally

Because the app loads `gifts/demo/config.json` via `fetch()`, serve it through a local web server rather than opening `index.html` directly:

```bash
python3 -m http.server 8080
```

Then open **http://localhost:8080** in your browser.
