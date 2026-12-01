"use client";

import { useMemo, useState } from "react";

const characters = [
  { title: "CEO OF THE SWAMP", role: "Chief lily-pad officer", stats: ["Hustle 98", "Croak 42", "Drip 91"], color: "mint", emoji: "🐸" },
  { title: "POND DEGEN", role: "Professional pond enjoyer", stats: ["Hustle 76", "Croak 99", "Drip 64"], color: "orange", emoji: "🐸" },
  { title: "LILY PAD ROYALTY", role: "Heir to absolutely nothing", stats: ["Hustle 55", "Croak 81", "Drip 100"], color: "purple", emoji: "👑" },
  { title: "FROGGIN' ROCKSTAR", role: "Local noise complaint", stats: ["Hustle 88", "Croak 100", "Drip 87"], color: "blue", emoji: "🎸" },
];

export default function Home() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [joined, setJoined] = useState(false);
  const [name, setName] = useState("NEW SWAMP LEGEND");
  const [fileName, setFileName] = useState("");
  const spots = useMemo(() => [
    { left: "18%", top: "30%" }, { left: "43%", top: "20%" }, { left: "69%", top: "36%" },
    { left: "29%", top: "65%" }, { left: "58%", top: "68%" }, { left: "82%", top: "61%" },
  ], []);

  function handleUpload(file?: File) {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name);
    setPhoto(URL.createObjectURL(file));
    setSelected(null);
    setJoined(false);
  }

  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">F</span> FROGINALS <span className="brand-sub">PRESENTS</span></a>
        <a className="nav-link" href="#city">EXPLORE SWAMP CITY ↗</a>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> THE SWAMP IS GETTING BIGGER</div>
          <h1>MAKE ME<br/><span>FROGINAL.</span></h1>
          <p className="hero-text">Your face. Your frog. Your place in the most questionable city on the internet.</p>
          <a className="primary-button" href="#create">GET FROGINAL <span>↓</span></a>
          <div className="hero-note">NO WALLET. NO GATEKEEPING. JUST SWAMP ENERGY.</div>
        </div>
        <div className="hero-art" aria-label="Pixel-art frog character illustration">
          <div className="sun-disc" />
          <div className="pixel-cloud cloud-one" />
          <div className="pixel-cloud cloud-two" />
          <div className="hero-platform"><div className="platform-top" /><div className="platform-side" /></div>
          <div className="hero-frog"><div className="frog-eye left" /><div className="frog-eye right" /><div className="frog-mouth" /><div className="frog-shirt">SWAMP<br/>CEO</div></div>
          <div className="float-tag tag-one">RARE-ish</div><div className="float-tag tag-two">100% FROG</div>
          <div className="spark spark-one">✦</div><div className="spark spark-two">✳</div>
        </div>
      </section>

      <section className="create-section" id="create">
        <div className="wrap">
          <div className="section-kicker">01 / YOUR TRANSFORMATION</div>
          <h2>ENTER THE <span>SWAMP.</span></h2>
          <p className="section-intro">Drop in a photo. Pick the frog version of yourself. Become local legend material.</p>
          <div className="creator-grid">
            <label className="upload-card" htmlFor="photo-upload">
              {photo ? <img className="uploaded-photo" src={photo} alt="Your uploaded photo" /> : <div className="upload-placeholder"><span className="upload-icon">＋</span><strong>DROP YOUR PHOTO HERE</strong><small>or click to browse · JPG, PNG, WEBP</small></div>}
              <input id="photo-upload" type="file" accept="image/png,image/jpeg,image/webp" onChange={e => handleUpload(e.target.files?.[0])} />
              {photo && <span className="change-photo">CHANGE PHOTO</span>}
            </label>
            <div className="creator-controls">
              <div className="step-heading"><span>STEP 1</span><strong>UPLOAD YOUR HUMAN FORM</strong></div>
              <div className="step-heading second"><span>STEP 2</span><strong>CHOOSE YOUR FROGINAL</strong></div>
              <div className="character-grid">
                {characters.map((character, index) => (
                  <button key={character.title} className={`character-card ${character.color} ${selected === index ? "chosen" : ""}`} onClick={() => setSelected(index)} disabled={!photo}>
                    <span className="character-pixel">{character.emoji}</span>
                    <strong>{character.title}</strong><small>{character.role}</small>
                    <span className="card-stats">{character.stats.join(" · ")}</span>
                    {selected === index && <span className="selected-mark">✓ SELECTED</span>}
                  </button>
                ))}
              </div>
              <div className="name-field"><label htmlFor="frog-name">YOUR SWAMP NAME</label><input id="frog-name" value={name} onChange={e => setName(e.target.value)} maxLength={24}/></div>
              <button className="primary-button join-button" disabled={!photo || selected === null} onClick={() => setJoined(true)}>ADD ME TO SWAMP CITY <span>→</span></button>
              {!photo && <p className="helper-text">Upload a photo to unlock your character selection.</p>}
              {photo && selected === null && <p className="helper-text">Pick the version of you that belongs in the swamp.</p>}
              {joined && <p className="success-note">YOU'RE ON THE MAP! Your local demo character has joined Swamp City.</p>}
            </div>
          </div>
          <p className="demo-note">PREVIEW BUILD: character variations are sample designs. AI photo transformation and permanent accounts are not connected yet.</p>
        </div>
      </section>

      <section className="city-section" id="city">
        <div className="wrap">
          <div className="city-heading"><div><div className="section-kicker">02 / THE COMMUNITY WORLD</div><h2>WELCOME TO <span>SWAMP CITY.</span></h2></div><div className="city-count"><strong>{joined ? "001" : "000"}</strong><small>NEW LOCALS<br/>IN THIS PREVIEW</small></div></div>
          <p className="section-intro">A tiny pixel-art town with big main-character energy. The city grows one FROGINAL at a time.</p>
          <div className="city-map">
            <div className="map-label hotel">SWAMP HOTEL</div><div className="map-label plaza">CROAK PLAZA</div><div className="map-label park">LILY PAD PARK</div><div className="map-label arcade">ARCADE</div><div className="map-label market">CROAK STREET</div><div className="map-label hub">BUS STOP</div>
            <div className="map-building hotel-building"><span>▥</span><b>HOTEL</b></div><div className="map-building arcade-building"><span>▣</span><b>ARCADE</b></div><div className="map-building shop-building"><span>▤</span><b>SHOP</b></div>
            <div className="pond pond-one" /><div className="pond pond-two" /><div className="plaza-stone" /><div className="map-road road-a" /><div className="map-road road-b" />
            {joined && <div className="map-avatar" style={spots[2]} title={name}>{characters[selected ?? 0].emoji}<small>YOU</small></div>}
            {!joined && <div className="map-empty-pin">?</div>}
            <div className="map-caption">A SHARED WORLD IN THE MAKING</div>
          </div>
          <div className="district-list"><span>01 · HOTEL & ROOFTOP</span><span>02 · CROAK STREET</span><span>03 · LILY PAD PARK</span><span>04 · ARCADE</span><span>05 · COMMUNITY BUS</span></div>
        </div>
      </section>

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">F</span> FROGINALS</a><span>BUILT FOR THE SWAMP. POWERED BY THE PEOPLE.</span><span>© 2026 FROGINALS</span></footer>
    </main>
  );
}