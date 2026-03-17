"use client";

import { useState, useEffect, useRef } from "react";

const SEED =
  "$1M profit. 4 hours a day. 4 days a week. $20K–$50K software and website builds. Already done.";

const WEEDS = [
  "I have to figure it out",
  "It has to be hard",
  "I need more time",
  "I need more money",
  "I have to sacrifice",
  "It's going to take years",
  "I'm not ready yet",
];

export default function GardenOfIntent() {
  const [stage, setStage] = useState("home");
  const [weedInput, setWeedInput] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [breathPhase, setBreathPhase] = useState("inhale");
  const [breathCount, setBreathCount] = useState(0);
  const [pulseSize, setPulseSize] = useState(1);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (stage === "stillness") {
      let count = 0;
      intervalRef.current = setInterval(() => {
        count++;
        if (count % 8 < 4) {
          setBreathPhase("inhale");
          setPulseSize(1 + (count % 4) * 0.08);
        } else {
          setBreathPhase("exhale");
          setPulseSize(1.32 - (count % 4) * 0.08);
        }
        if (count % 8 === 0) setBreathCount((c) => c + 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [stage]);

  const callClaude = async (userMessage, systemPrompt) => {
    setLoading(true);
    setAiResponse("");
    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userMessage, systemPrompt }),
      });
      const data = await res.json();
      setAiResponse(data.text || "The stillness is already there. Return to it.");
    } catch {
      setAiResponse("The stillness is already there. Return to it.");
    }
    setLoading(false);
  };

  const handleWeedSubmit = async () => {
    if (!weedInput.trim()) return;
    await callClaude(
      `The weed thought pulling me back: "${weedInput}"`,
      `You are a guide helping J.R. return to the I am — the formless awareness beneath all ego. J.R. has planted a seed: "${SEED}" — this is already done, not a wish. When J.R. gives you a "weed" thought — a belief pulling him back into ego/grind — your job is to: 1) Name it clearly as a weed, not truth. 2) Show him how it's sustaining the old reality. 3) In 2-3 sentences maximum, redirect him back to the stillness. Be direct, not gentle. Do not coddle. No bullet points. Speak to the I am in him, not the small self.`
    );
    setStage("weed_response");
  };

  const handleSeedStage = async () => {
    setStage("seed");
    await callClaude(
      "I am returning to the seed. Help me feel it as already done, not as a wish.",
      `You are a guide helping J.R. embody the I am. His seed is: "${SEED}" — already done at the level of awareness. Help him feel the difference between the ego wanting this versus the I am knowing it. 3-4 sentences maximum. Speak directly into the stillness he has already touched. No fluff. No encouragement. Just truth.`
    );
  };

  const styles = {
    app: {
      minHeight: "100vh",
      background: "#050508",
      color: "#e8e4d9",
      fontFamily: "'Georgia', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "2rem",
      position: "relative",
      overflow: "hidden",
    },
    grain: {
      position: "fixed",
      inset: 0,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
      pointerEvents: "none",
      zIndex: 0,
    },
    glow: {
      position: "fixed",
      width: "600px",
      height: "600px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(180,140,80,0.04) 0%, transparent 70%)",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      pointerEvents: "none",
      zIndex: 0,
    },
    container: {
      position: "relative",
      zIndex: 1,
      maxWidth: "560px",
      width: "100%",
      textAlign: "center",
    },
    title: {
      fontSize: "0.65rem",
      letterSpacing: "0.35em",
      textTransform: "uppercase",
      color: "#8a7a5a",
      marginBottom: "3rem",
    },
    heading: {
      fontSize: "2.2rem",
      fontWeight: "normal",
      color: "#e8e4d9",
      lineHeight: 1.2,
      marginBottom: "1.5rem",
      fontStyle: "italic",
    },
    subtext: {
      fontSize: "1rem",
      color: "#6a6050",
      lineHeight: 1.8,
      marginBottom: "3rem",
    },
    seedBox: {
      border: "1px solid rgba(180,140,80,0.2)",
      padding: "1.5rem",
      marginBottom: "3rem",
      background: "rgba(180,140,80,0.03)",
    },
    seedLabel: {
      fontSize: "0.6rem",
      letterSpacing: "0.3em",
      textTransform: "uppercase",
      color: "#8a7a5a",
      marginBottom: "0.75rem",
    },
    seedText: {
      fontSize: "1rem",
      color: "#c8b878",
      lineHeight: 1.7,
      fontStyle: "italic",
    },
    btn: {
      background: "transparent",
      border: "1px solid rgba(180,140,80,0.4)",
      color: "#c8b878",
      padding: "0.9rem 2.5rem",
      fontSize: "0.7rem",
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s",
      margin: "0.5rem",
      fontFamily: "Georgia, serif",
    },
    btnGhost: {
      background: "transparent",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "#6a6050",
      padding: "0.7rem 2rem",
      fontSize: "0.65rem",
      letterSpacing: "0.25em",
      textTransform: "uppercase",
      cursor: "pointer",
      transition: "all 0.3s",
      margin: "0.5rem",
      fontFamily: "Georgia, serif",
    },
    textarea: {
      width: "100%",
      background: "rgba(255,255,255,0.02)",
      border: "1px solid rgba(180,140,80,0.2)",
      color: "#e8e4d9",
      padding: "1rem",
      fontSize: "1rem",
      lineHeight: 1.7,
      fontFamily: "Georgia, serif",
      resize: "none",
      outline: "none",
      marginBottom: "1.5rem",
      boxSizing: "border-box",
    },
    aiText: {
      fontSize: "1.05rem",
      color: "#c8b878",
      lineHeight: 1.9,
      fontStyle: "italic",
      marginBottom: "2rem",
      textAlign: "left",
    },
    orb: {
      width: "120px",
      height: "120px",
      borderRadius: "50%",
      background:
        "radial-gradient(circle, rgba(180,140,80,0.15) 0%, rgba(180,140,80,0.03) 60%, transparent 100%)",
      border: "1px solid rgba(180,140,80,0.2)",
      margin: "0 auto 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "0.65rem",
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      color: "#8a7a5a",
      transition: "transform 1s ease-in-out",
    },
    weedPill: {
      display: "inline-block",
      border: "1px solid rgba(255,255,255,0.08)",
      color: "#4a4040",
      padding: "0.4rem 1rem",
      fontSize: "0.8rem",
      margin: "0.3rem",
      cursor: "pointer",
      transition: "all 0.2s",
      fontFamily: "Georgia, serif",
      fontStyle: "italic",
    },
  };

  if (stage === "home")
    return (
      <div style={styles.app}>
        <div style={styles.grain} />
        <div style={styles.glow} />
        <div style={styles.container}>
          <div style={styles.title}>Garden of Intent</div>
          <h1 style={styles.heading}>Already done.</h1>
          <p style={styles.subtext}>
            Return here when the small self rushes back in.
            <br />
            The seed is planted. The soil is alive.
          </p>
          <div style={styles.seedBox}>
            <div style={styles.seedLabel}>The Seed</div>
            <div style={styles.seedText}>{SEED}</div>
          </div>
          <div>
            <button style={styles.btn} onClick={() => setStage("weed")}>
              A weed is pulling me back
            </button>
            <br />
            <button style={styles.btn} onClick={() => setStage("stillness")}>
              Return to stillness
            </button>
            <br />
            <button style={styles.btnGhost} onClick={handleSeedStage}>
              Restate the knowing
            </button>
          </div>
        </div>
      </div>
    );

  if (stage === "weed")
    return (
      <div style={styles.app}>
        <div style={styles.grain} />
        <div style={styles.container}>
          <div style={styles.title}>Name the Weed</div>
          <p style={styles.subtext}>
            What thought is pulling you back into the small self?
          </p>
          <div style={{ marginBottom: "1rem", textAlign: "left" }}>
            {WEEDS.map((w) => (
              <span
                key={w}
                style={styles.weedPill}
                onClick={() => setWeedInput(w)}
              >
                {w}
              </span>
            ))}
          </div>
          <textarea
            style={styles.textarea}
            rows={3}
            placeholder="Or write your own..."
            value={weedInput}
            onChange={(e) => setWeedInput(e.target.value)}
          />
          <br />
          <button style={styles.btn} onClick={handleWeedSubmit}>
            Pull it out
          </button>
          <button style={styles.btnGhost} onClick={() => setStage("home")}>
            Back
          </button>
        </div>
      </div>
    );

  if (stage === "weed_response")
    return (
      <div style={styles.app}>
        <div style={styles.grain} />
        <div style={styles.container}>
          <div style={styles.title}>The Weed Exposed</div>
          {loading ? (
            <p style={{ color: "#6a6050", fontStyle: "italic" }}>
              Seeing clearly...
            </p>
          ) : (
            <p style={styles.aiText}>{aiResponse}</p>
          )}
          {!loading && (
            <>
              <button
                style={styles.btn}
                onClick={() => setStage("stillness")}
              >
                Return to stillness
              </button>
              <button
                style={styles.btnGhost}
                onClick={() => {
                  setWeedInput("");
                  setStage("weed");
                }}
              >
                Another weed
              </button>
              <button
                style={styles.btnGhost}
                onClick={() => setStage("home")}
              >
                Home
              </button>
            </>
          )}
        </div>
      </div>
    );

  if (stage === "stillness")
    return (
      <div style={styles.app}>
        <div style={styles.grain} />
        <div style={styles.container}>
          <div style={styles.title}>I Am</div>
          <div style={{ ...styles.orb, transform: `scale(${pulseSize})` }}>
            {breathPhase}
          </div>
          <p style={{ ...styles.subtext, marginBottom: "1rem" }}>
            {breathPhase === "inhale"
              ? "Breathe in — I am."
              : "Breathe out — already done."}
          </p>
          <p
            style={{
              color: "#4a4040",
              fontSize: "0.75rem",
              marginBottom: "2rem",
            }}
          >
            {breathCount} breath{breathCount !== 1 ? "s" : ""}
          </p>
          <p
            style={{
              color: "#6a6050",
              fontStyle: "italic",
              fontSize: "0.9rem",
              marginBottom: "2rem",
              lineHeight: 1.8,
            }}
          >
            Notice what is watching.
            <br />
            That is you.
            <br />
            Not the thought. Not the plan.
            <br />
            The one who is aware.
          </p>
          {breathCount >= 3 && (
            <>
              <button style={styles.btn} onClick={handleSeedStage}>
                Plant the seed from here
              </button>
              <br />
            </>
          )}
          <button style={styles.btnGhost} onClick={() => setStage("home")}>
            Home
          </button>
        </div>
      </div>
    );

  if (stage === "seed")
    return (
      <div style={styles.app}>
        <div style={styles.grain} />
        <div style={styles.container}>
          <div style={styles.title}>The Knowing</div>
          <div style={styles.seedBox}>
            <div style={styles.seedLabel}>Already Done</div>
            <div style={styles.seedText}>{SEED}</div>
          </div>
          {loading ? (
            <p style={{ color: "#6a6050", fontStyle: "italic" }}>
              Deepening...
            </p>
          ) : (
            <p style={styles.aiText}>{aiResponse}</p>
          )}
          {!loading && (
            <button
              style={styles.btnGhost}
              onClick={() => setStage("home")}
            >
              Return to garden
            </button>
          )}
        </div>
      </div>
    );

  return null;
}
