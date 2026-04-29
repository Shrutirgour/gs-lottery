import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { slides, TOTAL } from "@/slides/registry";
import { ScaledSlide } from "@/components/slides/ScaledSlide";
import {
  ChevronLeft,
  ChevronRight,
  Maximize,
  LayoutGrid,
  X,
} from "lucide-react";

export const Route = createFileRoute("/present/$slideId")({
  head: ({ params }) => ({
    meta: [
      { title: `Slide ${params.slideId} — GammaStack Lottery Platform` },
      {
        name: "description",
        content:
          "GammaStack Lottery Platform — Online, Retail, and Raffle systems for regulated markets.",
      },
      { property: "og:title", content: "GammaStack Lottery Platform" },
      {
        property: "og:description",
        content: "Online · Retail · Raffle Systems",
      },
    ],
  }),
  component: PresentPage,
});

function clamp(n: number) {
  return Math.max(1, Math.min(TOTAL, n));
}

function PresentPage() {
  const { slideId } = Route.useParams();
  const navigate = useNavigate();
  const current = clamp(parseInt(slideId, 10) || 1);
  const meta = slides[current - 1];
  const SlideComp = meta.Component;

  const [presenting, setPresenting] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [idle, setIdle] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (n: number) => {
      const target = clamp(n);
      navigate({
        to: "/present/$slideId",
        params: { slideId: String(target) },
        replace: false,
      });
    },
    [navigate]
  );

  const enterFullscreen = useCallback(async () => {
    try {
      await document.documentElement.requestFullscreen();
      setPresenting(true);
    } catch {
      setPresenting(true); // fallback: use CSS-only fullscreen
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    setPresenting(false);
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {
        /* noop */
      }
    }
  }, []);

  // Sync state when user exits via Esc / browser
  useEffect(() => {
    const onChange = () => {
      if (!document.fullscreenElement) setPresenting(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        goTo(current + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === "Home") {
        goTo(1);
      } else if (e.key === "End") {
        goTo(TOTAL);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        if (presenting) exitFullscreen();
        else enterFullscreen();
      } else if (e.key === "g" || e.key === "G") {
        e.preventDefault();
        setShowGrid((v) => !v);
      } else if (e.key === "Escape") {
        if (showGrid) setShowGrid(false);
        else if (presenting) exitFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, goTo, presenting, showGrid, enterFullscreen, exitFullscreen]);

  // Idle cursor in present mode
  useEffect(() => {
    if (!presenting) {
      setIdle(false);
      return;
    }
    const reset = () => {
      setIdle(false);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setIdle(true), 2200);
    };
    reset();
    window.addEventListener("mousemove", reset);
    window.addEventListener("keydown", reset);
    return () => {
      window.removeEventListener("mousemove", reset);
      window.removeEventListener("keydown", reset);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [presenting]);

  // Present mode view
  if (presenting) {
    return (
      <div
        ref={rootRef}
        className={`fixed inset-0 bg-black ${idle ? "present-idle" : ""}`}
        onClick={(e) => {
          // click right half advances, left half goes back
          const x = e.clientX;
          const w = window.innerWidth;
          if (x > w / 2) goTo(current + 1);
          else goTo(current - 1);
        }}
      >
        <ScaledSlide>
          <SlideComp />
        </ScaledSlide>
        {!idle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              exitFullscreen();
            }}
            className="absolute top-6 right-6 px-4 py-2 rounded-md bg-white/10 text-white text-sm hover:bg-white/20 transition"
          >
            Exit (Esc)
          </button>
        )}
      </div>
    );
  }

  // Editor / viewer layout
  return (
    <div
      className="flex h-screen w-screen overflow-hidden"
      style={{ backgroundColor: "#0a1430", color: "#e8edf3" }}
    >
      {/* Sidebar thumbnails */}
      <aside
        className="flex-shrink-0 border-r overflow-y-auto"
        style={{
          width: 240,
          borderColor: "rgba(232,237,243,0.08)",
          background: "#0a1430",
        }}
      >
        <div
          className="px-5 py-5 border-b font-display"
          style={{
            borderColor: "rgba(232,237,243,0.08)",
            fontSize: 14,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#a8b6cc",
          }}
        >
          GammaStack Deck
        </div>
        <ul className="p-3 space-y-2">
          {slides.map((s) => {
            const SlideC = s.Component;
            const active = s.id === current;
            return (
              <li key={s.id}>
                <Link
                  to="/present/$slideId"
                  params={{ slideId: String(s.id) }}
                  className="block group"
                >
                  <div
                    className="rounded-md overflow-hidden border transition"
                    style={{
                      aspectRatio: "16 / 9",
                      borderColor: active ? "#5b8cc4" : "rgba(232,237,243,0.1)",
                      boxShadow: active
                        ? "0 0 0 2px rgba(91,140,196,0.5)"
                        : "none",
                    }}
                  >
                    <ScaledSlide>
                      <SlideC />
                    </ScaledSlide>
                  </div>
                  <div
                    className="mt-1.5 flex items-center justify-between px-1"
                    style={{ fontSize: 12 }}
                  >
                    <span
                      className="font-display"
                      style={{
                        color: active ? "#5b8cc4" : "#a8b6cc",
                        fontWeight: 600,
                      }}
                    >
                      {String(s.id).padStart(2, "0")}
                    </span>
                    <span style={{ color: "#a8b6cc" }} className="truncate ml-2">
                      {s.title}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Main canvas */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Toolbar */}
        <header
          className="flex items-center justify-between px-6 border-b"
          style={{
            height: 60,
            borderColor: "rgba(232,237,243,0.08)",
            background: "#0a1430",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="font-display"
              style={{
                fontSize: 14,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#5b8cc4",
                fontWeight: 700,
              }}
            >
              GammaStack
            </div>
            <span style={{ color: "rgba(232,237,243,0.2)" }}>·</span>
            <div style={{ fontSize: 13, color: "#a8b6cc" }}>
              Lottery Platform Presentation
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => goTo(current - 1)}
              disabled={current === 1}
              className="p-2 rounded hover:bg-white/10 disabled:opacity-30 transition"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <div
              className="font-display px-3"
              style={{ fontSize: 13, color: "#e8edf3", minWidth: 70, textAlign: "center" }}
            >
              {String(current).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}
            </div>
            <button
              onClick={() => goTo(current + 1)}
              disabled={current === TOTAL}
              className="p-2 rounded hover:bg-white/10 disabled:opacity-30 transition"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
            <div className="w-px h-6 mx-2" style={{ background: "rgba(232,237,243,0.15)" }} />
            <button
              onClick={() => setShowGrid(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded hover:bg-white/10 transition"
              style={{ fontSize: 13 }}
            >
              <LayoutGrid size={16} /> Grid
            </button>
            <button
              onClick={enterFullscreen}
              className="flex items-center gap-2 px-3 py-1.5 rounded transition"
              style={{
                fontSize: 13,
                background: "#3b6fa0",
                color: "white",
              }}
            >
              <Maximize size={16} /> Present
            </button>
          </div>
        </header>

        {/* Canvas */}
        <div className="flex-1 flex items-center justify-center p-8 min-h-0">
          <div
            className="w-full h-full max-w-full max-h-full"
            style={{
              aspectRatio: "16 / 9",
              borderRadius: 12,
              overflow: "hidden",
              boxShadow: "0 30px 80px rgba(0,0,0,0.4)",
            }}
          >
            <ScaledSlide>
              <SlideComp />
            </ScaledSlide>
          </div>
        </div>

        {/* Hint bar */}
        <footer
          className="px-6 py-3 border-t flex items-center justify-between"
          style={{
            borderColor: "rgba(232,237,243,0.08)",
            fontSize: 12,
            color: "#a8b6cc",
          }}
        >
          <div className="font-display tracking-widest uppercase">
            {meta.title}
          </div>
          <div className="flex gap-4">
            <span>← →  navigate</span>
            <span>F  present</span>
            <span>G  grid</span>
            <span>Esc  exit</span>
          </div>
        </footer>
      </main>

      {/* Grid overlay */}
      {showGrid && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto"
          style={{ background: "rgba(10,20,48,0.97)" }}
        >
          <div className="p-10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div
                  className="font-display"
                  style={{ fontSize: 12, letterSpacing: 4, color: "#5b8cc4", textTransform: "uppercase" }}
                >
                  All Slides
                </div>
                <h2 className="font-display text-3xl mt-1" style={{ color: "#e8edf3" }}>
                  GammaStack Lottery Platform
                </h2>
              </div>
              <button
                onClick={() => setShowGrid(false)}
                className="p-2 rounded hover:bg-white/10"
                aria-label="Close grid"
              >
                <X size={22} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {slides.map((s) => {
                const SlideC = s.Component;
                return (
                  <Link
                    key={s.id}
                    to="/present/$slideId"
                    params={{ slideId: String(s.id) }}
                    onClick={() => setShowGrid(false)}
                    className="group"
                  >
                    <div
                      className="overflow-hidden rounded-lg border transition"
                      style={{
                        aspectRatio: "16 / 9",
                        borderColor: "rgba(232,237,243,0.1)",
                      }}
                    >
                      <ScaledSlide>
                        <SlideC />
                      </ScaledSlide>
                    </div>
                    <div
                      className="mt-3 flex items-baseline justify-between"
                      style={{ color: "#a8b6cc", fontSize: 14 }}
                    >
                      <span className="font-display" style={{ color: "#5b8cc4", fontWeight: 700 }}>
                        {String(s.id).padStart(2, "0")}
                      </span>
                      <span>{s.title}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
