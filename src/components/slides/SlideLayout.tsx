type Props = {
  children: React.ReactNode;
  number?: number;
  total?: number;
  bare?: boolean;
};

/** Base 1920x1080 frame. Adds left accent rule + slide number chip unless `bare`. */
export function SlideLayout({ children, number, total, bare = false }: Props) {
  return (
    <div
      className="relative w-full h-full"
      style={{ backgroundColor: "var(--slide-bg)", color: "var(--slide-ink)" }}
    >
      {!bare && (
        <>
          {/* Left accent rule */}
          <div
            className="absolute left-0 top-0 bottom-0"
            style={{
              width: 8,
              background:
                "linear-gradient(180deg, var(--slide-accent), transparent)",
            }}
          />
          {/* Slide number chip */}
          {number !== undefined && (
            <div
              className="absolute font-display"
              style={{
                top: 60,
                right: 80,
                fontSize: 22,
                letterSpacing: 4,
                color: "var(--slide-ink-muted)",
              }}
            >
              {String(number).padStart(2, "0")}
              {total ? ` / ${String(total).padStart(2, "0")}` : ""}
            </div>
          )}
          {/* Footer wordmark */}
          <div
            className="absolute font-display"
            style={{
              bottom: 50,
              right: 80,
              fontSize: 18,
              letterSpacing: 3,
              color: "var(--slide-ink-muted)",
              textTransform: "uppercase",
            }}
          >
            GammaStack · Lottery
          </div>
        </>
      )}
      {children}
    </div>
  );
}

/** Image placeholder with label, used until real screenshots are provided. */
export function ImageSlot({
  label,
  className = "",
  style,
}: {
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(59,111,160,0.18), rgba(30,58,95,0.55))",
        border: "1px dashed rgba(232,237,243,0.25)",
        borderRadius: 18,
        ...style,
      }}
    >
      <div className="text-center px-8">
        <div
          className="font-display"
          style={{ fontSize: 26, color: "var(--slide-ink)", marginBottom: 8 }}
        >
          {label}
        </div>
        <div style={{ fontSize: 16, color: "var(--slide-ink-muted)" }}>
          Image slot — drop your asset here
        </div>
      </div>
    </div>
  );
}
