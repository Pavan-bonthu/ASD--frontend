import { useRef, useState, useCallback } from "react";
import api from "../api/axiosClient";

export default function FaceScanner({ onAnalysisComplete }) {
  const videoRef             = useRef(null);
  const canvasRef            = useRef(null);
  const streamRef            = useRef(null);
  const [cameraOn,  setCameraOn]  = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [result,    setResult]    = useState(null);
  const [error,     setError]     = useState(null);

  const startCamera = async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: "user" },
      });
      streamRef.current     = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setCameraOn(true);
    } catch (e) {
      setError("Camera access denied. Please allow camera permissions.");
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach(t => t.stop());
    setCameraOn(false);
    setResult(null);
  };

  const captureAndAnalyze = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setAnalyzing(true);
    setError(null);

    // Capture frame from video
    const canvas  = canvasRef.current;
    const ctx     = canvas.getContext("2d");
    canvas.width  = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    ctx.drawImage(videoRef.current, 0, 0);

    // Convert to blob and send to backend
    canvas.toBlob(async (blob) => {
      try {
        const formData = new FormData();
        formData.append("file", blob, "face.jpg");

        const res = await api.post("/analyze-face", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        setResult(res.data);
        if (onAnalysisComplete) onAnalysisComplete(res.data);
      } catch (e) {
        setError("Analysis failed. Make sure the backend is running.");
      }
      setAnalyzing(false);
    }, "image/jpeg", 0.95);
  }, [onAnalysisComplete]);

  const emotionColor = (emotion) => ({
    happy:   "#00ffc8",
    neutral: "#00c8ff",
    sad:     "#fb923c",
    fear:    "#ef4444",
    angry:   "#f87171",
    surprise:"#a78bfa",
  })[emotion] ?? "#94a3b8";

  return (
    <div style={{ fontFamily: "'DM Mono', monospace" }}>
      <style>{`
        @keyframes spin    { to { transform: rotate(360deg); } }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scanCam {
          0%  { top: 0; opacity: 0.6; }
          50% { opacity: 1; }
          100%{ top: calc(100% - 3px); opacity: 0.6; }
        }
        .cam-btn {
          padding: 10px 22px;
          border-radius: 8px;
          font-family: 'Orbitron', monospace;
          font-size: 11px; font-weight: 700; letter-spacing: 1.5px;
          cursor: pointer; border: none; transition: all 0.2s;
        }
        .cam-btn-start {
          background: linear-gradient(135deg, #00ffc8, #00c8ff);
          color: #060a0f;
        }
        .cam-btn-start:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,255,200,0.25); }
        .cam-btn-stop  { background: rgba(239,68,68,0.12); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; }
        .cam-btn-stop:hover  { background: rgba(239,68,68,0.2); }
        .cam-btn-capture {
          background: rgba(0,255,200,0.1);
          border: 1px solid rgba(0,255,200,0.3);
          color: #00ffc8;
        }
        .cam-btn-capture:hover { background: rgba(0,255,200,0.18); }
        .cam-btn-capture:disabled { opacity: 0.4; cursor: not-allowed; }
        .emotion-bar-bg {
          height: 6px; border-radius: 3px;
          background: rgba(255,255,255,0.06); overflow: hidden; flex: 1;
        }
        .emotion-bar-fill {
          height: 100%; border-radius: 3px;
          transition: width 0.8s ease;
        }
      `}</style>

      <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>

        {/* Header */}
        <div style={{ fontFamily: "'Orbitron',monospace", fontSize: 10, fontWeight: 700, letterSpacing: "2px", color: "#00ffc8", textTransform: "uppercase", marginBottom: 18, display: "flex", alignItems: "center", gap: 10 }}>
          ◈ Facial Analysis Module
          <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg,rgba(0,255,200,0.3),transparent)" }} />
          {cameraOn && <span style={{ fontSize: 9, color: "rgba(0,255,200,0.6)", animation: "fadeUp 0.3s ease" }}>● LIVE</span>}
        </div>

        {/* Camera viewport */}
        <div style={{ position: "relative", background: "#0a0f14", borderRadius: 10, overflow: "hidden", aspectRatio: "4/3", marginBottom: 16, border: "1px solid rgba(255,255,255,0.07)" }}>

          <video ref={videoRef} style={{ width: "100%", height: "100%", objectFit: "cover", display: cameraOn ? "block" : "none", transform: "scaleX(-1)" }} muted playsInline />
          <canvas ref={canvasRef} style={{ display: "none" }} />

          {/* Placeholder when camera off */}
          {!cameraOn && (
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 40, opacity: 0.2 }}>◉</div>
              <p style={{ fontSize: 11, color: "rgba(226,232,240,0.3)", letterSpacing: "1px" }}>CAMERA INACTIVE</p>
            </div>
          )}

          {/* Corner brackets overlay */}
          {cameraOn && (
            <>
              {[{top:8,left:8,borderTop:"2px solid #00ffc8",borderLeft:"2px solid #00ffc8"},
                {top:8,right:8,borderTop:"2px solid #00ffc8",borderRight:"2px solid #00ffc8"},
                {bottom:8,left:8,borderBottom:"2px solid #00ffc8",borderLeft:"2px solid #00ffc8"},
                {bottom:8,right:8,borderBottom:"2px solid #00ffc8",borderRight:"2px solid #00ffc8"},
              ].map((style, i) => (
                <div key={i} style={{ position:"absolute", width:20, height:20, ...style }} />
              ))}
              {/* Scan line */}
              <div style={{ position:"absolute", left:0, right:0, height:3, background:"linear-gradient(90deg,transparent,rgba(0,255,200,0.4),transparent)", animation:"scanCam 2.5s ease-in-out infinite" }} />
            </>
          )}

          {/* Analyzing overlay */}
          {analyzing && (
            <div style={{ position:"absolute", inset:0, background:"rgba(6,10,15,0.75)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12 }}>
              <div style={{ width:32, height:32, border:"2px solid rgba(0,255,200,0.2)", borderTop:"2px solid #00ffc8", borderRadius:"50%", animation:"spin 0.8s linear infinite" }} />
              <span style={{ fontSize:11, color:"#00ffc8", fontFamily:"'Orbitron',monospace", letterSpacing:"2px" }}>ANALYZING...</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div style={{ display:"flex", gap:10, marginBottom: result ? 20 : 0 }}>
          {!cameraOn ? (
            <button className="cam-btn cam-btn-start" onClick={startCamera} style={{ flex:1 }}>
              ◉ START CAMERA
            </button>
          ) : (
            <>
              <button className="cam-btn cam-btn-capture" onClick={captureAndAnalyze} disabled={analyzing} style={{ flex:1 }}>
                {analyzing ? "ANALYZING..." : "◈ CAPTURE & ANALYZE"}
              </button>
              <button className="cam-btn cam-btn-stop" onClick={stopCamera}>
                ✕ STOP
              </button>
            </>
          )}
        </div>

        {/* Error */}
        {error && (
          <div style={{ background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:8, padding:"10px 14px", fontSize:12, color:"#fca5a5", marginTop:12 }}>
            ⚠ {error}
          </div>
        )}

        {/* Analysis Results */}
        {result?.success && (
          <div style={{ animation:"fadeUp 0.5s ease forwards", marginTop: 4 }}>

            {/* Summary row */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
              {[
                { label:"DOMINANT EMOTION", val: result.dominant_emotion.toUpperCase(), color:"#00ffc8" },
                { label:"ENGAGEMENT",       val: `${result.engagement_score}/10`,       color:"#00c8ff" },
                { label:"CONCERN LEVEL",    val: `${result.concern_score}/10`,           color: result.concern_score > 5 ? "#ef4444" : "#00ffc8" },
              ].map((m, i) => (
                <div key={i} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:8, padding:"12px 10px", textAlign:"center" }}>
                  <div style={{ fontSize:8, letterSpacing:"1.5px", textTransform:"uppercase", color:"rgba(226,232,240,0.35)", fontFamily:"'Orbitron',monospace", marginBottom:6 }}>{m.label}</div>
                  <div style={{ fontSize:15, fontWeight:700, color:m.color, fontFamily:"'Orbitron',monospace" }}>{m.val}</div>
                </div>
              ))}
            </div>

            {/* Emotion bars */}
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {Object.entries(result.emotions).map(([emotion, val]) => (
                <div key={emotion} style={{ display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:10, color:"rgba(226,232,240,0.5)", width:58, textTransform:"capitalize", letterSpacing:"0.5px" }}>{emotion}</span>
                  <div className="emotion-bar-bg">
                    <div className="emotion-bar-fill" style={{ width:`${val}%`, background:emotionColor(emotion) }} />
                  </div>
                  <span style={{ fontSize:10, color:"rgba(226,232,240,0.4)", width:36, textAlign:"right" }}>{val.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}