import { SlideLayout } from "@/components/slides/SlideLayout";
import { CalendarCheck, ListChecks, Rocket } from "lucide-react";

const steps = [
  { icon: CalendarCheck, label: "Schedule a demo" },
  { icon: ListChecks, label: "Define requirements" },
  { icon: Rocket, label: "Launch quickly" },
];

export default function Slide10CTA() {
  return (
    <SlideLayout bare>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, rgba(91,140,196,0.45) 0%, transparent 55%), linear-gradient(180deg, #0a1430 0%, #0f1b3d 60%, #1e3a5f 100%)",
        }}
      />

      {/* Subtle ring */}
      <div
        className="absolute"
        style={{
          left: "50%",
          top: "50%",
          width: 1100,
          height: 1100,
          marginLeft: -550,
          marginTop: -550,
          borderRadius: "50%",
          border: "1px solid rgba(91,140,196,0.18)",
        }}
      />
      <div
        className="absolute"
        style={{
          left: "50%",
          top: "50%",
          width: 800,
          height: 800,
          marginLeft: -400,
          marginTop: -400,
          borderRadius: "50%",
          border: "1px solid rgba(91,140,196,0.12)",
        }}
      />

      <div
        className="absolute text-center"
        style={{ left: 0, right: 0, top: 200 }}
      >
        <div
          className="font-display"
          style={{ fontSize: 22, letterSpacing: 8, color: "#5b8cc4", textTransform: "uppercase" }}
        >
          Let's build it together
        </div>
        <h2
          className="font-display"
          style={{
            fontSize: 110,
            fontWeight: 800,
            marginTop: 36,
            lineHeight: 1.05,
            maxWidth: 1500,
            margin: "36px auto 0",
            letterSpacing: -1.5,
          }}
        >
          Power your lottery ecosystem
          <br />
          <span style={{ color: "#5b8cc4" }}>with GammaStack.</span>
        </h2>
      </div>

      <div
        className="absolute flex"
        style={{
          left: 0,
          right: 0,
          top: 700,
          justifyContent: "center",
          gap: 28,
        }}
      >
        {steps.map(({ icon: Icon, label }, i) => (
          <div
            key={label}
            style={{
              padding: "22px 36px",
              background: "rgba(30,58,95,0.7)",
              border: "1px solid rgba(91,140,196,0.45)",
              borderRadius: 999,
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              className="font-display"
              style={{ fontSize: 20, color: "#5b8cc4" }}
            >
              0{i + 1}
            </div>
            <Icon size={28} color="#e8edf3" strokeWidth={1.6} />
            <div className="font-display" style={{ fontSize: 26, fontWeight: 600 }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      <div
        className="absolute text-center"
        style={{ left: 0, right: 0, bottom: 90 }}
      >
        <div style={{ fontSize: 22, color: "#a8b6cc", letterSpacing: 4, textTransform: "uppercase" }}>
          GammaStack · Lottery Platform
        </div>
      </div>
    </SlideLayout>
  );
}
