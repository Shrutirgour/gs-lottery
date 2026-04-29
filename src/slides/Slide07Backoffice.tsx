import { SlideLayout } from "@/components/slides/SlideLayout";
import { Calendar, BarChart3, Users, ShieldAlert } from "lucide-react";
import adminDashboard from "@/assets/admin-dashboard.jpg";
import adminAnalytics from "@/assets/admin-analytics.jpg";

const chips = [
  { icon: Calendar, label: "Draw management" },
  { icon: BarChart3, label: "Revenue tracking" },
  { icon: Users, label: "Player analytics" },
  { icon: ShieldAlert, label: "Fraud monitoring" },
];

const shots = [
  { src: adminDashboard, label: "Operator Control Center" },
  { src: adminAnalytics, label: "Player & Revenue Analytics" },
];

export default function Slide07Backoffice() {
  return (
    <SlideLayout number={7} total={10}>
      <div className="absolute" style={{ left: 120, top: 90, right: 120 }}>
        <div
          className="font-display"
          style={{ fontSize: 20, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}
        >
          Backoffice / Admin Panel
        </div>
        <h2
          className="font-display"
          style={{ fontSize: 48, fontWeight: 700, marginTop: 8, lineHeight: 1.05 }}
        >
          Full operator control —
          <span style={{ color: "#5b8cc4" }}> built for confident decisions.</span>
        </h2>
      </div>

      {/* Three admin screenshots */}
      <div
        className="absolute"
        style={{
          left: 120,
          top: 270,
          right: 120,
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 40,
        }}
      >
        {shots.map((s) => (
          <div key={s.label}>
            <div
              style={{
                height: 500,
                borderRadius: 16,
                overflow: "hidden",
                background: "#0a1430",
                border: "1px solid rgba(91,140,196,0.4)",
                boxShadow:
                  "0 30px 60px -25px rgba(0,0,0,0.75), 0 0 0 1px rgba(91,140,196,0.15) inset",
              }}
            >
              <img
                src={s.src}
                alt={s.label}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top left",
                }}
              />
            </div>
            <div
              className="font-display"
              style={{ marginTop: 14, fontSize: 20, fontWeight: 600, textAlign: "center" }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Capability chips */}
      <div
        className="absolute flex"
        style={{ left: 120, right: 120, bottom: 110, gap: 20, justifyContent: "space-between" }}
      >
        {chips.map(({ icon: Icon, label }) => (
          <div
            key={label}
            style={{
              flex: 1,
              padding: "18px 24px",
              background: "rgba(15,27,61,0.92)",
              border: "1px solid rgba(91,140,196,0.4)",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <Icon size={26} color="#5b8cc4" strokeWidth={1.7} />
            <div className="font-display" style={{ fontSize: 20, fontWeight: 600 }}>
              {label}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
