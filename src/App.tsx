
import { useEffect, useRef, useState } from "react";
import { ArrowLeft } from "lucide-react";

const COLOR_PRESETS = [
  { name: "Fiolet", value: "#a78bfa" },
  { name: "Błękit", value: "#38bdf8" },
  { name: "Złoto", value: "#fbbf24" },
  { name: "Zieleń", value: "#34d399" },
  { name: "Róż", value: "#f472b6" },
];

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState("#a78bfa");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    let time = 0;

    const render = () => {
      ctx.fillStyle = "rgba(9, 9, 11, 0.2)";
      ctx.fillRect(0, 0, width, height);

      time += 0.003;

      const points = [
        { x: width * 0.2 + Math.sin(time) * 30, y: height * 0.3 + Math.cos(time) * 30 },
        { x: width * 0.5 + Math.cos(time * 0.8) * 40, y: height * 0.4 + Math.sin(time * 0.8) * 30 },
        { x: width * 0.8 + Math.sin(time * 1.2) * 35, y: height * 0.25 + Math.cos(time * 1.2) * 35 },
        { x: width * 0.35 + Math.cos(time * 0.9) * 35, y: height * 0.7 + Math.sin(time * 0.9) * 35 },
        { x: width * 0.7 + Math.sin(time * 0.7) * 45, y: height * 0.75 + Math.cos(time * 0.7) * 45 },
      ];

      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      });

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      ctx.lineTo(points[1].x, points[1].y);
      ctx.lineTo(points[2].x, points[2].y);
      ctx.lineTo(points[4].x, points[4].y);
      ctx.lineTo(points[3].x, points[3].y);
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color]);

  return (
    <div className="relative min-h-[calc(100dvh-72px)] w-full overflow-hidden bg-[#09090b]">
      <div className="absolute top-4 inset-x-4 z-10 flex flex-wrap items-center justify-between gap-3 sm:top-6 sm:px-6 pointer-events-none">
        <div className="pointer-events-auto">
          <a href="#" className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-black/40 px-3.5 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm text-text-secondary backdrop-blur-md transition-colors hover:border-accent/40 hover:text-text-primary">
            <ArrowLeft size={16} /> Powrót do projektów
          </a>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border bg-black/40 px-3.5 py-1.5 sm:px-4 sm:py-2 backdrop-blur-md">
          <span className="text-xs text-text-muted">Motyw:</span>
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.value}
              onClick={() => setColor(preset.value)}
              style={{ backgroundColor: preset.value }}
              className={`h-4 w-4 sm:h-5 sm:w-5 rounded-full transition-transform hover:scale-125 ${
                color === preset.value
                  ? "ring-2 ring-white ring-offset-2 ring-offset-black"
                  : "opacity-70 hover:opacity-100"
              }`}
              title={preset.name}
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 sm:bottom-12 left-1/2 z-10 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 text-center px-4">
        <h1 className="text-xl font-bold text-text-primary sm:text-3xl">
          Gwiezdna Konstelacja
        </h1>
        <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-text-secondary">
          Subtelny ruch węzłów wektorowych tworzących gwiezdne konstelacje.
        </p>
      </div>

      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
