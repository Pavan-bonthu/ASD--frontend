import { useState, useRef, useEffect } from "react";
import api from "../api/axiosClient";
import ResultCard from "../components/ResultCard";
import FaceScanner from "../components/FaceScanner";
import ImagePredict from "../components/ImagePredict";


const questions = [
  { id: "A1", text: "Does your child look at you when you call their name?" },
  { id: "A2", text: "How easy is it to make eye contact with your child?" },
  { id: "A3", text: "Does your child point to indicate interest in something?" },
  { id: "A4", text: "Does your child pretend play (e.g. care for dolls)?" },
  { id: "A5", text: "Does your child follow where you're looking?" },
  { id: "A6", text: "If you seem upset, does your child try to comfort you?" },
  { id: "A7", text: "Would you describe your child's first words as typical?" },
  { id: "A8", text: "Does your child use simple gestures?" },
  { id: "A9", text: "Does your child stare at nothing with no obvious purpose?" },
  { id: "A10", text: "Does your child concentrate on one thing excessively?" },
];
const doctorQuestions = [
  { id: "D1", text: "Does the child maintain eye contact during interaction?" },
  { id: "D2", text: "Does the child express facial emotions appropriately?" },
  { id: "D3", text: "Does the child initiate conversation?" },
  { id: "D4", text: "Does the child respond when name is called?" },
  { id: "D5", text: "Does the child show interest in playing with other children?" },
  { id: "D6", text: "Does the child repeat same words or phrases (echolalia)?" },
  { id: "D7", text: "Is there delay in speech development?" },
  { id: "D8", text: "Can the child understand simple instructions?" },
  { id: "D9", text: "Does the child get upset with small environmental changes?" },
  { id: "D10", text: "Does the child over-react to sudden sounds or touch?" },
];

