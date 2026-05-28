import { useEffect, useRef, useState } from "react";

const SERVICES = [
  "Limpeza completa",
  "Retirada de folhas, insetos e sujeiras da superficie",
  "Aspiracao e escovacao",
  "Tratamento de agua com cloro, pH e bicarbonato",
  "Verificacao da qualidade da agua e das bombas",
  "Organizacao do entorno da piscina apos limpeza",
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function ServicesShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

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
      className="relative h-[170vh]"
      aria-label="Servicos de limpeza"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.18),transparent_64%)]" />
        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <p className="text-[10px] uppercase tracking-[0.54em] text-cyan-200/80">
            Servicos inclusos
          </p>
          <h2
            className="service-title mt-4 text-3xl font-black uppercase leading-[0.98] text-[#0ea5e9] md:text-6xl"
            style={{
              transform: `translateY(${(1 - clamp01(progress / 0.28)) * 36}px)`,
              opacity: clamp01(progress / 0.22),
            }}
          >
            Limpeza e manutencao
            <br />
            de piscinas
          </h2>

          <div className="mt-9 grid gap-3 md:grid-cols-2">
            {SERVICES.map((service, i) => {
              const start = 0.16 + i * 0.09;
              const itemProgress = clamp01((progress - start) / 0.16);
              return (
                <div
                  key={service}
                  className="service-item rounded-md border border-cyan-300/18 bg-black/22 px-4 py-3 text-left backdrop-blur-md"
                  style={{
                    opacity: itemProgress,
                    transform: `translateY(${(1 - itemProgress) * 34}px)`,
                  }}
                >
                  <span className="mr-3 text-cyan-200">✓</span>
                  {service}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .service-title,
        .service-item {
          text-shadow:
            -1px -1px 0 rgba(0,0,0,0.9),
            1px -1px 0 rgba(0,0,0,0.9),
            -1px 1px 0 rgba(0,0,0,0.9),
            1px 1px 0 rgba(0,0,0,0.9),
            0 0 18px rgba(14,165,233,0.72),
            0 0 38px rgba(34,211,238,0.38);
        }

        .service-item {
          color: #38bdf8;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: opacity 120ms linear, transform 120ms linear;
        }

        @media (max-width: 700px) {
          .service-item {
            font-size: 0.72rem;
            letter-spacing: 0.04em;
            backdrop-filter: blur(4px);
          }
        }
      `}</style>
    </section>
  );
}
