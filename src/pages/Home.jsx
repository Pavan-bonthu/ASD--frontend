import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    // Animated particle grid on canvas
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    // Dots grid
    const cols = Math.floor(W / 48);
    const rows = Math.floor(H / 48);
    const dots = [];
    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c <= cols; c++) {
        dots.push({
          x: c * 48,
          y: r * 48,
          baseAlpha: Math.random() * 0.25 + 0.05,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.008 + 0.004,
        });
      }
    }

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 1;
      dots.forEach((d) => {
        const alpha = d.baseAlpha + Math.sin(t * d.speed + d.phase) * 0.15;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,255,200,${Math.max(0, alpha)})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const features = [
    { icon: "◈", title: "Multi-Model AI", desc: "Logistic Regression, Random Forest & XGBoost — best model auto-selected based on accuracy.", accent: "#00ffc8" },
    { icon: "◎", title: "Explainable Output", desc: "Feature importance charts reveal exactly which factors drove the prediction.", accent: "#00c8ff" },
    { icon: "◉", title: "Risk Stratification", desc: "High / Medium / Low risk levels with probability scores for informed action.", accent: "#a78bfa" },
    { icon: "⬡", title: "Zero Data Storage", desc: "All screening runs in real-time memory. No personal data is ever persisted.", accent: "#fb923c" },
    { icon: "◫", title: "Clinician-Ready", desc: "Designed for parents, teachers, and healthcare professionals alike.", accent: "#34d399" },
    { icon: "◬", title: "Production Stack", desc: "React + FastAPI architecture — deployable globally in minutes.", accent: "#f472b6" },
  ];

  const steps = [
    { n: "01", title: "Fill Form", desc: "10 behavioral questions + basic demographics" },
    { n: "02", title: "AI Processes", desc: "17 features analyzed by trained ML models" },
    { n: "03", title: "Score Generated", desc: "Risk level + probability returned instantly" },
    { n: "04", title: "Act on Results", desc: "Consult a specialist if indicators detected" },
  ];

  return (
    <div style={{ fontFamily: "'DM Mono', 'Courier New', monospace", background: "#060a0f", minHeight: "100vh", color: "#e2e8f0", overflowX: "hidden" }}>

      {/* Google Font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Orbitron:wght@400;700;900&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .orbitron { font-family: 'Orbitron', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes pulse-ring {
          0%   { box-shadow: 0 0 0 0 rgba(0,255,200,0.4); }
          70%  { box-shadow: 0 0 0 14px rgba(0,255,200,0); }
          100% { box-shadow: 0 0 0 0 rgba(0,255,200,0); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes glitch {
          0%,100%{ clip-path: inset(0 0 100% 0); }
          10%    { clip-path: inset(30% 0 50% 0); transform: translate(-4px); }
          20%    { clip-path: inset(10% 0 70% 0); transform: translate(4px); }
          30%    { clip-path: inset(60% 0 20% 0); transform: translate(-2px); }
          40%    { clip-path: inset(0 0 0 0);     transform: translate(0); }
        }

        .fade-up-1 { animation: fadeUp 0.7s ease forwards; opacity: 0; animation-delay: 0.1s; }
        .fade-up-2 { animation: fadeUp 0.7s ease forwards; opacity: 0; animation-delay: 0.25s; }
        .fade-up-3 { animation: fadeUp 0.7s ease forwards; opacity: 0; animation-delay: 0.4s; }
        .fade-up-4 { animation: fadeUp 0.7s ease forwards; opacity: 0; animation-delay: 0.55s; }

        .feature-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 28px 24px;
          transition: all 0.3s ease;
          cursor: default;
          position: relative;
          overflow: hidden;
        }
        .feature-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(0,255,200,0.04), transparent);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .feature-card:hover {
          border-color: rgba(0,255,200,0.3);
          transform: translateY(-4px);
          background: rgba(0,255,200,0.04);
        }
        .feature-card:hover::before { opacity: 1; }

        .cta-primary {
          background: linear-gradient(135deg, #00ffc8, #00c8ff);
          color: #060a0f;
          border: none;
          padding: 14px 36px;
          border-radius: 8px;
          font-family: 'Orbitron', monospace;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.2s;
          animation: pulse-ring 2.5s infinite;
        }
        .cta-primary:hover { transform: scale(1.04); opacity: 0.92; }

        .cta-secondary {
          background: transparent;
          color: #00ffc8;
          border: 1px solid rgba(0,255,200,0.4);
          padding: 14px 36px;
          border-radius: 8px;
          font-family: 'Orbitron', monospace;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.2s;
        }
        .cta-secondary:hover { background: rgba(0,255,200,0.07); border-color: #00ffc8; }

        .step-num {
          font-family: 'Orbitron', monospace;
          font-size: 11px;
          font-weight: 900;
          color: #00ffc8;
          background: rgba(0,255,200,0.1);
          border: 1px solid rgba(0,255,200,0.3);
          border-radius: 6px;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 14px;
          letter-spacing: 1px;
        }

        .connector {
          position: absolute;
          top: 22px;
          left: calc(50% + 22px);
          width: calc(100% - 44px);
          height: 1px;
          background: linear-gradient(90deg, rgba(0,255,200,0.5), rgba(0,200,255,0.2));
        }

        .scanline {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, rgba(0,255,200,0.15), transparent);
          animation: scanline 6s linear infinite;
          pointer-events: none;
          z-index: 100;
        }

        .stat-box {
          border: 1px solid rgba(0,255,200,0.2);
          border-radius: 10px;
          padding: 20px;
          text-align: center;
          background: rgba(0,255,200,0.03);
        }

        .tag {
          display: inline-block;
          border: 1px solid rgba(0,255,200,0.3);
          border-radius: 4px;
          padding: 4px 12px;
          font-size: 11px;
          color: #00ffc8;
          letter-spacing: 2px;
          text-transform: uppercase;
          background: rgba(0,255,200,0.06);
        }

        .section-label {
          font-size: 10px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(0,255,200,0.6);
          margin-bottom: 10px;
        }
      `}</style>

      {/* Scanline effect */}
      <div className="scanline" />

      {/* Canvas background */}
      <canvas ref={canvasRef} style={{ position: "fixed", top: 0, left: 0, pointerEvents: "none", zIndex: 0, opacity: 0.6 }} />

      {/* Gradient orbs */}
      <div style={{ position: "fixed", top: "-20%", right: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,200,255,0.06) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-20%", left: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,200,0.05) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* ── HERO ─────────────────────────────────────────────────── */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "100px 24px 80px", textAlign: "center" }}>

          <div className="fade-up-1" style={{ marginBottom: 20 }}>
            <span className="tag">ASD · AI · Early Detection</span>
          </div>

          <div className="fade-up-2" style={{ position: "relative", marginBottom: 24 }}>
            <h1 className="orbitron" style={{ fontSize: "clamp(32px, 6vw, 68px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-1px" }}>
              <span style={{ color: "#e2e8f0" }}>EARLY ASD</span>
              <br />
              <span style={{ background: "linear-gradient(90deg, #00ffc8, #00c8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                SCREENING
              </span>
            </h1>
          </div>

          <p className="fade-up-3" style={{ fontSize: 15, color: "rgba(226,232,240,0.55)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.8, letterSpacing: "0.3px" }}>
            AI-powered framework analyzing behavioral, demographic, and clinical data to detect early signs of Autism Spectrum Disorder with high predictive accuracy.
          </p>

          <div className="fade-up-4" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="cta-primary" onClick={() => navigate("/screening")}>
              ◈ START SCREENING
            </button>
            <button className="cta-secondary" onClick={() => navigate("/dashboard")}>
              ◎ VIEW DASHBOARD
            </button>
          </div>

          {/* Stats bar */}
          <div className="fade-up-4" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 64, maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
            {[
              { val: "94%",  label: "XGBoost Accuracy" },
              { val: "609",  label: "Training Samples"  },
              { val: "17",   label: "Feature Inputs"    },
            ].map((s, i) => (
              <div key={i} className="stat-box">
                <div className="orbitron" style={{ fontSize: 28, fontWeight: 900, color: "#00ffc8", lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "rgba(226,232,240,0.4)", letterSpacing: "1.5px", textTransform: "uppercase", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURES ─────────────────────────────────────────────── */}
        <section style={{ maxWidth: 1000, margin: "0 auto", padding: "60px 24px" }}>
          <p className="section-label" style={{ textAlign: "center" }}>// CAPABILITIES</p>
          <h2 className="orbitron" style={{ textAlign: "center", fontSize: 22, fontWeight: 700, color: "#e2e8f0", marginBottom: 40, letterSpacing: "1px" }}>
            SYSTEM FEATURES
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div style={{ fontSize: 26, color: f.accent, marginBottom: 14, fontFamily: "monospace" }}>{f.icon}</div>
                <h3 className="orbitron" style={{ fontSize: 12, fontWeight: 700, color: "#e2e8f0", marginBottom: 10, letterSpacing: "1px" }}>{f.title}</h3>
                <p style={{ fontSize: 13, color: "rgba(226,232,240,0.5)", lineHeight: 1.75 }}>{f.desc}</p>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${f.accent}40, transparent)`, borderRadius: "0 0 12px 12px" }} />
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px 80px" }}>
          <p className="section-label" style={{ textAlign: "center" }}>// PROCESS</p>
          <h2 className="orbitron" style={{ textAlign: "center", fontSize: 22, fontWeight: 700, color: "#e2e8f0", marginBottom: 48, letterSpacing: "1px" }}>
            HOW IT WORKS
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24, position: "relative" }}>
            {steps.map((s, i) => (
              <div key={i} style={{ textAlign: "center", position: "relative" }}>
                {i < steps.length - 1 && (
                  <div style={{ position: "absolute", top: 21, left: "calc(50% + 26px)", width: "calc(100% - 26px)", height: 1, background: "linear-gradient(90deg, rgba(0,255,200,0.4), rgba(0,200,255,0.1))", zIndex: 0 }} />
                )}
                <div className="step-num">{s.n}</div>
                <h4 className="orbitron" style={{ fontSize: 11, fontWeight: 700, color: "#e2e8f0", marginBottom: 8, letterSpacing: "1px" }}>{s.title}</h4>
                <p style={{ fontSize: 12, color: "rgba(226,232,240,0.4)", lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── TECH STACK BANNER ────────────────────────────────────── */}
        <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "28px 24px", background: "rgba(0,255,200,0.02)" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "center", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, color: "rgba(0,255,200,0.5)", letterSpacing: "2px", textTransform: "uppercase", marginRight: 8 }}>STACK:</span>
            {["React + Vite", "FastAPI", "XGBoost", "Scikit-learn", "Pandas", "Tailwind CSS", "Recharts"].map((t, i) => (
              <span key={i} style={{ fontSize: 11, color: "rgba(226,232,240,0.45)", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 4, padding: "4px 12px", letterSpacing: "0.5px" }}>
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* ── FOOTER ───────────────────────────────────────────────── */}
        <footer style={{ textAlign: "center", padding: "32px 24px", color: "rgba(226,232,240,0.25)", fontSize: 11, letterSpacing: "1.5px" }}>
          <span className="orbitron">ASD SCREENER</span>
          {" · "}P S B Neeharika{" · "}GITAM School of CSE
          <span style={{ display: "inline-block", marginLeft: 12, color: "rgba(0,255,200,0.4)" }}>
            <span style={{ animation: "blink 1.2s step-end infinite" }}>█</span>
          </span>
        </footer>

      </div>
    </div>
  );
}