import { SlideLayout } from "@/components/slides/SlideLayout";
import { Boxes, Palette, CreditCard } from "lucide-react";

const flexibility = [
  { icon: Boxes, title: "Modular approach", body: "Lottery only, or the full suite — pick what you need." },
  { icon: Palette, title: "Custom branding", body: "White-label across web, mobile, and POS." },
  { icon: CreditCard, title: "Payment flexibility", body: "Plug into any regional payment gateway." },
];

const milestones = [
  { week: "Week 1", label: "Kickoff & scoping" },
  { week: "Week 2–3", label: "Configuration & branding" },
  { week: "Week 4–5", label: "Integration & UAT" },
  { week: "Week 6–7", label: "Go-live" },
];

export default function Slide09Deployment() {
  return (
    <SlideLayout number={9} total={10}>
      <div className="absolute" style={{ left: 120, top: 140, maxWidth: 1200 }}>
        <div className="font-display" style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}>
          Deployment & Flexibility
        </div>
        <h2 className="font-display" style={{ fontSize: 76, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}>
          Live in 4–7 weeks.
          <br />
          <span style={{ color: "#5b8cc4" }}>Built around your roadmap.</span>
        </h2>
      </div>

      {/* Timeline */}
      <div
        className="absolute"
        style={{
          left: 120,
          right: 120,
          top: 470,
          padding: 40,
          background: "rgba(30,58,95,0.45)",
          border: "1px solid rgba(232,237,243,0.08)",
          borderRadius: 22,
        }}
      >
        <div style={{ position: "relative", paddingTop: 30, paddingBottom: 10 }}>
          {/* Track */}
          <div
            style={{
              position: "absolute",
              left: 50,
              right: 50,
              top: 70,
              height: 4,
              background: "linear-gradient(90deg, #3b6fa0, #5b8cc4)",
              borderRadius: 4,
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0 20px" }}>
            {milestones.map((m, i) => (
              <div key={m.week} style={{ textAlign: "center", width: 280 }}>
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "#e8edf3",
                    border: "5px solid #3b6fa0",
                    margin: "30px auto 22px",
                    position: "relative",
                    zIndex: 2,
                  }}
                />
                <div className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "#5b8cc4" }}>
                  {m.week}
                </div>
                <div style={{ fontSize: 20, color: "#e8edf3", marginTop: 8 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flexibility row */}
      <div
        className="absolute grid"
        style={{
          left: 120,
          right: 120,
          top: 770,
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
        }}
      >
        {flexibility.map(({ icon: Icon, title, body }) => (
          <div key={title} style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
            <div
              style={{
                width: 60,
                height: 60,
                flexShrink: 0,
                borderRadius: 14,
                background: "rgba(91,140,196,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={30} color="#5b8cc4" strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 26, fontWeight: 600 }}>{title}</div>
              <div style={{ fontSize: 20, color: "#a8b6cc", marginTop: 4 }}>{body}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
