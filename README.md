# Santa's Christmas Parcel

An interactive 3D Christmas gift web experience with a photo album, memory-matching mini-game, video message, and personalized letters.

> **Note:** All personal human photos (`foto1.jpg` – `foto9.jpg` and their `-thumb.jpg` thumbnails) in `gifts/demo/` have been replaced with emoji placeholder cards so the project is safe to share and easy to customize.

---

## Folder Structure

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

## Tutorial: How to Customize

### 1. Customize Sender & Receiver Names

Open `gifts/demo/config.json` and update the following fields:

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

- **`recipient`**: Full or display name of the person receiving the gift.
- **`nickname`**: Short/affectionate name used in letters and dialogues.
- **`sender`**: Name of the person sending the gift.
- **`since`**: Special date in `YYYY-MM-DD` format.
- **`cast.sender` / `cast.recipient`**: Controls the character names and genders (`"m"` or `"f"`).

#### Optional: Update the Browser Tab & Link Preview Title

Open `index.html` and replace `"Aria's Christmas Parcel"` in these three tags:

```html
<title>Sender's Christmas Parcel</title>
<meta property="og:title" content="Sender's Christmas Parcel" />
<meta name="twitter:title" content="Sender's Christmas Parcel" />
```

---

### 2. Change the Photos

You can customize the 9 album photos in two ways:

#### Option A: Quick Replace (Keep the same filenames)
1. Prepare your 9 photos as `.jpg` files named `foto1.jpg` through `foto9.jpg`.
2. Copy them into `gifts/demo/`, overwriting the emoji placeholders.
3. **Important for thumbnails:** The memory-matching mini-game automatically looks for `-thumb.jpg` files (`foto1-thumb.jpg` through `foto9-thumb.jpg`) when a path is named `foto<N>.jpg`.
   - Overwrite `foto1-thumb.jpg` – `foto9-thumb.jpg` with your photos (or resized/cropped versions of them) so the memory game shows your photos instead of the emoji placeholders.
4. Open `gifts/demo/config.json` and update each entry's `"title"`, `"story"`, and `"place"` inside `"album"`:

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

#### Option B: Use Custom Filenames or Formats (`.png`, `.webp`, etc.)
1. Put your image files inside `gifts/demo/` (for example: `my-photo-1.png`, `my-photo-2.webp`).
2. Update the `"photo"` paths in `"album"` and the paths in `"memoryPhotos"` (up to 6 photos) inside `gifts/demo/config.json`:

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

> **Tip:** Files that are **not** named `foto<number>.jpg` do not require a separate `-thumb` file—the app will use the image path directly.

---

### 3. Change the Video

1. Place your `.mp4` video inside `gifts/demo/` (e.g. overwrite `gifts/demo/video1.mp4`, or add a new file like `gifts/demo/our-video.mp4`).
2. Place a poster/cover image (`.jpg`) for the video inside `gifts/demo/` (e.g. overwrite `gifts/demo/video1.jpg`).
3. Update the `"video"` section in `gifts/demo/config.json`:

```json
"video": {
  "src": "gifts/demo/video1.mp4",
  "poster": "gifts/demo/video1.jpg",
  "caption": "Your custom video caption here."
}
```

---

## Preview Locally

Because the app loads `gifts/demo/config.json` via `fetch()`, open it through a local web server rather than double-clicking `index.html`:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
