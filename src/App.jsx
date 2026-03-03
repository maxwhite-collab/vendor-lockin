import { useState, useEffect, useRef } from "react";

const QUESTIONS = [
  {
    id: "vendor",
    category: "Vendor Concentration",
    icon: "◈",
    question: "How would you describe your current network OS footprint?",
    context: "Concentration is not inherently bad — until your vendor's roadmap diverges from your needs.",
    options: [
      { label: "One vendor NOS everywhere. Leaf, spine, edge. No exceptions.", score: 0, tag: "Single-Vendor" },
      { label: "Primarily one vendor with a second NOS in a single domain or region.", score: 1, tag: "Dominant" },
      { label: "Two vendors in production but managed separately. No unified strategy.", score: 2, tag: "Fragmented" },
      { label: "Multi-vendor with a deliberate interoperability and lifecycle strategy.", score: 4, tag: "Diversified" },
    ],
  },
  {
    id: "roadmap",
    category: "Roadmap Control",
    icon: "◇",
    question: "When your primary vendor delays a feature or deprecates a capability, what happens?",
    context: "Roadmap dependency is invisible until it becomes a blocker. Most teams find out too late.",
    options: [
      { label: "We wait. Our release schedule is their release schedule.", score: 0, tag: "Dependent" },
      { label: "We escalate through our account team and hope for the best.", score: 1, tag: "Reactive" },
      { label: "We have workarounds but they create technical debt over time.", score: 2, tag: "Compensating" },
      { label: "We are not tied to one vendor's roadmap. We can route around gaps.", score: 4, tag: "Independent" },
    ],
  },
  {
    id: "pricing",
    category: "Commercial Leverage",
    icon: "◉",
    question: "How much leverage do you have in vendor contract negotiations?",
    context: "Sole-source environments remove your ability to walk away. Vendors know it.",
    options: [
      { label: "Very little. Switching costs are too high and they know it.", score: 0, tag: "Captive" },
      { label: "Some. We can push back but rarely change outcomes.", score: 1, tag: "Limited" },
      { label: "Moderate. We've evaluated alternatives but haven't committed.", score: 2, tag: "Evaluating" },
      { label: "Strong. We have credible alternatives and use them in every negotiation.", score: 4, tag: "Leveraged" },
    ],
  },
  {
    id: "incident",
    category: "Incident Ownership",
    icon: "▣",
    question: "When a production network incident occurs, where does the investigation start?",
    context: "Who owns root cause tells you who owns the risk.",
    options: [
      { label: "We open a TAC case and wait. We have limited visibility into the stack.", score: 0, tag: "Vendor-Owned" },
      { label: "We do initial triage but depend on vendor engineers for anything deep.", score: 1, tag: "Shared" },
      { label: "We can debug most issues but hit walls on closed firmware or ASICs.", score: 2, tag: "Partially Visible" },
      { label: "We own the full stack. Open platforms give us visibility at every layer.", score: 4, tag: "Full Visibility" },
    ],
  },
  {
    id: "exit",
    category: "Exit Optionality",
    icon: "⬡",
    question: "If your primary vendor raised prices 40% or was acquired tomorrow, what would you do?",
    context: "Exit optionality is not about switching — it's about having the credible option to.",
    options: [
      { label: "We'd absorb it. A migration would take years and we don't have a plan.", score: 0, tag: "Trapped" },
      { label: "We'd negotiate hard but ultimately stay. Rearchitecting isn't realistic.", score: 1, tag: "Anchored" },
      { label: "We've done some planning but execution would still be painful.", score: 2, tag: "Constrained" },
      { label: "We've designed for portability. A transition would be measured in weeks.", score: 4, tag: "Portable" },
    ],
  },
];

