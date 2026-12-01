"use client";

import { useState } from "react";

export default function Home() {
  const [showInstructions, setShowInstructions] = useState(false);

  return (
    <main className="cyber-container">

      <nav className="navbar">
        <div className="logo">
          CYBER<span>ATTACK</span>
        </div>

        <div className="nav-status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>
      </nav>

      <section className="hero">

        <div className="hero-content">

          <p className="subtitle">
            // CYBERSECURITY ARCADE EXPERIENCE
          </p>

          <h1>
            DEFEND THE
            <span> NETWORK</span>
          </h1>

          <p className="description">
            The digital world is under attack.
            Become an ethical hacker, destroy viruses,
            neutralize malware and protect the network.
          </p>

          <div className="hero-buttons">

            <button
              className="start-button"
              onClick={() => window.location.href = "/game"}
            >
              ▶ START GAME
            </button>

            <button
              className="info-button"
              onClick={() => setShowInstructions(!showInstructions)}
            >
              HOW TO PLAY
            </button>

          </div>

          {showInstructions && (
            <div className="instructions">
              <h3>MISSION INSTRUCTIONS</h3>
              <p>← → : Move your paddle</p>
              <p>Destroy viruses and malware.</p>
              <p>Collect power-ups and protect the network.</p>
              <p>Defeat the final boss!</p>
            </div>
          )}

        </div>

        <div className="hero-visual">

          <div className="circle">
            <div className="inner-circle">
              <span>CYBER</span>
              <strong>⚡</strong>
              <span>DEFENSE</span>
            </div>
          </div>

          <div className="floating-card card-one">
            <span>THREAT DETECTED</span>
            <strong>VIRUS_01</strong>
          </div>

          <div className="floating-card card-two">
            <span>NETWORK STATUS</span>
            <strong>PROTECTED</strong>
          </div>

        </div>

      </section>

      <section className="missions">

        <h2>YOUR MISSIONS</h2>

        <div className="mission-grid">

          {[
            ["01", "VIRUS ATTACK", "Eliminate dangerous viruses."],
            ["02", "MALWARE INVASION", "Destroy malicious software."],
            ["03", "FIREWALL BREACH", "Break infected firewalls."],
            ["04", "DATABASE CRISIS", "Protect sensitive data."],
            ["05", "FINAL BOSS", "Defeat the master virus."]
          ].map((mission) => (

            <div className="mission-card" key={mission[0]}>
              <span>{mission[0]}</span>
              <h3>{mission[1]}</h3>
              <p>{mission[2]}</p>
            </div>

          ))}

        </div>

      </section>

      <footer>
        CYBER ATTACK © 2026 — PROTECT THE DIGITAL WORLD
      </footer>

    </main>
  );
}