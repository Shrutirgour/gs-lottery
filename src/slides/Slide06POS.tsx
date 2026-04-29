import { SlideLayout } from "@/components/slides/SlideLayout";
import posLotteries from "@/assets/pos-lotteries.jpg";
import posTicket from "@/assets/pos-ticket.jpg";
import posPrint from "@/assets/pos-print.jpg";

const shots = [
  { src: posLotteries, label: "Lottery Catalogue" },
  { src: posTicket, label: "Ticket Purchase" },
  { src: posPrint, label: "Instant Receipt Print" },
];

const bullets = [
  { title: "Retail ticket sales", body: "Counter-staffed sales with scan-and-print workflows." },
  { title: "Kiosk operations", body: "Self-service touchscreens for unattended locations." },
  { title: "Fast ticket generation", body: "Sub-second print latency at peak load." },
  { title: "Sync with central system", body: "Real-time sync; reconciles automatically when offline." },
];

export default function Slide06POS() {
  return (
    <SlideLayout number={6} total={10}>
      <div className="absolute" style={{ left: 120, top: 90, right: 120 }}>
        <div className="font-display" style={{ fontSize: 20, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}>
          POS / Retail System
        </div>
        <h2 className="font-display" style={{ fontSize: 48, fontWeight: 700, marginTop: 8, lineHeight: 1.05 }}>
          Online + Offline,
          <span style={{ color: "#5b8cc4" }}> one unified ecosystem.</span>
        </h2>
      </div>

      {/* Three device screenshots */}
      <div
        className="absolute"
        style={{ left: 120, top: 260, right: 120, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 36 }}
      >
        {shots.map((s) => (
          <div key={s.label}>
            <div
              style={{
                height: 480,
                borderRadius: 22,
                overflow: "hidden",
                background: "rgba(15,27,61,0.6)",
                border: "1px solid rgba(91,140,196,0.35)",
                boxShadow: "0 30px 60px -25px rgba(0,0,0,0.7)",
              }}
            >
              <img
                src={s.src}
                alt={s.label}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <div
              className="font-display"
              style={{ marginTop: 18, fontSize: 24, fontWeight: 600, textAlign: "center" }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Bullet row */}
      <div
        className="absolute"
        style={{ left: 120, right: 120, bottom: 110, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}
      >
        {bullets.map((b, i) => (
          <div
            key={b.title}
            style={{
              padding: "22px 24px",
              borderTop: "2px solid rgba(91,140,196,0.5)",
            }}
          >
            <div className="font-display" style={{ fontSize: 18, color: "#5b8cc4", marginBottom: 8 }}>
              0{i + 1}
            </div>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 600 }}>{b.title}</div>
            <div style={{ fontSize: 16, color: "#a8b6cc", marginTop: 6, lineHeight: 1.4 }}>{b.body}</div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