const RESULTS = [
  {
    min: 0, max: 4,
    label: "Fully Vendor-Captive",
    grade: "F",
    color: "#ef4444",
    glow: "rgba(239,68,68,0.3)",
    summary: "Your infrastructure strategy and your vendor's business strategy are currently the same thing. That worked when their roadmap matched yours. It stops working the moment it doesn't.",
    risks: [
      "A vendor acquisition, price increase, or EOL decision becomes your emergency",
      "No internal visibility below the CLI — incidents become TAC tickets",
      "Contract leverage is near zero. You have no credible walk-away option",
    ],
    cta: "The first step isn't migration. It's building the optionality to make that call on your terms. Let's show you what that looks like.",
  },
  {
    min: 5, max: 8,
    label: "Structurally Dependent",
    grade: "D",
    color: "#f97316",
    glow: "rgba(249,115,22,0.3)",
    summary: "You've felt the friction of vendor dependency but haven't yet built the infrastructure to reduce it. Every new deployment deepens the lock-in before the architecture changes.",
    risks: [
      "Roadmap delays translate directly to your project slippage",
      "Incident resolution speed is tied to vendor TAC throughput",
      "Switching costs compound with every refresh cycle",
    ],
    cta: "The window to diversify is before the next major refresh, not after. Let's map the path.",
  },
  {
    min: 9, max: 12,
    label: "Aware but Anchored",
    grade: "C",
    color: "#eab308",
    glow: "rgba(234,179,8,0.3)",
    summary: "You understand the risk and you've started the conversation internally. But intent without execution still leaves you exposed. The org knows there's a problem — it doesn't yet have a plan.",
    risks: [
      "Evaluation stages often stall without a concrete triggering event",
      "Commercial leverage improves slowly without a deployed alternative",
      "Technical debt grows quietly while the strategy discussion continues",
    ],
    cta: "You have the awareness. The next step is translating it into a concrete diversification plan. That's exactly what Aviz helps with.",
  },
  {
    min: 13, max: 16,
    label: "Actively Diversifying",
    grade: "B",
    color: "#22c55e",
    glow: "rgba(34,197,94,0.3)",
    summary: "You've made deliberate choices to reduce concentration risk. The strategy is in motion. The remaining challenge is execution speed, validation coverage, and building the operational confidence to fully commit.",
    risks: [
      "Multi-vendor environments require consistent validation across platforms",
      "Operational runbooks may not yet cover the open stack edge cases",
      "Commercial leverage improves as the alternative becomes more production-hardened",
    ],
    cta: "You're doing the right work. Aviz FTAS accelerates the validation layer so your diversification strategy holds under operational load.",
  },
  {
    min: 17, max: 20,
    label: "Architecturally Independent",
    grade: "A",
    color: "#3b82f6",
    glow: "rgba(59,130,246,0.3)",
    summary: "You've built what most enterprises only plan to build. Your infrastructure isn't hostage to any single vendor's pricing, roadmap, or support model. That's a real competitive and operational advantage.",
    risks: [
      "Maintaining this posture requires active lifecycle management as ASIC platforms evolve",
      "New team members need onboarding into an open networking operational model",
      "Community upstream cadence will keep accelerating — validation must keep pace",
    ],
    cta: "You built the right foundation. Aviz FTAS is how you sustain it without scaling the engineering headcount required to maintain it.",
  },
];

function getResult(score) {
  return RESULTS.find(r => score >= r.min && score <= r.max) || RESULTS[0];
}

function AnimatedNumber({ target, duration = 1200 }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);
  return <>{current}</>;
}

