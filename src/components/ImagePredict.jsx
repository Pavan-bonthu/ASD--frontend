import { useState, useRef } from "react";
import api from "../api/axiosClient";

export default function ImagePredict({ onResult }) {
  const [preview,  setPreview]  = useState(null);
  const [result,   setResult]   = useState(null);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);
  const [file,     setFile]     = useState(null);   // ← store file in state
  const inputRef = useRef();

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);                                      // ← save to state
    setPreview(URL.createObjectURL(f));
    setResult(null);
    setError(null);
  };

  const analyze = async () => {
    if (!file) {
      setError("Please select an image first.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      console.log("📤 Sending:", file.name, file.type, file.size);
      const form = new FormData();
      form.append("file", file);                     // ← use state file

      const res = await api.post("/predict-image", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("📥 Response:", res.data);
      setResult(res.data);
      if (onResult) onResult(res.data);
    } catch (e) {
      console.error("❌ Error:", e.response?.data || e.message);
      setError(
        e.response?.data?.error ||
        e.response?.data?.detail ||
        "Analysis failed. Make sure the backend is running."
      );
    }
    setLoading(false);
  };

  const clearAll = () => {
    setPreview(null);
    setFile(null);
    setResult(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const riskColor = { High: "#ef4444", Medium: "#fb923c", Low: "#00ffc8" };

  return (
    <div style={{ fontFamily: "'DM Mono', monospace" }}>
      <style>{`
        @keyframes spin   { to { transform: rotate(360deg); } }
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        .drop-zone {
          border: 2px dashed rgba(0,255,200,0.25);
          border-radius: 12px; padding: 32px 20px;
          text-align: center; cursor: pointer;
          transition: all 0.2s; background: rgba(0,255,200,0.02);
        }
        .drop-zone:hover { border-color: rgba(0,255,200,0.5); background: rgba(0,255,200,0.04); }
        .img-btn {
          padding: 12px 22px; border-radius: 8px;
          font-family: 'Orbitron', monospace;
          font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
          cursor: pointer; border: none; transition: all 0.2s;
        }
        .btn-primary { background: linear-gradient(135deg,#00ffc8,#00c8ff); color: #060a0f; }
        .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,255,200,0.25); }
        .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
        .btn-secondary { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); color: rgba(226,232,240,0.5); }
        .btn-secondary:hover { border-color: rgba(0,255,200,0.3); color: #00ffc8; }
      `}</style>

      <div style={{ background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:24 }}>

        {/* Header */}
        <div style={{ fontFamily:"'Orbitron',monospace", fontSize:10, fontWeight:700, letterSpacing:"2px", color:"#00ffc8", textTransform:"uppercase", marginBottom:18, display:"flex", alignItems:"center", gap:10 }}>
          ◈ Image-Based ASD Screening
          <div style={{ flex:1, height:1, background:"linear-gradient(90deg,rgba(0,255,200,0.3),transparent)" }} />
          <span style={{ fontSize:9, color:"rgba(0,255,200,0.5)" }}>MobileNetV2 · 84.86% acc</span>
        </div>

        {/* Drop zone */}
        <div
          className="drop-zone"
          onClick={() => inputRef.current.click()}
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          onDragOver={(e) => e.preventDefault()}
        >
          {preview ? (
            <img src={preview} alt="preview"
              style={{ maxHeight:200, maxWidth:"100%", borderRadius:8, objectFit:"cover" }} />
          ) : (
            <>
              <div style={{ fontSize:32, marginBottom:10, opacity:0.3 }}>◉</div>
              <p style={{ fontSize:12, color:"rgba(226,232,240,0.4)", lineHeight:1.7, margin:0 }}>
                Drop a facial image here or <span style={{ color:"#00ffc8" }}>click to browse</span><br/>
                <span style={{ fontSize:10, color:"rgba(0,255,200,0.4)" }}>JPG · PNG · BMP · WEBP</span>
              </p>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            style={{ display:"none" }}
            onChange={(e) => handleFile(e.target.files[0])}   // ← use handleFile
          />
        </div>

        {/* File name indicator */}
        {file && (
          <div style={{ marginTop:8, fontSize:10, color:"rgba(0,255,200,0.5)", textAlign:"center", letterSpacing:"1px" }}>
            ✓ {file.name} ({(file.size / 1024).toFixed(1)} KB)
          </div>
        )}

        {/* Buttons */}
        <div style={{ display:"flex", gap:10, marginTop:14 }}>
          <button
            className="img-btn btn-primary"
            onClick={analyze}
            disabled={loading || !file}     // ← use file state not preview
            style={{ flex:1 }}
          >
            {loading ? (
              <>
                <span style={{ display:"inline-block", width:13, height:13, border:"2px solid rgba(6,10,15,0.3)", borderTop:"2px solid #060a0f", borderRadius:"50%", animation:"spin 0.7s linear infinite", verticalAlign:"middle", marginRight:6 }} />
                ANALYZING...
              </>
            ) : "◈ ANALYZE IMAGE"}
          </button>
          {file && (
            <button className="img-btn btn-secondary" onClick={clearAll}>
              ✕ CLEAR
            </button>
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{ marginTop:12, background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#fca5a5" }}>
            ⚠ {error}
          </div>
        )}

        {/* Result */}
        {result?.success && (
          <div style={{ marginTop:16, animation:"fadeUp 0.4s ease forwards" }}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
              {[
                { label:"PREDICTION",      val: result.prediction,             color: result.prediction === "ASD" ? "#ef4444" : "#00ffc8" },
                { label:"ASD PROBABILITY", val: `${result.asd_probability}%`,  color:"#ef4444" },
                { label:"RISK LEVEL",      val: result.risk_level,              color: riskColor[result.risk_level] },
              ].map((m, i) => (
                <div key={i} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, padding:"12px 10px", textAlign:"center" }}>
                  <div style={{ fontSize:8, letterSpacing:"1.5px", color:"rgba(226,232,240,0.35)", fontFamily:"'Orbitron',monospace", marginBottom:6 }}>{m.label}</div>
                  <div style={{ fontSize:16, fontWeight:700, color:m.color, fontFamily:"'Orbitron',monospace" }}>{m.val}</div>
                </div>
              ))}
            </div>

            {/* Probability bar */}
            <div style={{ marginTop:12, background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, padding:"12px 14px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:"rgba(226,232,240,0.4)", marginBottom:6, fontFamily:"'Orbitron',monospace" }}>
                <span>ASD {result.asd_probability}%</span>
                <span>Non-ASD {result.nonasd_probability}%</span>
              </div>
              <div style={{ height:8, background:"rgba(255,255,255,0.06)", borderRadius:4, overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${result.asd_probability}%`, background:"linear-gradient(90deg,#ef4444,#fb923c)", borderRadius:4, transition:"width 0.8s ease" }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}