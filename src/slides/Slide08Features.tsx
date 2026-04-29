import { SlideLayout } from "@/components/slides/SlideLayout";
import { Network, LineChart, SlidersHorizontal, Lock, Plug } from "lucide-react";

const features = [
  { icon: Network, title: "Multi-channel sales", body: "Web, mobile, and POS through one stack." },
  { icon: LineChart, title: "Real-time reporting", body: "Live KPIs across draws, channels, regions." },
  { icon: SlidersHorizontal, title: "Custom rules & prizes", body: "Configurable prize logic per game." },
  { icon: Lock, title: "Secure & compliant", body: "Audit trails, encryption, regulatory reports." },
  { icon: Plug, title: "API-based integrations", body: "Open APIs for payments, KYC, BI, and CRM." },
];

export default function Slide08Features() {
  return (
    <SlideLayout number={8} total={10}>
      <div className="absolute" style={{ left: 120, top: 140, maxWidth: 1200 }}>
        <div className="font-display" style={{ fontSize: 22, letterSpacing: 6, color: "#5b8cc4", textTransform: "uppercase" }}>
          Key Features & Capabilities
        </div>
        <h2 className="font-display" style={{ fontSize: 76, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}>
          Enterprise-grade by default.
        </h2>
      </div>

      <div
        className="absolute grid"
        style={{
          left: 120,
          right: 120,
          top: 500,
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 24,
        }}
      >
        {features.map(({ icon: Icon, title, body }) => (
          <div
            key={title}
            style={{
              padding: 32,
              background: "rgba(30,58,95,0.5)",
              border: "1px solid rgba(232,237,243,0.08)",
              borderRadius: 18,
              minHeight: 360,
            }}
          >
            <div
              style={{
                width: 70,
                height: 70,
                borderRadius: 18,
                background: "rgba(91,140,196,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 26,
              }}
            >
              <Icon size={34} color="#5b8cc4" strokeWidth={1.5} />
            </div>
            <div className="font-display" style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>
              {title}
            </div>
            <div style={{ fontSize: 18, color: "#a8b6cc", marginTop: 12, lineHeight: 1.5 }}>
              {body}
            </div>
          </div>
        ))}
      </div>
    </SlideLayout>
  );
}