function RadarChart({ scores, maxScore = 4 }) {
  const cx = 120, cy = 120, r = 90;
  const labels = ["Concentration", "Roadmap", "Leverage", "Incident", "Exit"];
  const n = labels.length;
  const points = scores.map((s, i) => {
    const angle = (i * 2 * Math.PI) / n - Math.PI / 2;
    const ratio = s / maxScore;
    return {
      x: cx + r * ratio * Math.cos(angle),
      y: cy + r * ratio * Math.sin(angle),
      lx: cx + (r + 24) * Math.cos(angle),
      ly: cy + (r + 24) * Math.sin(angle),
    };
  });
  const gridLevels = [0.25, 0.5, 0.75, 1];

  function gridPoints(ratio) {
    return Array.from({ length: n }, (_, i) => {
      const angle = (i * 2 * Math.PI) / n - Math.PI / 2;
      return `${cx + r * ratio * Math.cos(angle)},${cy + r * ratio * Math.sin(angle)}`;
    }).join(" ");
  }

  return (
    <svg width="240" height="240" viewBox="0 0 240 240">
      {gridLevels.map((ratio, i) => (
        <polygon key={i} points={gridPoints(ratio)} fill="none" stroke="#1e293b" strokeWidth="1" />
      ))}
      {Array.from({ length: n }, (_, i) => {
        const angle = (i * 2 * Math.PI) / n - Math.PI / 2;
        return <line key={i} x1={cx} y1={cy} x2={cx + r * Math.cos(angle)} y2={cy + r * Math.sin(angle)} stroke="#1e293b" strokeWidth="1" />;
      })}
      <polygon
        points={points.map(p => `${p.x},${p.y}`).join(" ")}
        fill="rgba(59,130,246,0.15)"
        stroke="#3b82f6"
        strokeWidth="2"
      />
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3b82f6" />
      ))}
      {points.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly} textAnchor="middle" dominantBaseline="middle"
          fill="#64748b" fontSize="9" fontFamily="'DM Mono', monospace" fontWeight="500">
          {labels[i]}
        </text>
      ))}
    </svg>
  );
}

