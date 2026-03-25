const LEVELS = {
  1: {
    color: "#00ffc8",
    bg: "rgba(0,255,200,0.06)",
    border: "rgba(0,255,200,0.2)",
    label: "LEVEL 1 — LOW RISK",
    headline: "No immediate concern. Continue monitoring.",
    precautions: [
      "Observe your child's social and communication milestones regularly.",
      "Engage in interactive play and maintain eye contact during activities.",
      "Read to your child daily to support language development.",
      "Schedule routine developmental checkups with your pediatrician.",
      "Note any behavioral changes and track them in a journal.",
      "Encourage peer interaction through playgroups or school activities.",
    ],
  },
  2: {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.06)",
    border: "rgba(245,158,11,0.25)",
    label: "LEVEL 2 — MEDIUM RISK",
    headline: "Some indicators present. Professional consultation advised.",
    precautions: [
      "Schedule an appointment with a developmental pediatrician soon.",
      "Request a formal speech and language evaluation.",
      "Begin early intervention services if recommended by your doctor.",
      "Reduce screen time and increase face-to-face interaction at home.",
      "Use visual schedules and structured routines to reduce anxiety.",
      "Inform teachers or caregivers about observed behavioral patterns.",
      "Join a parent support group for guidance and shared experience.",
      "Document specific behaviors (frequency, triggers) to share with specialists.",
    ],
  },
  3: {
    color: "#ef4444",
    bg: "rgba(239,68,68,0.06)",
    border: "rgba(239,68,68,0.25)",
    label: "LEVEL 3 — HIGH RISK",
    headline: "Strong indicators detected. Seek professional evaluation urgently.",
    precautions: [
      "Consult a licensed clinical psychologist or child psychiatrist immediately.",
      "Request a comprehensive ASD diagnostic evaluation (ADOS-2 / ADI-R).",
      "Contact your nearest early intervention center without delay.",
      "Work with a Board Certified Behavior Analyst (BCBA) for ABA therapy.",
      "Pursue occupational therapy to address sensory processing issues.",
      "Coordinate with your child's school for an IEP (Individualized Education Plan).",
      "Avoid abrupt changes in routine — maintain a predictable environment.",
      "Learn about augmentative communication tools if speech is limited.",
      "Connect with national ASD organizations (e.g. Autism Speaks, ASAN) for resources.",
      "Ensure regular follow-up evaluations every 3–6 months.",
    ],
  },
};

export default function RiskAdvice({ riskLevelNum, riskLevel }) {
  const level = LEVELS[riskLevelNum];
  if (!level) return null;

  return (
    <div style={{
      background: level.bg,
      border: `1px solid ${level.border}`,
      borderRadius: 14,
      padding: 28,
      marginTop: 24,
      fontFamily: "'DM Mono', monospace",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
        {/* Level badges */}
        <div style={{ display: "flex", gap: 6 }}>
          {[1, 2, 3].map(n => (
            <div key={n} style={{
              width: 32, height: 32,
              borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Orbitron', monospace",
              fontSize: 12, fontWeight: 700,
              background: n <= riskLevelNum ? level.color : "rgba(255,255,255,0.05)",
              color: n <= riskLevelNum ? "#060a0f" : "rgba(255,255,255,0.2)",
              transition: "all 0.3s",
            }}>{n}</div>
          ))}
        </div>

        <div>
          <div style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: 11, fontWeight: 700,
            letterSpacing: "2px",
            color: level.color,
          }}>{level.label}</div>
          <div style={{ fontSize: 12, color: "rgba(226,232,240,0.6)", marginTop: 3 }}>
            {level.headline}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: `linear-gradient(90deg, ${level.border}, transparent)`, marginBottom: 20 }} />

      {/* Precautions */}
      <div style={{
        fontSize: 10, letterSpacing: "2px",
        color: "rgba(226,232,240,0.4)",
        fontFamily: "'Orbitron', monospace",
        marginBottom: 14,
      }}>
        ◈ RECOMMENDED ACTIONS
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {level.precautions.map((tip, i) => (
          <div key={i} style={{
            display: "flex", gap: 12, alignItems: "flex-start",
            padding: "10px 14px",
            background: "rgba(255,255,255,0.02)",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.04)",
          }}>
            <span style={{
              minWidth: 22, height: 22,
              borderRadius: "50%",
              background: `rgba(${level.color === "#00ffc8" ? "0,255,200" : level.color === "#f59e0b" ? "245,158,11" : "239,68,68"},0.15)`,
              color: level.color,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 10, fontWeight: 700,
              fontFamily: "'Orbitron', monospace",
              flexShrink: 0,
            }}>{i + 1}</span>
            <span style={{ fontSize: 13, color: "rgba(226,232,240,0.75)", lineHeight: 1.6 }}>
              {tip}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}