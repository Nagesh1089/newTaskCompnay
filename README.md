<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project. -->

# 🎵 Melodify – Music Playlist Manager

A modern, responsive Music Playlist Manager built with React, Vite, Tailwind CSS, and Axios.

Melodify helps users discover songs, create custom playlists, organize their favorite music, and manage their music library with ease.

## ✨ Features

- 🎧 Browse songs with title, artist, genre, and duration.
- 🔍 Search songs by title or artist.
- 🎼 Filter songs by genre.
- ➕ Create new playlists.
- ✏️ Rename existing playlists.
- 🗑️ Delete playlists with confirmation.
- 🎵 Add and remove songs from playlists.
- 🚫 Prevent duplicate songs.
- ↕️ Reorder songs using up/down buttons.
- ⏱️ Display playlist song count and total duration.
- ▶️ Play/Pause, Next, and Previous controls.
- 💾 Save playlists using LocalStorage.
- 📱 Fully responsive UI for mobile, tablet, and desktop.

## 🛠️ Technologies Used

- React.js
- Vite
- Tailwind CSS
- Axios
- Lucide React
- JavaScript
- Browser LocalStorage

## 📁 Project Structure

```text
music-playlist-manager/
│
├── public/
│   └── songs.json
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd music-playlist-manager
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Open the local URL displayed in your terminal.

## 🎶 Song Data

Song information is stored in:

`public/songs.json`

The application uses Axios to fetch song data.

Each song contains:

- `id` – Unique song ID
- `title` – Song title
- `artist` – Artist name
- `genre` – Music genre
- `duration` – Song duration in seconds

## 💾 Data Storage

Playlists are stored in browser LocalStorage.

This allows playlist information to remain available after refreshing the browser.

## 📱 Responsive Design

The application supports:

- Mobile: 375px
- Tablet: 768px
- Desktop: 1440px

## 📝 Assumptions

- Real audio playback is not required.
- Player controls simulate playback functionality.
- Songs are loaded from a local JSON file.
- Playlist data is stored in LocalStorage.
- Playlist names must be unique.
- Duplicate songs are not allowed in the same playlist.

## 🔮 Future Improvements

- Real audio playback.
- Drag-and-drop song reordering.
- User authentication.
- Cloud-based playlist storage.
- Album artwork.
- Light and dark themes.

## 👨‍💻 Author

Developed as a Frontend Developer Assignment.

**Project:** Melodify – Music Playlist Manager

**Built with:** React + Vite + Tailwind CSS
