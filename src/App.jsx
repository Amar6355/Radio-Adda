import { useState } from "react";
import "./App.css";

const atmospheres = [
  { id: "rain", icon: "🌧️", name: "Rain" },
  { id: "autumn", icon: "🍂", name: "Patjhad" },
  { id: "sunny", icon: "☀️", name: "Sunny" },
  { id: "winter", icon: "❄️", name: "Winter" },
  { id: "night", icon: "🌙", name: "Night" },
  { id: "spring", icon: "🌸", name: "Spring" },
];

const moods = [
  { id: "romantic", icon: "❤️", name: "Romantic" },
  { id: "sad", icon: "💔", name: "Sad" },
  { id: "chill", icon: "😎", name: "Chill" },
  { id: "masti", icon: "🔥", name: "Masti" },
  { id: "emotional", icon: "🥀", name: "Emotional" },
  { id: "party", icon: "🕺", name: "Party" },
  { id: "nostalgic", icon: "🫶", name: "Nostalgic" },
  { id: "drive", icon: "🚗", name: "Drive" },
];

function HomePage({ onEnter }) {
  return (
    <div className="home-page">

      <div className="home-light light-one"></div>
      <div className="home-light light-two"></div>

      <main className="home-content">

        <div className="radio-logo">📻</div>

        <div className="est">EST. 2026 • 24/7</div>

        <h1 className="home-title">
          <span>RADIO</span>
          <strong>ADDA</strong>
        </h1>

        <div className="gold-line"></div>

        <p className="home-tagline">
          Purane gaane, naye memories.
        </p>

        <p className="home-quote">
          "Some songs are not heard,
          <br />
          they are felt."
        </p>

        <button className="enter-button" onClick={onEnter}>
          <span>ENTER THE ADDA</span>
          <b>→</b>
        </button>

        <p className="home-note">
          No account. No noise. Just music.
        </p>

        <div className="step-inside">
          ↓
          <span>STEP INSIDE</span>
        </div>

      </main>
    </div>
  );
}

function MusicPage({ onBack }) {
  const [selectedAtmospheres, setSelectedAtmospheres] = useState([]);
  const [selectedMoods, setSelectedMoods] = useState([]);

  const toggleItem = (id, setter) => {
    setter((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const playVibe = () => {
    const selected = [
      ...atmospheres
        .filter((item) => selectedAtmospheres.includes(item.id))
        .map((item) => item.name),

      ...moods
        .filter((item) => selectedMoods.includes(item.id))
        .map((item) => item.name),
    ];

    if (selected.length === 0) {
      alert("Playing Radio Adda Random Mix 🎧");
    } else {
      alert(`Playing your vibe: ${selected.join(" + ")} 🎧`);
    }
  };

  return (
    <div className="music-page">

      <header className="music-nav">
        <button className="back-button" onClick={onBack}>
          ← HOME
        </button>

        <div className="music-logo">
          📻 RADIO ADDA
        </div>

        <span className="live">
          ● LIVE
        </span>
      </header>

      <section className="player-section">

        <div className="player-info">
          <p>RADIO ADDA FM</p>

          <h1>
            Your music.
            <br />
            <span>Your mood.</span>
          </h1>

          <p className="player-subtitle">
            Pick an atmosphere, choose a mood,
            or combine both.
          </p>
        </div>

        <div className="radio-player">

          <div className="player-top">
            <span>NOW PLAYING</span>
            <span>FM 90.5</span>
          </div>

          <div className="player-screen">

            <div className="vinyl">
              ♪
            </div>

            <div>
              <h2>Radio Adda</h2>
              <p>Choose your vibe to begin</p>
            </div>

          </div>

          <div className="player-controls">
            <button>↶</button>

            <button className="main-play">
              ▶
            </button>

            <button>↷</button>
          </div>

          <div className="player-progress">
            <span>0:00</span>
            <div>
              <i></i>
            </div>
            <span>3:42</span>
          </div>

        </div>

      </section>

      <section className="choices">

        <div className="choice-heading">
          <small>01 — ATMOSPHERE</small>
          <h2>What kind of world are you in?</h2>
        </div>

        <div className="choice-grid atmosphere-grid">

          {atmospheres.map((item) => (
            <button
              key={item.id}
              className={
                selectedAtmospheres.includes(item.id)
                  ? "choice selected"
                  : "choice"
              }
              onClick={() =>
                toggleItem(item.id, setSelectedAtmospheres)
              }
            >
              <span>{item.icon}</span>
              <strong>{item.name}</strong>

              {selectedAtmospheres.includes(item.id) && (
                <b>✓</b>
              )}
            </button>
          ))}

        </div>

        <div className="choice-heading mood-heading">
          <small>02 — MOOD</small>
          <h2>What are you feeling?</h2>
        </div>

        <div className="choice-grid mood-grid">

          {moods.map((item) => (
            <button
              key={item.id}
              className={
                selectedMoods.includes(item.id)
                  ? "choice selected"
                  : "choice"
              }
              onClick={() =>
                toggleItem(item.id, setSelectedMoods)
              }
            >
              <span>{item.icon}</span>
              <strong>{item.name}</strong>

              {selectedMoods.includes(item.id) && (
                <b>✓</b>
              )}
            </button>
          ))}

        </div>

        <button className="play-vibe" onClick={playVibe}>
          🎧 PLAY MY VIBE
        </button>

      </section>

    </div>
  );
}

function App() {
  const [page, setPage] = useState("home");

  return page === "home" ? (
    <HomePage onEnter={() => setPage("music")} />
  ) : (
    <MusicPage onBack={() => setPage("home")} />
  );
}

export default App;