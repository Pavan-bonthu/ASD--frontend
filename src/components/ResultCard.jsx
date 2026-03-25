import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import RiskAdvice from "./RiskAdvice";
export default function ResultCard({ result }) {
  const isASD      = result.prediction === "ASD";
  const riskColors = { High: "#ef4444", Medium: "#fb923c", Low: "#00ffc8" };
  const riskColor  = riskColors[result.risk_level] ?? "#00ffc8";

  const chartData = Object.entries(result.top_features ?? {}).map(([k, v]) => ({
    name: k.replace("_Score", ""),
    value: +(v * 100).toFixed(1),
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background:"#0d1117", border:"1px solid rgba(0,255,200,0.2)", borderRadius:8, padding:"8px 12px" }}>
        <p style={{ color:"#00ffc8", fontSize:11, fontFamily:"'Orbitron',monospace" }}>{label}</p>
        <p style={{ color:"#e2e8f0", fontSize:13 }}>{payload[0].value}%</p>
      </div>
    );
  };

  const ExplainPanel = ({ title, subtitle, imgSrc, color }) => (
    <div style={{ background:"rgba(255,255,255,0.025)", border:`1px solid ${color}30`, borderRadius:14, padding:"24px 28px", animation:"fadeUp 0.6s ease 0.2s forwards", opacity:0 }}>
      <div style={{ fontFamily:"'Orbitron',monospace", fontSize:10, fontWeight:700, letterSpacing:"2px", color, textTransform:"uppercase", marginBottom:6, display:"flex", alignItems:"center", gap:10 }}>
        ◈ {title}
        <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${color}50,transparent)` }} />
      </div>
      <p style={{ fontSize:11, color:"rgba(226,232,240,0.4)", marginBottom:14, lineHeight:1.6 }}>{subtitle}</p>
      <img
        src={imgSrc}
        alt={title}
        style={{ width:"100%", borderRadius:8, border:"1px solid rgba(255,255,255,0.06)" }}
      />
    </div>
  );

  return (
    <div style={{ fontFamily:"'DM Mono','Courier New',monospace", display:"flex", flexDirection:"column", gap:16 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Orbitron:wght@400;700;900&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes glow   { 0%,100%{box-shadow:0 0 20px rgba(239,68,68,0.2)} 50%{box-shadow:0 0 40px rgba(239,68,68,0.4)} }
        @keyframes glowG  { 0%,100%{box-shadow:0 0 20px rgba(0,255,200,0.15)} 50%{box-shadow:0 0 36px rgba(0,255,200,0.3)} }
        .result-card { animation: fadeUp 0.5s ease forwards; }
        .orbitron { font-family:'Orbitron',monospace; }
      `}</style>

      {/* ── Main result banner ── */}
      <div
        className="result-card"
        style={{
          background: isASD ? "rgba(239,68,68,0.06)" : "rgba(0,255,200,0.04)",
          border: `1px solid ${isASD ? "rgba(239,68,68,0.3)" : "rgba(0,255,200,0.25)"}`,
          borderRadius: 14, padding: "28px 28px 24px",
          animation: isASD
            ? "fadeUp 0.5s ease forwards, glow 3s ease-in-out infinite"
            : "fadeUp 0.5s ease forwards, glowG 3s ease-in-out infinite",
        }}
      >
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
          <div style={{ width:10, height:10, borderRadius:"50%", background: isASD ? "#ef4444" : "#00ffc8", boxShadow:`0 0 10px ${isASD ? "#ef4444" : "#00ffc8"}` }} />
          <span style={{ fontSize:10, letterSpacing:"2px", fontFamily:"'Orbitron',monospace", color: isASD ? "#ef4444" : "#00ffc8", textTransform:"uppercase" }}>
            SCREENING COMPLETE
          </span>
        </div>

        <h2 className="orbitron" style={{ fontSize:"clamp(18px,3vw,26px)", fontWeight:900, color: isASD ? "#fca5a5" : "#00ffc8", marginBottom:8, letterSpacing:"-0.5px" }}>
          {isASD ? "⚠ ASD INDICATORS DETECTED" : "✓ NO STRONG ASD INDICATORS"}
        </h2>
        <p style={{ fontSize:13, color:"rgba(226,232,240,0.5)", marginBottom:24, lineHeight:1.6 }}>
          {isASD
            ? "The AI model has identified potential ASD markers. This is a screening result only — please consult a licensed specialist for a formal clinical evaluation."
            : "No strong ASD indicators were detected. Continue monitoring development and consult a doctor with any concerns."}
        </p>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:12 }}>
          {[
            { label:"ASD Probability",     val:`${result.asd_probability}%`,     color:"#ef4444" },
            { label:"Non-ASD Probability", val:`${result.non_asd_probability}%`, color:"#00ffc8" },
            { label:"Risk Level",          val:result.risk_level,                 color:riskColor },
          ].map((m, i) => (
            <div key={i} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:10, padding:"14px 16px", textAlign:"center" }}>
              <div style={{ fontSize:9, letterSpacing:"1.5px", textTransform:"uppercase", color:"rgba(226,232,240,0.35)", fontFamily:"'Orbitron',monospace", marginBottom:8 }}>{m.label}</div>
              <div className="orbitron" style={{ fontSize:24, fontWeight:900, color:m.color }}>{m.val}</div>
            </div>
          ))}
        </div>
      </div>
     


      <RiskAdvice 
       riskLevelNum={result.risk_level_num} 
       riskLevel={result.risk_level} 
      />


      {/* ── Model feature importance ── */}
      {chartData.length > 0 && (
        <div style={{ background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:14, padding:"24px 28px", animation:"fadeUp 0.6s ease 0.1s forwards", opacity:0 }}>
          <div style={{ fontFamily:"'Orbitron',monospace", fontSize:10, fontWeight:700, letterSpacing:"2px", color:"#00ffc8", textTransform:"uppercase", marginBottom:18, display:"flex", alignItems:"center", gap:10 }}>
            ◈ Model Feature Importance
            <div style={{ flex:1, height:1, background:"linear-gradient(90deg,rgba(0,255,200,0.3),transparent)" }} />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData} layout="vertical" margin={{ left:0, right:24 }}>
              <XAxis type="number" unit="%" tick={{ fill:"rgba(226,232,240,0.35)", fontSize:10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" width={70} tick={{ fill:"rgba(226,232,240,0.55)", fontSize:11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill:"rgba(255,255,255,0.03)" }} />
              <Bar dataKey="value" radius={[0,6,6,0]} background={{ fill:"rgba(255,255,255,0.03)", radius:[0,6,6,0] }}>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={isASD ? `rgba(239,68,68,${1-i*0.09})` : `rgba(0,255,200,${1-i*0.09})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── SHAP Plot ── */}
      {result.shap_plot && (
        <ExplainPanel
          title="SHAP Explainability"
          subtitle="Shows how each feature pushed the prediction toward ASD (red) or Non-ASD (cyan) for this specific input."
          imgSrc={result.shap_plot}
          color="#00ffc8"
        />
      )}

      {/* ── LIME Plot ── */}
      {result.lime_plot && (
        <ExplainPanel
          title="LIME Local Explanation"
          subtitle="LIME perturbs this input and builds a local model to explain which conditions most influenced this individual result."
          imgSrc={result.lime_plot}
          color="#a78bfa"
        />
      )}

      {/* ── Disclaimer ── */}
      <div style={{ padding:"12px 16px", background:"rgba(251,146,60,0.05)", border:"1px solid rgba(251,146,60,0.15)", borderRadius:8 }}>
        <p style={{ fontSize:11, color:"rgba(251,146,60,0.7)", lineHeight:1.6 }}>
          ⚠ DISCLAIMER — This AI screening tool is not a medical diagnosis. Results should be used only as a preliminary indicator. Always consult a qualified healthcare professional for clinical evaluation.
        </p>
      </div>
    </div>
  );
}