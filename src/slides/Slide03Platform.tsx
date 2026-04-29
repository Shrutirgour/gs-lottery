import { SlideLayout } from "@/components/slides/SlideLayout";
import { Smartphone, Server, Monitor, ArrowRight } from "lucide-react";

const bullets = [
  { title: "Unified platform", body: "One system serves online players and retail operators simultaneously." },
  { title: "Real-time engine", body: "Draw, ticket, and reporting events processed in real time." },
  { title: "Scalable & customizable", body: "Modular services scale to volume; rules adapt to each market." },
];

function FlowNode({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
  return (
    <div
      style={{
        background: "rgba(30,58,95,0.7)",
        border: "1px solid rgba(91,140,196,0.4)",
        borderRadius: 20,
        padding: "28px 24px",
        width: 220,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 18,
          background: "rgba(91,140,196,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 18px",
        }}
      >
        <Icon size={36} color="#5b8cc4" strokeWidth={1.5} />
      </div>
      <div className="font-display" style={{ fontSize: 22, fontWeight: 600 }}>{label}</div>
    </div>
  );
}

export default function Slide03Platform() {
  return (
    <SlideLayout number={3} total={10}>
      <div className="absolute" style={{ left: 120, top: 140 }}>
        <div
          className="font-display"
          style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}
        >
          Platform Overview
        </div>
        <h2 className="font-display" style={{ fontSize: 76, fontWeight: 700, marginTop: 16, lineHeight: 1.05, maxWidth: 900 }}>
          One core engine.
          <br />
          <span style={{ color: "#5b8cc4" }}>Every channel covered.</span>
        </h2>
      </div>

      {/* Bullets */}
      <div className="absolute" style={{ left: 120, top: 480, width: 760 }}>
        {bullets.map((b) => (
          <div key={b.title} style={{ marginBottom: 36 }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 600,
                color: "#e8edf3",
                fontFamily: "var(--font-display)",
              }}
            >
              {b.title}
            </div>
            <div style={{ fontSize: 22, color: "#a8b6cc", marginTop: 6, lineHeight: 1.55 }}>
              {b.body}
            </div>
          </div>
        ))}
      </div>

      {/* Flow diagram */}
      <div
        className="absolute"
        style={{
          right: 120,
          top: 460,
          width: 780,
          padding: 40,
          background: "rgba(30,58,95,0.35)",
          border: "1px solid rgba(232,237,243,0.08)",
          borderRadius: 24,
        }}
      >
        <div style={{ fontSize: 18, color: "#a8b6cc", letterSpacing: 4, textTransform: "uppercase", marginBottom: 30 }}>
          System Flow
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <FlowNode icon={Smartphone} label="User App" />
          <ArrowRight size={36} color="#5b8cc4" />
          <FlowNode icon={Server} label="Backend" />
          <ArrowRight size={36} color="#5b8cc4" />
          <FlowNode icon={Monitor} label="POS / Kiosk" />
        </div>
      </div>
    </SlideLayout>
  );
}