export default function Screening() {
  const [scores, setScores] = useState(Array(10).fill(null));
  const [doctorScores, setDoctorScores] = useState(Array(10).fill(null));
  const [demo, setDemo] = useState({ age: 8, gender: 1, jundice: 0, austim: 0, ethnicity: 0 });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const resultRef = useRef(null);
  const [imageResult, setImageResult] = useState(null); // New state for image-based screening result

  const answered = scores.filter((s) => s !== null).length;
  const doctorAnswered = doctorScores.filter((s) => s !== null).length;
  const progress = Math.round((answered / 10) * 100);

  const handleSubmit = async () => {
    if (answered < 10 || doctorAnswered<10 ) { setError("Please answer all 10 questions before submitting."); return; }
    setError(null);
    setLoading(true);
    try {
      const payload = {
        ...Object.fromEntries(scores.map((s, i) => [`A${i + 1}`, s])),
        ...Object.fromEntries(doctorScores.map((s, i) => [`D${i + 1}`, s])),
        ...demo,
        result: scores.reduce((a, b) => a + b, 0),
        
      };
      const res = await api.post("/predict", payload);
      
      setResult(res.data);
    } catch (e) {
      setError("Failed to connect to the screening API. Make sure the backend is running.");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  return (
    <div style={{
      fontFamily: "'DM Mono', 'Courier New', monospace",
      background: "#060a0f",
      minHeight: "100vh",
      color: "#e2e8f0",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Orbitron:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        .orbitron { font-family: 'Orbitron', monospace; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanline {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100vh); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes progressFill {
          from { width: 0%; }
        }

        .scanline {
          position: fixed; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, transparent, rgba(0,255,200,0.15), transparent);
          animation: scanline 6s linear infinite;
          pointer-events: none; z-index: 100;
        }

        .panel {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 28px;
          margin-bottom: 20px;
          animation: fadeUp 0.5s ease forwards;
        }

        .panel-title {
          font-family: 'Orbitron', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
          color: #00ffc8;
          text-transform: uppercase;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .panel-title::after {
          content: '';
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, rgba(0,255,200,0.3), transparent);
        }

        .q-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          gap: 16px;
          transition: background 0.2s;
        }
        .q-row:last-child { border-bottom: none; }
        .q-row:hover { background: rgba(0,255,200,0.02); border-radius: 8px; padding-left: 8px; padding-right: 8px; }

        .q-index {
          font-family: 'Orbitron', monospace;
          font-size: 10px;
          color: rgba(0,255,200,0.5);
          min-width: 28px;
          font-weight: 700;
        }

        .q-text {
          flex: 1;
          font-size: 13px;
          color: rgba(226,232,240,0.75);
          line-height: 1.5;
        }

        .q-btns { display: flex; gap: 8px; }

        .q-btn {
          padding: 6px 18px;
          border-radius: 6px;
          font-family: 'Orbitron', monospace;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          cursor: pointer;
          transition: all 0.15s;
          border: 1px solid rgba(255,255,255,0.1);
          background: transparent;
          color: rgba(226,232,240,0.4);
        }
        .q-btn:hover { border-color: rgba(0,255,200,0.4); color: #00ffc8; }
        .q-btn.yes-active {
          background: rgba(0,255,200,0.15);
          border-color: #00ffc8;
          color: #00ffc8;
          box-shadow: 0 0 12px rgba(0,255,200,0.2);
        }
        .q-btn.no-active {
          background: rgba(251,146,60,0.12);
          border-color: #fb923c;
          color: #fb923c;
          box-shadow: 0 0 12px rgba(251,146,60,0.15);
        }

        .field-label {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(0,255,200,0.6);
          margin-bottom: 8px;
          font-family: 'Orbitron', monospace;
        }

        .field-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 8px;
          padding: 10px 14px;
          color: #e2e8f0;
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          outline: none;
          transition: border-color 0.2s;
        }
        .field-input:focus { border-color: rgba(0,255,200,0.5); box-shadow: 0 0 0 3px rgba(0,255,200,0.06); }
        .field-input option { background: #0d1117; }

        .submit-btn {
          width: 100%;
          padding: 16px;
          border-radius: 10px;
          font-family: 'Orbitron', monospace;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 2px;
          cursor: pointer;
          border: none;
          transition: all 0.2s;
          background: linear-gradient(135deg, #00ffc8, #00c8ff);
          color: #060a0f;
        }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(0,255,200,0.25); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .progress-bar-bg {
          height: 4px;
          background: rgba(255,255,255,0.06);
          border-radius: 4px;
          overflow: hidden;
          margin-top: 4px;
        }
        .progress-bar-fill {
          height: 100%;
          border-radius: 4px;
          background: linear-gradient(90deg, #00ffc8, #00c8ff);
          transition: width 0.4s ease;
        }

        .error-box {
          background: rgba(239,68,68,0.08);
          border: 1px solid rgba(239,68,68,0.3);
          border-radius: 8px;
          padding: 12px 16px;
          font-size: 12px;
          color: #fca5a5;
          margin-bottom: 16px;
          letter-spacing: 0.3px;
        }

        .spinner {
          display: inline-block;
          width: 16px; height: 16px;
          border: 2px solid rgba(6,10,15,0.3);
          border-top-color: #060a0f;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 8px;
        }
      `}</style>

      <div className="scanline" />

      {/* Bg orbs */}
      <div style={{ position: "fixed", top: "-15%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,200,255,0.05) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "-15%", left: "-10%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,200,0.04) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 780, margin: "0 auto", padding: "48px 20px 80px" }}>

        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{ fontSize: 10, letterSpacing: "3px", textTransform: "uppercase", color: "rgba(0,255,200,0.5)", marginBottom: 10, fontFamily: "'Orbitron', monospace" }}>
            // ASD SCREENING PROTOCOL
          </div>
          <h1 className="orbitron" style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 900, color: "#e2e8f0", letterSpacing: "-0.5px", marginBottom: 8 }}>
            SCREENING <span style={{ background: "linear-gradient(90deg,#00ffc8,#00c8ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>FORM</span>
          </h1>
          <p style={{ fontSize: 13, color: "rgba(226,232,240,0.45)", lineHeight: 1.7 }}>
            Answer all 10 behavioral questions and provide demographic details for an accurate AI-generated screening result.
          </p>
        </div>

        {/* Progress */}
        <div style={{ marginBottom: 28, background: "rgba(0,255,200,0.03)", border: "1px solid rgba(0,255,200,0.1)", borderRadius: 10, padding: "14px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 10, letterSpacing: "2px", color: "rgba(0,255,200,0.6)", fontFamily: "'Orbitron', monospace" }}>PROGRESS</span>
            <span className="orbitron" style={{ fontSize: 12, color: "#00ffc8", fontWeight: 700 }}>{answered}/10 answered</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        {/* Face Analysis Panel */}
<FaceScanner onAnalysisComplete={(data) => {
  console.log("Face analysis result:", data);
  // Optionally use engagement_score to pre-fill or weight results
}} />

        {/* Questions Panel */}
        <div className="panel">
          <div className="panel-title">◈ Behavioral Questionnaire</div>
          {questions.map((q, i) => (
            <div key={i} className="q-row">
              <span className="q-index">A{i + 1}</span>
              <span className="q-text">{q.text}</span>
              <div className="q-btns">
                <button
                  className={`q-btn ${scores[i] === 1 ? "yes-active" : ""}`}
                  onClick={() => { const s = [...scores]; s[i] = 1; setScores(s); }}
                >YES</button>
                <button
                  className={`q-btn ${scores[i] === 0 ? "no-active" : ""}`}
                  onClick={() => { const s = [...scores]; s[i] = 0; setScores(s); }}
                >NO</button>
              </div>
            </div>
          ))}
        </div>
        {/* Doctor Assessment Panel */}
<div className="panel">
  <div className="panel-title">✚ Clinical Assessment (Doctor)</div>

  {doctorQuestions.map((q, i) => (
    <div key={i} className="q-row">
      <span className="q-index">D{i + 1}</span>
      <span className="q-text">{q.text}</span>

      <div className="q-btns">
        <button
          className={`q-btn ${doctorScores[i] === 1 ? "yes-active" : ""}`}
          onClick={() => {
            const s = [...doctorScores];
            s[i] = 1;
            setDoctorScores(s);
          }}
        >
          YES
        </button>

        <button
          className={`q-btn ${doctorScores[i] === 0 ? "no-active" : ""}`}
          onClick={() => {
            const s = [...doctorScores];
            s[i] = 0;
            setDoctorScores(s);
          }}
        >
          NO
        </button>
      </div>
    </div>
  ))}

  {/* Doctor Score */}
  <div style={{
    marginTop: 24,
    padding: "12px 16px",
    background: "rgba(0,200,255,0.04)",
    border: "1px solid rgba(0,200,255,0.12)",
    borderRadius: 8,
    display: "flex",
    justifyContent: "space-between"
  }}>
    <span style={{ fontSize: 11 }}>DOCTOR SCORE</span>
    <span className="orbitron" style={{ fontSize: 22, color: "#00c8ff" }}>
      {doctorScores.filter(s => s !== null).reduce((a, b) => a + b, 0)} / 10
    </span>
  </div>
</div>

        {/* Demographics Panel */}
        <div className="panel">
          <div className="panel-title">◎ Demographic Information</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
            {/* Age */}
            <div>
              <div className="field-label">Age (years)</div>
              <input type="number" min={1} max={100} value={demo.age}
                onChange={e => setDemo({ ...demo, age: +e.target.value })}
                className="field-input" />
            </div>
            {/* Gender */}
            <div>
              <div className="field-label">Gender</div>
              <select value={demo.gender} onChange={e => setDemo({ ...demo, gender: +e.target.value })} className="field-input">
                <option value={1}>Male</option>
                <option value={0}>Female</option>
              </select>
            </div>
            {/* Jaundice */}
            <div>
              <div className="field-label">Born with Jaundice?</div>
              <select value={demo.jundice} onChange={e => setDemo({ ...demo, jundice: +e.target.value })} className="field-input">
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
            {/* Family history */}
            <div>
              <div className="field-label">Family History of ASD?</div>
              <select value={demo.austim} onChange={e => setDemo({ ...demo, austim: +e.target.value })} className="field-input">
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
            {/* Ethnicity */}
            <div style={{ gridColumn: "1 / -1" }}>
              <div className="field-label">Ethnicity</div>
              <select value={demo.ethnicity} onChange={e => setDemo({ ...demo, ethnicity: +e.target.value })} className="field-input">
                <option value={0}>White-European</option>
                <option value={1}>Asian</option>
                <option value={2}>Middle Eastern</option>
                <option value={3}>Black</option>
                <option value={4}>Latino</option>
                <option value={5}>Others</option>
              </select>
            </div>
          </div>

          {/* Score preview */}
          <div style={{ marginTop: 24, padding: "12px 16px", background: "rgba(0,255,200,0.04)", border: "1px solid rgba(0,255,200,0.12)", borderRadius: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, color: "rgba(226,232,240,0.5)", letterSpacing: "1px" }}>QUESTIONNAIRE SCORE</span>
            <span className="orbitron" style={{ fontSize: 22, fontWeight: 900, color: "#00ffc8" }}>
              {scores.filter(s => s !== null).reduce((a, b) => a + b, 0)} <span style={{ fontSize: 13, color: "rgba(0,255,200,0.5)" }}>/ 10</span>
            </span>
          </div>
        </div>

        {/* Error */}
        {error && <div className="error-box">⚠ {error}</div>}
        {/* Image-based screening */}
        <ImagePredict onResult={(imageResult) => {
          console.log("Image result:", imageResult);
         // stored for optional fusion
          setImageResult(imageResult);
         }} />

        {/* Submit */}
        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? <><span className="spinner" />ANALYZING DATA...</> : "◈ RUN ASD SCREENING"}
        </button>

        {/* Result */}
        {result && (
          <div ref={resultRef} style={{ marginTop: 32 }}>
            <ResultCard result={result} />
          </div>
        )}
      </div>
    </div>
  );
}