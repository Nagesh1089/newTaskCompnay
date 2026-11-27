import { useState, useEffect } from "react";
import axios from "axios";
import {
  Music2,
  Search,
  Plus,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Trash2,
  Pencil,
  ListMusic,
  Disc3,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import "./App.css";

const formatTime = (s) =>
  `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function App() {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [playlists, setPlaylists] = useState(() =>
    JSON.parse(localStorage.getItem("playlists") || "[]"),
  );
  const [active, setActive] = useState(null);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    axios
      .get("/songs.json")
      .then((res) => setSongs(res.data))
      .catch((err) => console.error("Songs loading error:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem("playlists", JSON.stringify(playlists));
  }, [playlists]);

  const selected = playlists.find((p) => p.id === active);

  const genres = ["All", ...new Set(songs.map((s) => s.genre))];

  const filtered = songs.filter(
    (s) =>
      (s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.artist.toLowerCase().includes(search.toLowerCase())) &&
      (genre === "All" || s.genre === genre),
  );

  const createPlaylist = () => {
    const value = name.trim();

    if (!value) return alert("Playlist name is required.");

    if (
      playlists.some(
        (p) => p.name.toLowerCase() === value.toLowerCase() && p.id !== editing,
      )
    ) {
      return alert("Playlist name already exists.");
    }

    if (editing) {
      setPlaylists((prev) =>
        prev.map((p) => (p.id === editing ? { ...p, name: value } : p)),
      );
    } else {
      const playlist = {
        id: Date.now(),
        name: value,
        songs: [],
      };

      setPlaylists((prev) => [...prev, playlist]);
      setActive(playlist.id);
    }

    setName("");
    setEditing(null);
  };

  const deletePlaylist = (id) => {
    if (!window.confirm("Are you sure you want to delete this playlist?"))
      return;
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
    if (active === id) setActive(null);
  };

  const addSong = (song) => {
    if (!selected) return alert("Select a playlist first.");

    if (selected.songs.some((s) => s.id === song.id)) {
      return alert("Song already exists in playlist.");
    }

    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === active ? { ...p, songs: [...p.songs, song] } : p,
      ),
    );
  };

  const removeSong = (id) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === active
          ? { ...p, songs: p.songs.filter((s) => s.id !== id) }
          : p,
      ),
    );
  };

  const moveSong = (index, direction) => {
    const updated = [...selected.songs];
    const target = index + direction;

    if (target < 0 || target >= updated.length) return;

    [updated[index], updated[target]] = [updated[target], updated[index]];

    setPlaylists((prev) =>
      prev.map((p) => (p.id === active ? { ...p, songs: updated } : p)),
    );
  };

  const playSong = (song) => {
    setCurrent(song);
    setPlaying(true);
  };

  const changeSong = (direction) => {
    const list = selected?.songs.length ? selected.songs : songs;
    if (!list.length) return;

    const index = list.findIndex((s) => s.id === current?.id);
    const next =
      index === -1 ? 0 : (index + direction + list.length) % list.length;

    playSong(list[next]);
  };

  const duration =
    selected?.songs.reduce((total, s) => total + s.duration, 0) || 0;

  const openEdit = (playlist) => {
    setEditing(playlist.id);
    setName(playlist.name);
  };

  return (
    <div className="min-h-screen bg-[#111218] pb-28 text-white">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-5 md:px-10">
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Music2 className="text-violet-400" />
          Melodify<span className="text-violet-400">.</span>
        </h1>

        <span className="text-sm text-gray-400">
          Your Personal Music Manager
        </span>
      </header>

      <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 md:px-8">
        <section className="rounded-3xl bg-gradient-to-r from-violet-700 to-indigo-900 p-7 md:p-12">
          <p className="mb-3 text-sm text-violet-200">WELCOME TO MELODIFY</p>
          <h2 className="text-3xl font-bold md:text-5xl">
            Music that moves you.
          </h2>
          <p className="mt-3 text-sm text-violet-200">
            Create playlists. Discover music. Enjoy your collection.
          </p>
        </section>

        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Your Playlists</h2>
            <button
              onClick={() => {
                setEditing(null);
                setName("");
              }}
              className="rounded-xl bg-violet-500 px-4 py-2 text-sm"
            >
              <Plus className="mr-1 inline" size={16} />
              New Playlist
            </button>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter playlist name..."
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#20212b] px-4 py-3 text-sm"
            />
            <button
              onClick={createPlaylist}
              className="rounded-xl bg-violet-500 px-5 py-3 text-sm"
            >
              {editing ? "Rename" : "Create"}
            </button>
          </div>

          {playlists.length === 0 ? (
            <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-gray-500">
              No playlists yet. Create your first playlist!
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {playlists.map((p) => (
                <div
                  key={p.id}
                  className={`rounded-2xl border p-5 ${
                    active === p.id
                      ? "border-violet-500 bg-violet-500/10"
                      : "border-white/10 bg-[#1c1d27]"
                  }`}
                >
                  <div className="mb-4 flex justify-between">
                    <ListMusic className="text-violet-400" />
                    <div className="flex gap-3">
                      <button onClick={() => openEdit(p)} aria-label="Rename">
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deletePlaylist(p.id)}
                        aria-label="Delete"
                      >
                        <Trash2 size={16} className="text-red-400" />
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => setActive(p.id)}
                    className="w-full text-left"
                  >
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {p.songs.length} songs ·{" "}
                      {Math.floor(
                        p.songs.reduce((t, s) => t + s.duration, 0) / 60,
                      )}{" "}
                      min
                    </p>
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        {selected && (
          <section className="rounded-2xl bg-[#20212b] p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs text-violet-400">SELECTED PLAYLIST</p>
                <h2 className="mt-2 text-2xl font-bold">{selected.name}</h2>
                <p className="mt-2 text-sm text-gray-400">
                  {selected.songs.length} songs · {Math.floor(duration / 60)}{" "}
                  min
                </p>
              </div>
              <button
                disabled={!selected.songs.length}
                onClick={() => playSong(selected.songs[0])}
                className="rounded-xl bg-violet-500 px-5 py-3 disabled:opacity-40"
              >
                <Play className="mr-2 inline" size={16} /> Play Playlist
              </button>
            </div>

            <div className="mt-6">
              {selected.songs.length === 0 ? (
                <p className="py-8 text-center text-gray-500">
                  Empty playlist. Add songs from the library.
                </p>
              ) : (
                selected.songs.map((song, i) => (
                  <div
                    key={song.id}
                    className="flex items-center gap-3 border-t border-white/5 py-4"
                  >
                    <button onClick={() => playSong(song)}>
                      <Play size={17} className="text-violet-400" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{song.title}</p>
                      <p className="truncate text-xs text-gray-500">
                        {song.artist}
                      </p>
                    </div>

                    <span className="text-xs text-gray-500">
                      {formatTime(song.duration)}
                    </span>

                    <button
                      disabled={i === 0}
                      onClick={() => moveSong(i, -1)}
                      aria-label="Move up"
                    >
                      <ChevronUp size={17} />
                    </button>
                    <button
                      disabled={i === selected.songs.length - 1}
                      onClick={() => moveSong(i, 1)}
                      aria-label="Move down"
                    >
                      <ChevronDown size={17} />
                    </button>
                    <button
                      onClick={() => removeSong(song.id)}
                      aria-label="Remove"
                    >
                      <Trash2 size={17} className="text-red-400" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold">Song Library</h2>
            <p className="mt-1 text-sm text-gray-500">
              Discover and add songs to your playlists.
            </p>
          </div>

          <div className="mb-5 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#20212b] px-4">
              <Search size={18} className="text-gray-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search songs or artists..."
                className="w-full min-w-0 bg-transparent py-3 text-sm outline-none"
              />
            </div>

            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#20212b] px-4 py-3 text-sm"
            >
              {genres.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>

          {loading ? (
            <p className="py-10 text-center text-gray-400">Loading songs...</p>
          ) : filtered.length === 0 ? (
            <p className="py-10 text-center text-gray-500">No songs found.</p>
          ) : (
            filtered.map((song) => {
              const added = selected?.songs.some((s) => s.id === song.id);

              return (
                <div
                  key={song.id}
                  className="flex items-center gap-3 border-b border-white/5 py-4"
                >
                  <button onClick={() => playSong(song)}>
                    <Play size={17} className="text-violet-400" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{song.title}</p>
                    <p className="truncate text-xs text-gray-500">
                      {song.artist} · {song.genre}
                    </p>
                  </div>

                  <span className="text-xs text-gray-500">
                    {formatTime(song.duration)}
                  </span>

                  <button
                    disabled={!selected || added}
                    onClick={() => addSong(song)}
                    aria-label="Add song"
                    className="text-violet-400 disabled:opacity-30"
                  >
                    <Plus size={19} />
                  </button>
                </div>
              );
            })
          )}
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-[#1b1c26] px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Disc3 className="shrink-0 text-violet-400" size={25} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {current?.title || "Nothing playing"}
              </p>
              <p className="truncate text-xs text-gray-500">
                {current?.artist || "Select a song"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <button onClick={() => changeSong(-1)} aria-label="Previous">
              <SkipBack size={20} />
            </button>
            <button
              onClick={() => {
                if (!current && songs.length) playSong(songs[0]);
                else setPlaying(!playing);
              }}
              className="rounded-full bg-violet-500 p-3"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
            <button onClick={() => changeSong(1)} aria-label="Next">
              <SkipForward size={20} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
