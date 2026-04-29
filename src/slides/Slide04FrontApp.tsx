import { SlideLayout } from "@/components/slides/SlideLayout";
import { Ticket, Wallet, History, Smartphone } from "lucide-react";
import feRaffle from "@/assets/fe-raffle.png";
import feNumber from "@/assets/fe-number.png";
import feNumberPick from "@/assets/fe-numberpick.png";

const features = [
  { icon: Ticket, title: "Easy ticket purchase", body: "Pick numbers, quick-pick, save favorites." },
  { icon: Wallet, title: "Integrated wallet", body: "Top-up, pay, withdraw — all in one place." },
  { icon: History, title: "Draw results & history", body: "Live results, past draws, win notifications." },
  { icon: Smartphone, title: "Mobile-first UI", body: "Designed for thumbs, optimized for stores." },
];

const shots = [
  { src: feRaffle, label: "Raffle Catalogue" },
  { src: feNumberPick, label: "Number Pick & Prizes" },
  { src: feNumber, label: "Number Lotteries" },
];

export default function Slide04FrontApp() {
  return (
    <SlideLayout number={4} total={10}>
      <div className="absolute" style={{ left: 120, top: 100, maxWidth: 1680 }}>
        <div className="font-display" style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}>
          Player Experience
        </div>
        <h2 className="font-display" style={{ fontSize: 56, fontWeight: 700, marginTop: 12, lineHeight: 1.05 }}>
          A frontend players <span style={{ color: "#5b8cc4" }}>actually want to use.</span>
        </h2>
      </div>

      {/* Screenshots row */}
      <div
        className="absolute"
        style={{
          left: 120,
          right: 120,
          top: 280,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 32,
        }}
      >
        {shots.map(({ src, label }) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 30px 60px rgba(0,0,0,0.45)",
                aspectRatio: "4 / 3",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={src}
                alt={label}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
              />
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 22,
                fontWeight: 600,
                color: "#e8edf3",
                letterSpacing: 1,
                textAlign: "center",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Feature chips */}
      <div
        className="absolute"
        style={{
          left: 120,
          right: 120,
          bottom: 120,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
        }}
      >
        {features.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            style={{
              display: "flex",
              gap: 16,
              padding: "18px 20px",
              background: "rgba(91,140,196,0.10)",
              border: "1px solid rgba(91,140,196,0.25)",
              borderRadius: 14,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                flexShrink: 0,
                borderRadius: 12,
                background: "rgba(91,140,196,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={24} color="#5b8cc4" strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 20, fontWeight: 600 }}>{title}</div>
              <div style={{ fontSize: 16, color: "#a8b6cc", marginTop: 2 }}>{body}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
