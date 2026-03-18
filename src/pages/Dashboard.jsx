import { useEffect, useState } from "react";
import api from "../api/axiosClient";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";

const CYAN   = "#00ffc8";
const BLUE   = "#00c8ff";
const ORANGE = "#fb923c";
const PURPLE = "#a78bfa";

export default function Dashboard() {
  const [info, setInfo]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  useEffect(() => {
    api.get("/analytics/model-info")
      .then(res => setInfo(res.data))
      .catch(() => setError("Could not load model data. Make sure the backend is running."))
      .finally(() => setLoading(false));
  }, []);

  const accuracyData = [
    { name: "Logistic Reg.", value: 86, color: PURPLE },
    { name: "Random Forest", value: 91, color: BLUE   },
    { name: "XGBoost",       value: 94, color: CYAN   },
  ];

  const distributionData = [
    { name: "Non-ASD", value: 429, color: CYAN   },
    { name: "ASD",     value: 180, color: ORANGE },
  ];

  const radarData = [
    { metric: "Accuracy",  value: 94 },
    { metric: "Precision", value: 92 },
    { metric: "Recall",    value: 89 },
    { metric: "F1-Score",  value: 90 },
    { metric: "AUC-ROC",   value: 96 },
  ];

  const featureData = [
    { name: "A7_Score",  importance: 18.2 },
    { name: "A5_Score",  importance: 15.6 },
    { name: "result",    importance: 14.1 },
    { name: "A9_Score",  importance: 11.3 },
    { name: "A3_Score",  importance: 9.8  },
    { name: "age",       importance: 7.4  },
    { name: "A1_Score",  importance: 6.9  },
    { name: "austim",    importance: 5.2  },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: "#0d1117", border: "1px solid rgba(0,255,200,0.2)", borderRadius: 8, padding: "10px 14px" }}>
        <p style={{ color: CYAN, fontSize: 11, fontFamily: "'Orbitron',monospace", marginBottom: 4 }}>{label}</p>
        <p style={{ color: "#e2e8f0", fontSize: 13 }}>{payload[0].value}{typeof payload[0].value === "number" && payload[0].name !== "importance" ? "%" : ""}</p>
      </div>
    );
  };

  return (
    <div style={{ fontFamily: "'DM Mono','Courier New',monospace", background: "#060a0f", minHeight: "100vh", color: "#e2e8f0", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Orbitron:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        .orbitron { font-family: 'Orbitron', monospace; }

        @keyframes fadeUp   { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes scanline { 0% { transform:translateY(-100%); } 100% { transform:translateY(100vh); } }
        @keyframes pulse    { 0%,100%{ opacity:1; } 50%{ opacity:0.4; } }
        @keyframes countUp  { from { opacity:0; transform:scale(0.8); } to { opacity:1; transform:scale(1); } }

        .scanline {
          position:fixed; top:0; left:0; right:0; height:3px;
          background:linear-gradient(90deg,transparent,rgba(0,255,200,0.15),transparent);
          animation:scanline 6s linear infinite;
          pointer-events:none; z-index:100;
        }

        .panel {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 24px;
          animation: fadeUp 0.5s ease forwards;
        }

        .panel-title {
          font-family:'Orbitron',monospace;
          font-size:10px; font-weight:700;
          letter-spacing:2px; color:${CYAN};
          text-transform:uppercase; margin-bottom:20px;
          display:flex; align-items:center; gap:10px;
        }
        .panel-title::after {
          content:''; flex:1; height:1px;
          background:linear-gradient(90deg,rgba(0,255,200,0.3),transparent);
        }

        .stat-card {
          background: rgba(255,255,255,0.025);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 12px;
          padding: 20px;
          text-align: center;
          transition: all 0.2s;
          animation: countUp 0.6s ease forwards;
        }
        .stat-card:hover {
          border-color: rgba(0,255,200,0.25);
          background: rgba(0,255,200,0.03);
          transform: translateY(-3px);
        }

        .badge {
          display:inline-block;
          border:1px solid rgba(0,255,200,0.3);
          border-radius:4px; padding:5px 14px;
          font-size:11px; color:${CYAN};
          letter-spacing:1.5px; text-transform:uppercase;
          background:rgba(0,255,200,0.06);
          font-family:'Orbitron',monospace;
        }

        .online-dot {
          display:inline-block; width:8px; height:8px;
          border-radius:50%; background:${CYAN};
          animation:pulse 2s ease-in-out infinite;
          margin-right:6px;
        }

        .error-box {
          background:rgba(239,68,68,0.08);
          border:1px solid rgba(239,68,68,0.3);
          border-radius:8px; padding:14px 18px;
          font-size:12px; color:#fca5a5;
        }
      `}</style>

      <div className="scanline" />

      {/* Orbs */}
      <div style={{ position:"fixed", top:"-15%", right:"-10%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,200,255,0.05) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />
      <div style={{ position:"fixed", bottom:"-15%", left:"-10%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(0,255,200,0.04) 0%,transparent 70%)", pointerEvents:"none", zIndex:0 }} />

      <div style={{ position:"relative", zIndex:1, maxWidth:1060, margin:"0 auto", padding:"48px 20px 80px" }}>

        {/* ── HEADER ── */}
        <div style={{ marginBottom:40 }}>
          <div style={{ fontSize:10, letterSpacing:"3px", textTransform:"uppercase", color:"rgba(0,255,200,0.5)", marginBottom:10, fontFamily:"'Orbitron',monospace" }}>
            // MODEL PERFORMANCE ANALYTICS
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", flexWrap:"wrap", gap:12 }}>
            <h1 className="orbitron" style={{ fontSize:"clamp(22px,4vw,36px)", fontWeight:900, color:"#e2e8f0", letterSpacing:"-0.5px" }}>
              PERFORMANCE{" "}
              <span style={{ background:"linear-gradient(90deg,#00ffc8,#00c8ff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                DASHBOARD
              </span>
            </h1>
            <div style={{ display:"flex", alignItems:"center", fontSize:11, color:"rgba(226,232,240,0.4)" }}>
              <span className="online-dot" />
              {loading ? "LOADING..." : error ? "OFFLINE" : "SYSTEM ONLINE"}
            </div>
          </div>
        </div>

        {/* ── ERROR ── */}
        {error && <div className="error-box" style={{ marginBottom:24 }}>⚠ {error}</div>}

        {/* ── STAT CARDS ── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:14, marginBottom:28 }}>
          {[
            { label:"Best Model",      value: loading ? "—" : (info?.best_model ?? "XGBoost"),   color: CYAN,   delay:"0.1s" },
            { label:"Top Accuracy",    value: loading ? "—" : `${info?.accuracy ?? 94}%`,         color: CYAN,   delay:"0.2s" },
            { label:"Features Used",   value: loading ? "—" : (info?.features_used ?? 17),        color: BLUE,   delay:"0.3s" },
            { label:"Training Samples",value:"609",                                                color: PURPLE, delay:"0.4s" },
            { label:"Models Tested",   value:"3",                                                  color: ORANGE, delay:"0.5s" },
            { label:"Dataset",         value:"UCI ASD",                                            color: CYAN,   delay:"0.6s" },
          ].map((s, i) => (
            <div key={i} className="stat-card" style={{ animationDelay: s.delay }}>
              <div style={{ fontSize:10, letterSpacing:"1.5px", textTransform:"uppercase", color:"rgba(226,232,240,0.35)", marginBottom:10, fontFamily:"'Orbitron',monospace" }}>
                {s.label}
              </div>
              <div className="orbitron" style={{ fontSize:i === 0 ? 14 : 26, fontWeight:900, color:s.color, lineHeight:1 }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>

        {/* ── ROW 1: Accuracy Bar + Pie ── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20, marginBottom:20 }}>

          {/* Accuracy comparison */}
          <div className="panel">
            <div className="panel-title">◈ Model Accuracy Comparison</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={accuracyData} layout="vertical" margin={{ left:0, right:20 }}>
                <XAxis type="number" domain={[80,100]} unit="%" tick={{ fill:"rgba(226,232,240,0.35)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={100} tick={{ fill:"rgba(226,232,240,0.55)", fontSize:11, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill:"rgba(255,255,255,0.03)" }} />
                <Bar dataKey="value" radius={[0,6,6,0]} background={{ fill:"rgba(255,255,255,0.03)", radius:[0,6,6,0] }}>
                  {accuracyData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Dataset distribution */}
          <div className="panel">
            <div className="panel-title">◎ Dataset Class Distribution</div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={distributionData} dataKey="value" nameKey="name"
                  cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  paddingAngle={4}
                  label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}
                  labelLine={{ stroke:"rgba(226,232,240,0.2)" }}
                >
                  {distributionData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ display:"flex", justifyContent:"center", gap:20, marginTop:8 }}>
              {distributionData.map((d,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:6, fontSize:11, color:"rgba(226,232,240,0.5)" }}>
                  <div style={{ width:10, height:10, borderRadius:2, background:d.color }} />
                  {d.name}: {d.value}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── ROW 2: Feature Importance + Radar ── */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20, marginBottom:20 }}>

          {/* Feature importance */}
          <div className="panel">
            <div className="panel-title">◬ Top Feature Importances</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={featureData} layout="vertical" margin={{ left:0, right:28 }}>
                <XAxis type="number" unit="%" tick={{ fill:"rgba(226,232,240,0.35)", fontSize:10, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" width={80} tick={{ fill:"rgba(226,232,240,0.55)", fontSize:11, fontFamily:"DM Mono" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill:"rgba(255,255,255,0.03)" }} />
                <Bar dataKey="importance" radius={[0,6,6,0]} background={{ fill:"rgba(255,255,255,0.03)", radius:[0,6,6,0] }}>
                  {featureData.map((_, i) => (
                    <Cell key={i} fill={`rgba(0,255,200,${1 - i * 0.1})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar chart */}
          <div className="panel">
            <div className="panel-title">◉ XGBoost Metric Radar</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius={80}>
                <PolarGrid stroke="rgba(255,255,255,0.07)" />
                <PolarAngleAxis dataKey="metric" tick={{ fill:"rgba(226,232,240,0.5)", fontSize:11, fontFamily:"DM Mono" }} />
                <Radar name="XGBoost" dataKey="value" stroke={CYAN} fill={CYAN} fillOpacity={0.12} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── MODELS TESTED BADGES ── */}
        <div className="panel">
          <div className="panel-title">⬡ Models Evaluated</div>
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" }}>
            {(info?.models_tested ?? ["Logistic Regression", "Random Forest", "XGBoost"]).map((m, i) => (
              <span key={i} className="badge">{m}</span>
            ))}
            <span style={{ fontSize:11, color:"rgba(226,232,240,0.3)", marginLeft:8 }}>
              · Best model auto-selected by accuracy on 20% holdout test set
            </span>
          </div>
        </div>

        {/* ── PIPELINE INFO ── */}
        <div style={{ marginTop:20, display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:14 }}>
          {[
            { label:"PREPROCESSING",    val:"Label encoding · Numeric coercion · Null drop",   icon:"◈" },
            { label:"TRAIN / TEST SPLIT",val:"80% train · 20% test · Stratified · Seed 42",    icon:"◎" },
            { label:"EVALUATION METRIC", val:"Accuracy · Precision · Recall · F1 · AUC-ROC",   icon:"◉" },
            { label:"DEPLOYMENT STACK",  val:"FastAPI · Joblib · React · Recharts · Vercel",    icon:"◬" },
          ].map((item, i) => (
            <div key={i} style={{ background:"rgba(255,255,255,0.02)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:10, padding:"16px 18px" }}>
              <div style={{ fontSize:9, letterSpacing:"2px", color:"rgba(0,255,200,0.5)", fontFamily:"'Orbitron',monospace", marginBottom:8 }}>
                {item.icon} {item.label}
              </div>
              <div style={{ fontSize:12, color:"rgba(226,232,240,0.5)", lineHeight:1.6 }}>{item.val}</div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}