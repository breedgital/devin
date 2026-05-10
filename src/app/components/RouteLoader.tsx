import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { LoaderCircle, Sparkles, Zap } from "lucide-react";

export default function RouteLoader() {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;

    previousPath.current = location.pathname;
    setVisible(true);

    const timeout = window.setTimeout(() => {
      setVisible(false);
    }, 680);

    return () => window.clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#080D2A] transition-all duration-300 ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-live="polite"
      aria-hidden={!visible}
    >
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-[#4FC3F7]/10">
          <div className="absolute inset-3 rounded-xl bg-gradient-to-br from-[#4FC3F7]/20 via-[#9B59B6]/20 to-[#FF5C35]/20" />
          <LoaderCircle className="absolute h-20 w-20 animate-spin text-[#4FC3F7]/80" strokeWidth={1.5} />
          <Zap className="relative h-9 w-9 text-[#FF5C35]" fill="#FF5C35" />
          <Sparkles className="absolute -right-2 -top-2 h-6 w-6 text-[#9B59B6]" />
        </div>

        <div
          className="mb-2 text-3xl font-black tracking-wide"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            background: "linear-gradient(90deg, #4FC3F7 0%, #9B59B6 55%, #FF5C35 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          BREEDGITAL
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white/45">Chargement</p>

        <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-[pulse_0.8s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-[#4FC3F7] via-[#9B59B6] to-[#FF5C35]" />
        </div>
      </div>
    </div>
  );
}
