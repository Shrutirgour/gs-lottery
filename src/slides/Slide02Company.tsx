import { SlideLayout } from "@/components/slides/SlideLayout";
import { Award, Layers, Globe2, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Award, value: "13+", label: "Years of experience", sub: "Building lottery & gaming platforms" },
  { icon: Layers, value: "20+", label: "Lottery platforms delivered", sub: "Across draw, instant & raffle formats" },
  { icon: Globe2, value: "Global", label: "Delivery capability", sub: "Multi-region, multi-currency, multi-language" },
  { icon: ShieldCheck, value: "Regulated", label: "Markets focus", sub: "Compliance-first architecture" },
];

export default function Slide02Company() {
  return (
    <SlideLayout number={2} total={10}>
      <div className="absolute" style={{ left: 120, top: 140, right: 120 }}>
        <div
          className="font-display"
          style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}
        >
          Company Overview
        </div>
        <h2
          className="font-display"
          style={{ fontSize: 84, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}
        >
          A specialist team trusted to ship
          <br />
          <span style={{ color: "#5b8cc4" }}>regulated lottery products.</span>
        </h2>
      </div>

      <div
        className="absolute grid"
        style={{
          left: 120,
          right: 120,
          top: 530,
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 28,
        }}
      >
        {stats.map(({ icon: Icon, value, label, sub }) => (
          <div
            key={label}
            style={{
              background: "rgba(30,58,95,0.55)",
              border: "1px solid rgba(232,237,243,0.08)",
              borderRadius: 18,
              padding: 36,
              minHeight: 320,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                background: "rgba(91,140,196,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 28,
              }}
            >
              <Icon size={32} color="#5b8cc4" strokeWidth={1.6} />
            </div>
            <div
              className="font-display"
              style={{ fontSize: 64, fontWeight: 700, color: "#e8edf3", lineHeight: 1 }}
            >
              {value}
            </div>
            <div
              style={{ marginTop: 16, fontSize: 22, fontWeight: 600, color: "#e8edf3" }}
            >
              {label}
            </div>
            <div style={{ marginTop: 8, fontSize: 18, color: "#a8b6cc", lineHeight: 1.5 }}>
              {sub}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
