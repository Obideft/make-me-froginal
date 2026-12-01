"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

const characters = [
  { title: "CEO OF THE SWAMP", role: "Chief lily-pad officer", stats: ["HUSTLE 98", "CROAK 42", "DRIP 91"], color: "mint", emoji: "🐸", tag: "THE BOSS" },
  { title: "POND DEGEN", role: "Professional pond enjoyer", stats: ["HUSTLE 76", "CROAK 99", "DRIP 64"], color: "orange", emoji: "🐸", tag: "CHAOTIC" },
  { title: "LILY PAD ROYALTY", role: "Heir to absolutely nothing", stats: ["HUSTLE 55", "CROAK 81", "DRIP 100"], color: "purple", emoji: "👑", tag: "ROYALTY" },
  { title: "FROGGIN' ROCKSTAR", role: "Local noise complaint", stats: ["HUSTLE 88", "CROAK 100", "DRIP 87"], color: "blue", emoji: "🎸", tag: "LOUD" },
];

export default function Home() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [joined, setJoined] = useState(false);
  const [name, setName] = useState("NEW SWAMP LEGEND");
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const spots = useMemo(() => [
    { left: "18%", top: "30%" }, { left: "43%", top: "20%" }, { left: "69%", top: "36%" },
    { left: "29%", top: "65%" }, { left: "58%", top: "68%" }, { left: "82%", top: "61%" },
  ], []);

  useEffect(() => () => { if (photo) URL.revokeObjectURL(photo); }, [photo]);

  function handleUpload(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please choose a JPG, PNG or WEBP image.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("That image is over 10 MB. Try a smaller photo.");
      return;
    }
    setError("");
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
          <p className="hero-text">Turn your human form into a certified swamp legend. Pick your frog, claim your name, and find your spot in the city.</p>
          <a className="primary-button" href="#create">LET&apos;S FROGINALIZE <span>↓</span></a>
          <div className="hero-note">NO WALLET. NO GATEKEEPING. JUST GOOD FROG ENERGY.</div>
          <div className="hero-steps"><span><b>01</b> UPLOAD</span><i>→</i><span><b>02</b> CHOOSE</span><i>→</i><span><b>03</b> JOIN</span></div>
        </div>
        <div className={`upload-card hero-upload-card ${dragging ? "is-dragging" : ""} ${photo ? "has-photo" : ""}`}
          onDragOver={e => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={e => { e.preventDefault(); setDragging(false); handleUpload(e.dataTransfer.files?.[0]); }}>
          {photo ? <Image className="uploaded-photo" src={photo} alt="Your uploaded photo preview" width={800} height={800} unoptimized /> : (
            <button type="button" className="upload-placeholder upload-trigger" onClick={() => inputRef.current?.click()}>
              <span className="upload-icon">＋</span>
              <strong>DROP YOUR PHOTO HERE</strong>
              <small>or click to browse your device</small>
              <span className="primary-button">CHOOSE IMAGE <span>↑</span></span>
              <span className="upload-format">JPG · PNG · WEBP / MAX 10 MB</span>
            </button>
          )}
          <input ref={inputRef} id="photo-upload" className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={e => handleUpload(e.target.files?.[0])} />
          {photo && <div className="photo-overlay"><span className="photo-ready">PHOTO LOADED ✓</span><button type="button" className="change-photo" onClick={() => inputRef.current?.click()}>CHANGE PHOTO ↗</button></div>}
          {error && <p className="upload-error" role="alert">{error}</p>}
        </div>
      </section>

      <section className="create-section" id="create">
        <div className="wrap">
          <div className="section-kicker">01 / BUILD YOUR CHARACTER</div>
          <h2>YOUR FACE. <span>FROGIFIED.</span></h2>
          <p className="section-intro">Choose the swamp identity that matches your energy. These are preview character styles for the first build.</p>
          <div className="creator-grid">
            <div className="creator-controls full-controls">
              <div className="step-heading"><span>STEP 1</span><strong>YOUR HUMAN FORM</strong><small>{photo ? "PHOTO READY" : "WAITING FOR PHOTO"}</small></div>
              <div className="step-heading second"><span>STEP 2</span><strong>PICK YOUR FROGINAL</strong></div>
              <div className="character-grid">
                {characters.map((character, index) => (
                  <button key={character.title} className={`character-card ${character.color} ${selected === index ? "chosen" : ""}`} onClick={() => { setSelected(index); setJoined(false); }} disabled={!photo}>
                    <span className="character-tag">{character.tag}</span>
                    <span className="character-pixel">{character.emoji}</span>
                    <strong>{character.title}</strong><small>{character.role}</small>
                    <span className="card-stats">{character.stats.join(" · ")}</span>
                    {selected === index && <span className="selected-mark">✓ SELECTED</span>}
                  </button>
                ))}
              </div>
              <div className="name-field"><label htmlFor="frog-name">STEP 3 / YOUR SWAMP NAME</label><input id="frog-name" value={name} onChange={e => setName(e.target.value.toUpperCase())} maxLength={24} placeholder="TYPE YOUR SWAMP NAME"/></div>
              <button className="primary-button join-button" disabled={!photo || selected === null || !name.trim()} onClick={() => setJoined(true)}>ADD ME TO SWAMP CITY <span>→</span></button>
              {!photo && <p className="helper-text">↑ Start by uploading a photo above to unlock your frog styles.</p>}
              {photo && selected === null && <p className="helper-text">Nice photo. Now pick the version of you that belongs in the swamp.</p>}
              {joined && <p className="success-note" role="status">YOU&apos;RE ON THE MAP! {name} has joined this local preview.</p>}
            </div>
          </div>
          <p className="demo-note">EARLY PREVIEW: character styles are sample designs. AI photo transformation, shared accounts and permanent city placement are the next build steps.</p>
        </div>
      </section>

      <section className="city-section" id="city">
        <div className="wrap">
          <div className="city-heading"><div><div className="section-kicker">02 / THE COMMUNITY WORLD</div><h2>WELCOME TO <span>SWAMP CITY.</span></h2></div><div className="city-count"><strong>{joined ? "001" : "000"}</strong><small>NEW LOCALS<br/>IN THIS PREVIEW</small></div></div>
          <p className="section-intro">A pixel-art town with room for everybody. Every new FROGINAL helps the swamp come alive.</p>
          <div className="city-map">
            {joined && <div className="map-avatar" style={spots[2]} title={name}>{characters[selected ?? 0].emoji}<small>YOU</small></div>}
            {!joined && <div className="map-empty-pin">YOUR SPOT?</div>}
            <div className="map-caption">A SHARED WORLD IN THE MAKING</div>
          </div>
          <div className="district-list"><span>01 · HOTEL & ROOFTOP</span><span>02 · CROAK STREET</span><span>03 · LILY PAD PARK</span><span>04 · ARCADE</span><span>05 · COMMUNITY BUS</span></div>
        </div>
      </section>

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">F</span> FROGINALS</a><span>BUILT FOR THE SWAMP. POWERED BY THE PEOPLE.</span><span>© 2026 FROGINALS</span></footer>
    </main>
  );
}
