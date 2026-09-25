import { useEffect, useRef, useState } from "react";
import type { HangarFrame } from "@/atlas/facts";

export function HangarScene({ frame }: { frame: HangarFrame }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const live = useRef(frame);
  live.current = frame;
  const [fail, setFail] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let stop = () => {};
    let cancelled = false;
    import("@/atlas/create-hangar")
      .then(({ mountHangar }) => {
        if (cancelled) return;
        const api = mountHangar(canvas, () => live.current);
        stop = () => api.stop();
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setFail(error instanceof Error ? error.message : "Schematic view failed.");
      });
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    <div className="absolute inset-0">
      <canvas
        ref={canvasRef}
        className="block h-full w-full touch-none"
        aria-label="Aft section schematic. Drag to orbit. Pinch to zoom."
      />
      {fail ? (
        <p className="absolute inset-6 bg-card p-4 text-ink">
          Schematic view needs WebGL. The part cards still work. {fail}
        </p>
      ) : null}
    </div>
  );
}
