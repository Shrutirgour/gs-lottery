import { SlideLayout } from "@/components/slides/SlideLayout";

export default function Slide01Cover() {
  return (
    <SlideLayout bare>
      {/* Hero background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 70% 30%, rgba(91,140,196,0.45) 0%, transparent 55%), radial-gradient(ellipse at 20% 90%, rgba(59,111,160,0.35) 0%, transparent 50%), linear-gradient(135deg, #0a1430 0%, #0f1b3d 60%, #1e3a5f 100%)",
        }}
      />

      {/* Decorative ticket-stub lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ray" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#5b8cc4" stopOpacity="0.0" />
            <stop offset="0.5" stopColor="#5b8cc4" stopOpacity="0.7" />
            <stop offset="1" stopColor="#5b8cc4" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 18 }).map((_, i) => (
          <line
            key={i}
            x1={1200 + i * 30}
            y1={-100}
            x2={400 + i * 30}
            y2={1200}
            stroke="url(#ray)"
            strokeWidth={1}
          />
        ))}
      </svg>

      {/* Jackpot orb */}
      <div
        className="absolute"
        style={{
          right: 140,
          top: 200,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle at 35% 35%, #7fb0e0, #3b6fa0 45%, #0f1b3d 90%)",
          boxShadow: "0 40px 120px rgba(59,111,160,0.6)",
        }}
      />

      {/* Content */}
      <div className="absolute" style={{ left: 120, top: 360, maxWidth: 1100 }}>
        <div
          className="font-display"
          style={{
            fontSize: 22,
            letterSpacing: 8,
            color: "#5b8cc4",
            textTransform: "uppercase",
            marginBottom: 32,
          }}
        >
          Lottery Platform · 2026
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: 132,
            lineHeight: 1.02,
            fontWeight: 800,
            color: "#e8edf3",
            letterSpacing: -2,
          }}
        >
          GammaStack
          <br />
          <span style={{ color: "#5b8cc4" }}>Lottery Platform</span>
        </h1>
        <div
          style={{
            marginTop: 40,
            fontSize: 36,
            color: "#a8b6cc",
            fontWeight: 300,
          }}
        >
          Online&nbsp; · &nbsp;Retail&nbsp; · &nbsp;Raffle Systems
        </div>
      </div>

    </SlideLayout>
  );
}
