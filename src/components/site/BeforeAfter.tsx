import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

const BEFORE_FILTER = "sepia(0.55) saturate(0.45) brightness(0.93) contrast(0.96)";

export function BeforeAfter({
  image,
  alt,
  caseLabel,
  caption,
  aspectClass = "aspect-[16/10]",
  labelsClassName = "",
  overlayLabels = false,
}: {
  image: string;
  alt: string;
  caseLabel?: string;
  caption?: string;
  aspectClass?: string;
  labelsClassName?: string;
  overlayLabels?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [width, setWidth] = useState(0);
  const dragRef = useRef({ active: false, startX: 0, moved: false });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const posFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return 50;
    const rect = el.getBoundingClientRect();
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = { active: true, startX: e.clientX, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    if (Math.abs(e.clientX - drag.startX) > 6) {
      drag.moved = true;
      setPos(posFromClientX(e.clientX));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    if (!drag.moved) setPos(posFromClientX(e.clientX));
  };

  const onPointerCancel = () => {
    dragRef.current.active = false;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => Math.max(0, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => Math.min(100, p + 5));
    }
  };

  return (
    <div>
      <div
        ref={containerRef}
        role="slider"
        aria-label="Antes e depois"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        className={`relative ${aspectClass} cursor-ew-resize touch-pan-y overflow-hidden select-none`}
        style={{ touchAction: "pan-y" }}
      >
        <img
          src={image}
          alt={alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <img
            src={image}
            alt=""
            aria-hidden
            draggable={false}
            className="absolute inset-y-0 left-0 h-full max-w-none object-cover"
            style={{ width: width ? `${width}px` : "100%", filter: BEFORE_FILTER }}
          />
        </div>
        <span className="eyebrow absolute top-4 left-4 rounded bg-ink/60 px-3 py-1.5 text-background">
          Antes
        </span>
        <span className="eyebrow absolute top-4 right-4 rounded bg-ink/60 px-3 py-1.5 text-background">
          Depois
        </span>
        <div aria-hidden className="absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }} />
        <div
          aria-hidden
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${pos}%` }}
        >
          <span className="flex size-11 items-center justify-center rounded-full bg-background text-ink shadow-soft">
            <ChevronsLeftRight className="size-5" strokeWidth={1.4} />
          </span>
        </div>
        {overlayLabels && (caseLabel || caption) ? (
          <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-[3] flex flex-col items-start gap-2">
            {caseLabel ? (
              <span className="eyebrow rounded-full bg-ink/60 px-3 py-1.5 text-background backdrop-blur-sm">
                {caseLabel}
              </span>
            ) : null}
            {caption ? (
              <span className="max-w-[56ch] rounded-lg bg-ink/60 px-3 py-2 text-xs leading-relaxed text-background/90 backdrop-blur-sm">
                {caption}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      {!overlayLabels && (caseLabel || caption) ? (
        <div className={labelsClassName}>
          {caseLabel ? <p className="eyebrow mt-6 text-gold">{caseLabel}</p> : null}
          {caption ? (
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{caption}</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
