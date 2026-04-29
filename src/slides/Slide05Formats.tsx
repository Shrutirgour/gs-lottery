import { SlideLayout } from "@/components/slides/SlideLayout";
import { Dices, Zap, Users, Settings2 } from "lucide-react";

const formats = [
  { icon: Dices, title: "Draw-based lottery", body: "Scheduled draws with traditional number-pick mechanics." },
  { icon: Zap, title: "Instant win", body: "Scratch-style and reveal games for immediate gratification." },
  { icon: Users, title: "50/50 raffles", body: "Charity and event raffles with auto-split prize pools." },
  { icon: Settings2, title: "Custom formats", body: "Configurable rules engine for market-specific games." },
];

export default function Slide05Formats() {
  return (
    <SlideLayout number={5} total={10}>
      <div className="absolute" style={{ left: 120, top: 140, maxWidth: 1100 }}>
        <div className="font-display" style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}>
          Lottery Formats
        </div>
        <h2 className="font-display" style={{ fontSize: 76, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}>
          Every game type,
          <br />
          <span style={{ color: "#5b8cc4" }}>one configurable engine.</span>
        </h2>
      </div>

      <div
        className="absolute grid"
        style={{
          left: 120,
          right: 120,
          top: 480,
          gridTemplateColumns: "1fr 1fr",
          gap: 32,
        }}
      >
        {formats.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            style={{
              background: "rgba(30,58,95,0.55)",
              border: "1px solid rgba(232,237,243,0.08)",
              borderRadius: 20,
              padding: 40,
              minHeight: 220,
              display: "flex",
              gap: 28,
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 84,
                height: 84,
                flexShrink: 0,
                borderRadius: 20,
                background: "linear-gradient(135deg, #3b6fa0, #1e3a5f)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={42} color="#e8edf3" strokeWidth={1.5} />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 34, fontWeight: 700 }}>{title}</div>
              <div style={{ fontSize: 22, color: "#a8b6cc", marginTop: 10, lineHeight: 1.5 }}>{body}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
