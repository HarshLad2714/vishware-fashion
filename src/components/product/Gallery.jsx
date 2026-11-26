import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Gallery({ images, name, index = 0, onIndex }) {
  const [open, setOpen] = useState(false);
  const startX = useRef(0);
  const safe = images.length ? ((index % images.length) + images.length) % images.length : 0;
  const current = images[safe] || images[0];

  function go(next) {
    onIndex?.(next);
  }

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") go((safe + 1) % images.length);
      if (event.key === "ArrowLeft") go((safe - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length, safe]);

  function shift(direction) {
    go((safe + direction + images.length) % images.length);
  }

  return (
    <div>
      <div
        className="relative overflow-hidden bg-goldsoft/30"
        onTouchStart={(event) => {
          startX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const delta = event.changedTouches[0].clientX - startX.current;
          if (delta < -40) shift(1);
          if (delta > 40) shift(-1);
        }}
      >
        <button type="button" className="block w-full" onClick={() => setOpen(true)} aria-label={`Enlarge ${name}`}>
          <img src={current} alt={name} className="mx-auto max-h-[78vh] w-full object-contain" />
        </button>
        {images.length > 1 ? (
          <>
            <button type="button" aria-label="Previous image" onClick={() => shift(-1)} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory/85 text-burgundy">
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Next image" onClick={() => shift(1)} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory/85 text-burgundy">
              <ChevronRight size={18} />
            </button>
          </>
        ) : null}
      </div>
      {images.length > 1 ? (
        <div className="mt-3 flex gap-2">
          {images.map((image, imageIndex) => (
            <button
              key={image}
              type="button"
              aria-label={`View image ${imageIndex + 1}`}
              onClick={() => go(imageIndex)}
              className={`h-20 w-16 overflow-hidden border ${imageIndex === safe ? "border-burgundy" : "border-transparent"}`}
            >
              <img src={image} alt="" className="h-full w-full object-contain bg-goldsoft/20" />
            </button>
          ))}
        </div>
      ) : null}

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-wine/92 p-4" role="dialog" aria-modal="true" aria-label={`${name} enlarged`}>
          <button type="button" className="absolute right-4 top-4 text-ivory" aria-label="Close image" onClick={() => setOpen(false)}>
            <X />
          </button>
          <img src={current} alt={name} className="max-h-[88vh] max-w-full object-contain" />
        </div>
      ) : null}
    </div>
  );
}
