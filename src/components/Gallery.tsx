import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import pool1 from "@/assets/pool-1.jpg";
import poolBA from "@/assets/pool-beforeafter.jpg";
import poolGreen from "@/assets/pool-green.jpg";
import poolCleaning from "@/assets/pool-cleaning.jpg";
import poolMosaic from "@/assets/pool-mosaic.jpg";
import poolFinished from "@/assets/pool-finished.jpg";
import poolPro from "@/assets/pool-pro.jpg";
import poolMosaicGreen from "@/assets/pool-mosaic-green.jpg";

const ITEMS = [
  { src: poolGreen, label: "Antes - agua esverdeada" },
  { src: poolFinished, label: "Depois - cristalina" },
  { src: poolBA, label: "Transformacao completa" },
  { src: poolPro, label: "Limpeza profissional" },
  { src: poolMosaic, label: "Mosaico Floratta" },
  { src: poolMosaicGreen, label: "Acabamento turquesa" },
  { src: poolCleaning, label: "Recanto dos Rodoviarios" },
  { src: pool1, label: "Piscina de fibra" },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const pairs = useMemo(() => {
    const grouped = [];
    for (let i = 0; i < ITEMS.length; i += 2) grouped.push(ITEMS.slice(i, i + 2));
    return grouped;
  }, []);
  const sectionHeight = pairs.length * 155;
  const neonOpacity = clamp01(progress * 8) * clamp01((1 - progress) * 8);

  useEffect(() => {
    let raf = 0;

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateProgress();
      });
    };

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      setProgress(scrolled / total);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${sectionHeight}vh` }}
      aria-label="Trabalhos reais"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden px-4">
        <div
          className="gallery-neon-frame pointer-events-none absolute inset-0 z-30"
          style={{ opacity: neonOpacity }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.18),transparent_68%)]" />

        <div className="absolute left-0 right-0 top-8 z-20 px-6 text-center md:top-10">
          <p className="text-[10px] uppercase tracking-[0.5em] text-cyan-300/70">
            Trabalhos reais
          </p>
          <h2 className="mt-3 text-2xl font-light text-white md:text-4xl">
            Antes & Depois
          </h2>
          <p className="mx-auto mt-3 max-w-md text-xs text-white/55 md:text-sm">
            Duas fotos por vez, acompanhando o seu deslize.
          </p>
        </div>

        <div className="absolute inset-0 z-10">
          {pairs.map((pair, pairIndex) => {
            const phase = progress * pairs.length - pairIndex;
            const enter = clamp01(phase / 0.27);
            const exit = phase > 0.68 ? clamp01((1 - phase) / 0.32) : 1;
            const visibility = clamp01(Math.min(enter, exit));
            const leave = phase > 0.68 ? 1 - exit : 0;
            const lift = (1 - enter) * -10 + leave * 7;
            const pairOpacity = phase < -0.18 || phase > 1.18 ? 0 : visibility;

            return (
              <div
                key={pairIndex}
                className="absolute inset-0 flex items-center justify-center gap-3 md:gap-5"
                style={{
                  opacity: pairOpacity,
                  pointerEvents: visibility > 0.9 ? "auto" : "none",
                }}
              >
                {pair.map((item, itemIndex) => {
                  const fromLeft = itemIndex === 0;
                  const startX = fromLeft ? -112 : 112;
                  const exitX = fromLeft ? -118 : 118;
                  const travelX = (1 - enter) * startX + leave * exitX;
                  const rotate = (1 - visibility) * (fromLeft ? -7 : 7) + leave * (fromLeft ? -5 : 5);
                  const z = pairIndex === Math.floor(progress * pairs.length) ? 2 : 1;

                  return (
                    <figure
                      key={item.label}
                      className="gallery-photo group relative aspect-[3/4] w-[43vw] max-w-[360px] overflow-hidden rounded-md border border-cyan-200/12 bg-black/24 md:w-[34vw]"
                      style={
                        {
                          "--x": `${travelX}vw`,
                          "--y": `${lift}vh`,
                          "--rotate": `${rotate}deg`,
                          "--scale": 0.92 + visibility * 0.08,
                          zIndex: z,
                        } as CSSProperties
                      }
                    >
                      <img
                        src={item.src}
                        alt={item.label}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-transparent" />
                      <figcaption className="absolute bottom-3 left-3 right-3 text-[9px] uppercase tracking-[0.2em] text-white/90 md:text-[10px]">
                        {item.label}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {pairs.map((_, i) => {
            const active = Math.min(pairs.length - 1, Math.floor(progress * pairs.length)) === i;
            return (
              <span
                key={i}
                className={`h-[2px] transition-all duration-300 ${
                  active ? "w-9 bg-cyan-300" : "w-3 bg-white/22"
                }`}
              />
            );
          })}
        </div>
      </div>

      <style>{`
        .gallery-neon-frame {
          --neon-border: rgba(30, 64, 175, 0.95);
          --neon-main: rgba(30, 64, 175, 0.95);
          --neon-soft: rgba(30, 64, 175, 0.44);
          --neon-deep: rgba(15, 23, 42, 0.28);
          box-shadow:
            inset 0 0 0 8px var(--neon-main),
            inset 0 0 0 11px rgba(255, 255, 255, 0.12);
          border: 2px solid var(--neon-border);
          transition: opacity 220ms ease;
          animation: galleryRgbNeon 6.5s linear infinite;
        }

        .gallery-neon-frame::before,
        .gallery-neon-frame::after {
          content: "";
          position: absolute;
          inset: 13px;
          border: 2px solid var(--neon-soft);
          box-shadow: none;
        }

        .gallery-neon-frame::after {
          inset: 0;
          border: 0;
          background:
            linear-gradient(90deg, var(--neon-main) 0 10px, transparent 10px calc(100% - 10px), var(--neon-main) calc(100% - 10px)),
            linear-gradient(180deg, var(--neon-main) 0 10px, transparent 10px calc(100% - 10px), var(--neon-main) calc(100% - 10px));
          filter: none;
          opacity: 0.42;
        }

        @keyframes galleryRgbNeon {
          0% {
            --neon-border: rgba(15, 23, 42, 0.9);
            --neon-main: rgba(30, 64, 175, 0.86);
            --neon-soft: rgba(30, 64, 175, 0.5);
            --neon-deep: rgba(15, 23, 42, 0.42);
          }
          24% {
            --neon-border: rgba(56, 189, 248, 0.84);
            --neon-main: rgba(56, 189, 248, 0.9);
            --neon-soft: rgba(125, 211, 252, 0.52);
            --neon-deep: rgba(14, 165, 233, 0.38);
          }
          48% {
            --neon-border: rgba(34, 211, 238, 0.88);
            --neon-main: rgba(34, 211, 238, 0.92);
            --neon-soft: rgba(103, 232, 249, 0.54);
            --neon-deep: rgba(8, 145, 178, 0.42);
          }
          72% {
            --neon-border: rgba(248, 250, 252, 0.9);
            --neon-main: rgba(255, 255, 255, 0.96);
            --neon-soft: rgba(240, 249, 255, 0.58);
            --neon-deep: rgba(186, 230, 253, 0.34);
          }
          88% {
            --neon-border: rgba(203, 213, 225, 0.86);
            --neon-main: rgba(226, 232, 240, 0.9);
            --neon-soft: rgba(203, 213, 225, 0.55);
            --neon-deep: rgba(148, 163, 184, 0.36);
          }
          100% {
            --neon-border: rgba(15, 23, 42, 0.9);
            --neon-main: rgba(30, 64, 175, 0.86);
            --neon-soft: rgba(30, 64, 175, 0.5);
            --neon-deep: rgba(15, 23, 42, 0.42);
          }
        }

        .gallery-photo {
          height: min(58vh, 560px);
          transform:
            translate3d(var(--x), var(--y), 0)
            rotate(var(--rotate))
            scale(var(--scale));
          box-shadow:
            0 24px 60px rgba(0, 0, 0, 0.4),
            0 0 26px rgba(34, 211, 238, 0.12);
          will-change: transform, opacity;
        }

        .gallery-photo img {
          transform: scale(1.04);
        }

        @media (max-width: 700px) {
          .gallery-neon-frame {
            animation-duration: 9s;
          }

          .gallery-photo {
            height: min(52vh, 470px);
            box-shadow: 0 16px 34px rgba(0, 0, 0, 0.34);
          }
        }
      `}</style>
    </section>
  );
}