export default function App() {
  const [phase, setPhase] = useState("intro"); // intro | quiz | result
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [transitioning, setTransitioning] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

  const totalScore = Object.values(answers).reduce((a, b) => a + b.score, 0);
  const result = getResult(totalScore);

  const q = QUESTIONS[current];
  const progress = ((current + (selected !== null ? 1 : 0)) / QUESTIONS.length) * 100;

  function handleSelect(option) {
    if (transitioning) return;
    setSelected(option);
    setTimeout(() => {
      setTransitioning(true);
      setFadeIn(false);
      setTimeout(() => {
        const newAnswers = { ...answers, [q.id]: option };
        setAnswers(newAnswers);
        if (current < QUESTIONS.length - 1) {
          setCurrent(c => c + 1);
          setSelected(null);
          setFadeIn(true);
          setTransitioning(false);
        } else {
          setPhase("result");
          setFadeIn(true);
          setTransitioning(false);
        }
      }, 300);
    }, 400);
  }

  function restart() {
    setPhase("intro");
    setCurrent(0);
    setAnswers({});
    setSelected(null);
    setFadeIn(true);
  }

  const categoryScores = QUESTIONS.map(q => answers[q.id]?.score ?? 0);

  const F = "'DM Sans', system-ui, sans-serif";
  const MONO = "'DM Mono', 'Fira Mono', monospace";

  const baseStyle = {
    minHeight: "100vh",
    background: "#060d1a",
    fontFamily: F,
    color: "#e2e8f0",
    position: "relative",
    overflow: "hidden",
  };

  // Grid background
  const gridBg = {
    position: "fixed", inset: 0, zIndex: 0,
    backgroundImage: `
      linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)
    `,
    backgroundSize: "48px 48px",
    pointerEvents: "none",
  };

  const glowStyle = {
    position: "fixed", top: "-200px", left: "50%", transform: "translateX(-50%)",
    width: "600px", height: "400px", borderRadius: "50%",
    background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
  };

  return (
    <div style={baseStyle}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
      <div style={gridBg} />
      <div style={glowStyle} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "760px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "28px 0 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "16px"
            }}>⬡</div>
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#94a3b8", fontFamily: MONO, letterSpacing: "0.05em" }}>AVIZ NETWORKS</span>
          </div>
          {phase !== "intro" && (
            <button onClick={restart} style={{
              fontSize: "12px", fontWeight: 600, color: "#475569", background: "transparent",
              border: "1px solid #1e293b", borderRadius: "6px", padding: "6px 12px", cursor: "pointer", fontFamily: F
            }}>Restart</button>
          )}
        </div>

        {/* INTRO */}
        {phase === "intro" && (
          <div style={{ textAlign: "center", padding: "80px 0 60px", animation: "fadeUp 0.6s ease both" }}>
            <style>{`
              @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
              @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
              @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
            `}</style>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: "99px", padding: "6px 16px", marginBottom: "32px" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#3b82f6", display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#60a5fa", fontFamily: MONO, letterSpacing: "0.08em" }}>5 QUESTIONS · 3 MINUTES</span>
            </div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-0.03em", color: "#f1f5f9", margin: "0 0 20px" }}>
              How Exposed Are You to<br />
              <span style={{ background: "linear-gradient(135deg, #3b82f6, #0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Vendor Lock-In?</span>
            </h1>
            <p style={{ fontSize: "17px", color: "#64748b", lineHeight: 1.7, maxWidth: "520px", margin: "0 auto 48px", fontWeight: 400 }}>
              Most enterprise networks run on one vendor's NOS. That's efficient — until the roadmap diverges, the price goes up, or the acquisition closes. Five questions. Honest answers.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", marginBottom: "48px", textAlign: "left" }}>
              {[
                { icon: "◈", label: "Vendor Concentration", desc: "How much of your stack sits on one vendor's decisions" },
                { icon: "◉", label: "Commercial Leverage", desc: "Whether you can actually walk away if you needed to" },
                { icon: "⬡", label: "Exit Optionality", desc: "How portable your architecture really is" },
              ].map((item, i) => (
                <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1e293b", borderRadius: "12px", padding: "16px" }}>
                  <div style={{ fontSize: "20px", marginBottom: "8px", color: "#3b82f6" }}>{item.icon}</div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#e2e8f0", marginBottom: "4px" }}>{item.label}</div>
                  <div style={{ fontSize: "11px", color: "#475569", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setPhase("quiz")}
              style={{
                padding: "16px 48px", fontSize: "15px", fontWeight: 800, border: "none",
                borderRadius: "12px", background: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
                color: "white", cursor: "pointer", fontFamily: F, letterSpacing: "-0.01em",
                boxShadow: "0 0 40px rgba(59,130,246,0.3)",
                transition: "transform 0.15s, box-shadow 0.15s"
              }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 0 60px rgba(59,130,246,0.4)"; }}
              onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 0 40px rgba(59,130,246,0.3)"; }}
            >
              Start the Assessment
            </button>
            <div style={{ marginTop: "16px", fontSize: "12px", color: "#334155" }}>No login required. Results are instant.</div>
          </div>
        )}

        {/* QUIZ */}
        {phase === "quiz" && (
          <div style={{ padding: "40px 0 60px" }}>
            {/* Progress */}
            <div style={{ marginBottom: "40px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569", fontFamily: MONO, letterSpacing: "0.08em" }}>
                  {current + 1} / {QUESTIONS.length}
                </span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#3b82f6", fontFamily: MONO }}>
                  {Math.round(progress)}% COMPLETE
                </span>
              </div>
              <div style={{ height: "3px", background: "#0f172a", borderRadius: "99px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #1d4ed8, #0ea5e9)", borderRadius: "99px", transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)" }} />
              </div>
              <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
                {QUESTIONS.map((_, i) => (
                  <div key={i} style={{ flex: 1, height: "2px", borderRadius: "99px", background: i < current ? "#1d4ed8" : i === current ? "rgba(59,130,246,0.4)" : "#0f172a", transition: "background 0.3s" }} />
                ))}
              </div>
            </div>

            <div style={{ opacity: fadeIn ? 1 : 0, transform: fadeIn ? "none" : "translateY(12px)", transition: "opacity 0.3s, transform 0.3s" }}>
              {/* Category badge */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: "6px", padding: "5px 12px", marginBottom: "20px" }}>
                <span style={{ color: "#3b82f6" }}>{q.icon}</span>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#60a5fa", fontFamily: MONO, letterSpacing: "0.08em" }}>{q.category.toUpperCase()}</span>
              </div>

              <h2 style={{ fontSize: "clamp(20px, 3vw, 28px)", fontWeight: 800, color: "#f1f5f9", lineHeight: 1.25, letterSpacing: "-0.02em", margin: "0 0 10px" }}>
                {q.question}
              </h2>
              <p style={{ fontSize: "13px", color: "#475569", marginBottom: "32px", lineHeight: 1.6 }}>{q.context}</p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {q.options.map((opt, i) => {
                  const isSelected = selected === opt;
                  return (
                    <div
                      key={i}
                      onClick={() => handleSelect(opt)}
                      style={{
                        display: "flex", alignItems: "center", gap: "16px",
                        padding: "18px 20px",
                        background: isSelected ? "rgba(59,130,246,0.12)" : "rgba(255,255,255,0.02)",
                        border: isSelected ? "1.5px solid #3b82f6" : "1.5px solid #1e293b",
                        borderRadius: "12px", cursor: "pointer",
                        transition: "all 0.2s",
                        transform: isSelected ? "translateX(4px)" : "none",
                      }}
                      onMouseEnter={e => { if (!isSelected) { e.currentTarget.style.borderColor = "#334155"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; } }}
                      onMouseLeave={e => { if (!isSelected) { e.currentTarget.style.borderColor = "#1e293b"; e.currentTarget.style.background = "rgba(255,255,255,0.02)"; } }}
                    >
                      <div style={{
                        width: "20px", height: "20px", borderRadius: "50%", flexShrink: 0,
                        border: isSelected ? "2px solid #3b82f6" : "2px solid #334155",
                        background: isSelected ? "#3b82f6" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "all 0.2s"
                      }}>
                        {isSelected && <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "white" }} />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "14px", color: isSelected ? "#e2e8f0" : "#94a3b8", lineHeight: 1.5, fontWeight: isSelected ? 600 : 400 }}>{opt.label}</div>
                      </div>
                      <div style={{
                        fontSize: "10px", fontWeight: 700, fontFamily: MONO, letterSpacing: "0.06em",
                        color: isSelected ? "#60a5fa" : "#334155",
                        background: isSelected ? "rgba(59,130,246,0.15)" : "#0f172a",
                        padding: "3px 8px", borderRadius: "4px", whiteSpace: "nowrap",
                        transition: "all 0.2s"
                      }}>{opt.tag}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* RESULT */}
        {phase === "result" && (
          <div style={{ padding: "48px 0 80px", animation: "fadeUp 0.6s ease both" }}>
            <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }`}</style>

            {/* Score hero */}
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <div style={{ position: "relative", display: "inline-block", marginBottom: "24px" }}>
                <div style={{
                  width: "120px", height: "120px", borderRadius: "50%",
                  background: `radial-gradient(circle, ${result.glow} 0%, transparent 70%)`,
                  border: `3px solid ${result.color}`,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                  margin: "0 auto",
                  boxShadow: `0 0 60px ${result.glow}`,
                }}>
                  <div style={{ fontSize: "42px", fontWeight: 900, color: result.color, lineHeight: 1, fontFamily: MONO }}>
                    <AnimatedNumber target={totalScore} />
                  </div>
                  <div style={{ fontSize: "11px", color: "#475569", fontFamily: MONO }}>/ 20</div>
                </div>
              </div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, fontFamily: MONO, color: result.color, letterSpacing: "0.1em" }}>GRADE {result.grade}</div>
                <div style={{ width: "1px", height: "14px", background: "#1e293b" }} />
                <div style={{ fontSize: "11px", fontWeight: 700, fontFamily: MONO, color: "#475569", letterSpacing: "0.08em" }}>LOCK-IN EXPOSURE SCORE</div>
              </div>

              <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 900, color: result.color, letterSpacing: "-0.03em", margin: "0 0 16px" }}>
                {result.label}
              </h2>
              <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.7, maxWidth: "560px", margin: "0 auto" }}>
                {result.summary}
              </p>
            </div>

            {/* Two column: radar + breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "24px", marginBottom: "24px" }}>
              {/* Radar */}
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1e293b", borderRadius: "16px", padding: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#475569", fontFamily: MONO, letterSpacing: "0.08em", marginBottom: "12px" }}>COVERAGE MAP</div>
                <RadarChart scores={categoryScores} />
              </div>

              {/* Per-question breakdown */}
              <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid #1e293b", borderRadius: "16px", padding: "24px" }}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#475569", fontFamily: MONO, letterSpacing: "0.08em", marginBottom: "16px" }}>DIMENSION BREAKDOWN</div>
                {QUESTIONS.map(q => {
                  const ans = answers[q.id];
                  const pct = ans ? (ans.score / 4) * 100 : 0;
                  const barColor = pct < 30 ? "#ef4444" : pct < 60 ? "#eab308" : pct < 90 ? "#22c55e" : "#3b82f6";
                  return (
                    <div key={q.id} style={{ marginBottom: "14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontSize: "12px", color: "#475569" }}>{q.icon}</span>
                          <span style={{ fontSize: "12px", fontWeight: 600, color: "#94a3b8" }}>{q.category}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ fontSize: "10px", fontWeight: 700, fontFamily: MONO, color: barColor, background: `${barColor}15`, padding: "2px 7px", borderRadius: "4px" }}>
                            {ans?.tag || "N/A"}
                          </span>
                          <span style={{ fontSize: "11px", fontFamily: MONO, color: "#475569" }}>{ans?.score ?? 0}/4</span>
                        </div>
                      </div>
                      <div style={{ height: "4px", background: "#0f172a", borderRadius: "99px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: barColor, borderRadius: "99px", transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Risk flags */}
            <div style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.12)", borderRadius: "16px", padding: "24px", marginBottom: "20px" }}>
              <div style={{ fontSize: "10px", fontWeight: 700, color: "#ef4444", fontFamily: MONO, letterSpacing: "0.08em", marginBottom: "14px" }}>EXPOSURE VECTORS IDENTIFIED</div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {result.risks.map((risk, i) => (
                  <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                    <div style={{ width: "18px", height: "18px", borderRadius: "4px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                      <span style={{ fontSize: "10px", color: "#ef4444" }}>!</span>
                    </div>
                    <span style={{ fontSize: "13px", color: "#94a3b8", lineHeight: 1.5 }}>{risk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: "linear-gradient(135deg, rgba(29,78,216,0.12), rgba(14,165,233,0.08))",
              border: "1px solid rgba(59,130,246,0.2)", borderRadius: "16px", padding: "28px 28px",
              display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", flexWrap: "wrap"
            }}>
              <div>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#60a5fa", fontFamily: MONO, letterSpacing: "0.08em", marginBottom: "6px" }}>AVIZ NETWORKS · FTAS</div>
                <div style={{ fontSize: "16px", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em", marginBottom: "6px" }}>
                  {result.cta.split(".")[0] + "."}
                </div>
                <div style={{ fontSize: "13px", color: "#475569" }}>
                  {result.cta.split(".").slice(1).join(".").trim()}
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", flexShrink: 0 }}>
                <button onClick={restart} style={{
                  padding: "12px 20px", fontSize: "13px", fontWeight: 700,
                  border: "1px solid #1e293b", borderRadius: "10px", background: "transparent",
                  color: "#64748b", cursor: "pointer", fontFamily: F
                }}>Retake</button>
                <button style={{
                  padding: "12px 24px", fontSize: "13px", fontWeight: 800,
                  border: "none", borderRadius: "10px",
                  background: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
                  color: "white", cursor: "pointer", fontFamily: F,
                  boxShadow: "0 0 30px rgba(59,130,246,0.3)"
                }}>Talk to Aviz</button>
              </div>
            </div>

            {/* Share nudge */}
            <div style={{ textAlign: "center", marginTop: "24px", fontSize: "12px", color: "#334155" }}>
              Share your score with your network team. Tag <span style={{ color: "#60a5fa" }}>@AvizNetworks</span> on LinkedIn.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
