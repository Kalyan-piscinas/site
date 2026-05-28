import { useEffect, useRef, useState } from "react";
import cloroPng from "@/assets/products/cloro-hidroall.png";
import sulfatoPng from "@/assets/products/sulfato-chepplier.png";
import bicarbonatoPng from "@/assets/products/bicarbonato-bel.png";
import aspiradorPng from "@/assets/products/aspirador-piscina.png";
import raquetePng from "@/assets/products/raquete-limpeza.png";
import escovaPng from "@/assets/products/escova-piscina.png";

type ProductKind = "cloro" | "sulfato" | "bicarbonato" | "aspirador" | "raquete" | "escova";

type Product = {
  kind: ProductKind;
  name: string;
  tagline: string;
  desc: string;
  image?: string;
  imageClass?: string;
};

const PRODUCTS: Product[] = [
  {
    kind: "cloro",
    name: "Cloro",
    tagline: "Desinfecção total",
    desc: "Elimina algas, bactérias e microrganismos. Mantém a água segura para o banho diário.",
    image: cloroPng,
    imageClass: "max-h-[46vh] md:max-h-[52vh]",
  },
  {
    kind: "sulfato",
    name: "Sulfato de Alumínio",
    tagline: "Clareia águas turvas",
    desc: "Agente decantador que aglomera partículas em suspensão, deixando a água cristalina.",
    image: sulfatoPng,
    imageClass: "max-h-[40vh] md:max-h-[46vh]",
  },
  {
    kind: "bicarbonato",
    name: "Bicarbonato de Sódio",
    tagline: "Equilíbrio do pH",
    desc: "Estabiliza a alcalinidade da piscina, evita corrosão e protege os equipamentos.",
    image: bicarbonatoPng,
    imageClass: "max-h-[52vh] md:max-h-[58vh]",
  },
  {
    kind: "aspirador",
    name: "Aspirador de Piscina",
    tagline: "Limpeza do fundo",
    desc: "Remove sedimentos, areia e sujeira acumulada no fundo da piscina com precisão.",
    image: aspiradorPng,
    imageClass: "max-h-[42vh] md:max-h-[48vh]",
  },
  {
    kind: "raquete",
    name: "Raquete de Limpeza",
    tagline: "Superfície impecável",
    desc: "Recolhe folhas, insetos e detritos flutuantes da superfície em segundos.",
    image: raquetePng,
    imageClass: "max-h-[52vh] md:max-h-[62vh]",
  },
  {
    kind: "escova",
    name: "Escova de Piscina",
    tagline: "Paredes e azulejos",
    desc: "Remove algas, manchas e biofilme das paredes, escadas e revestimentos.",
    image: escovaPng,
    imageClass: "max-h-[42vh] md:max-h-[48vh]",
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function ProductVisual({
  product,
  spin,
  local,
}: {
  product: Product;
  spin: number;
  local: number;
}) {
  if (!product.image) return null;

  const settle = clamp01(local / 0.34);
  const exit = local > 0.82 ? clamp01((1 - local) / 0.18) : 1;
  const tilt = Math.sin(spin * 1.4) * 5 * settle;
  const floatY = Math.sin(spin * 1.2) * 8;

  return (
    <div className="product-visual-shell absolute inset-0 flex items-center justify-center px-8">
      <img
        key={product.kind}
        src={product.image}
        alt=""
        className={`product-png select-none object-contain ${product.imageClass ?? "max-h-[50vh]"}`}
        style={{
          opacity: exit,
          transform: `translateY(${(1 - settle) * 22 + floatY}px) rotateY(${tilt}deg) rotateZ(${
            Math.sin(spin) * 1.5
          }deg) scale(${0.9 + settle * 0.1})`,
        }}
      />
    </div>
  );
}

export function ProductsScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const sectionHeight = PRODUCTS.length * 155;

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
      const total = el.offsetHeight - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      setProgress(p);
      setActive(Math.min(PRODUCTS.length - 1, Math.floor(p * PRODUCTS.length)));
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

  const product = PRODUCTS[active];
  const segment = Math.min(PRODUCTS.length - 0.001, progress * PRODUCTS.length);
  const local = segment % 1;
  const translateY = (1 - local) * 54 - 25;
  const spin = local * Math.PI * 2;
  const fade = local < 0.16 ? local / 0.16 : local > 0.82 ? (1 - local) / 0.18 : 1;
  const infoIn = clamp01((local - 0.5) / 0.18);
  const infoOut = local > 0.84 ? clamp01((1 - local) / 0.16) : 1;
  const infoOpacity = infoIn * infoOut;

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${sectionHeight}vh` }}
      aria-label="Produtos utilizados"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(34,211,238,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.08) 1px, transparent 1px)",
              backgroundSize: "76px 76px",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.13),transparent_62%)]" />

        <div className="absolute top-8 left-0 right-0 z-20 flex flex-col items-center text-center px-6">
          <p className="text-[9px] uppercase tracking-[0.45em] text-cyan-300/70">
            Produtos profissionais
          </p>
          <h2 className="mt-2 text-xl md:text-2xl font-light text-white">
            Arsenal de limpeza
          </h2>
        </div>

        <div
          key={product.kind}
          className="absolute inset-0 z-10 transition-opacity"
          style={{
            transform: `translateY(${translateY}vh)`,
            opacity: fade,
          }}
        >
          <ProductVisual product={product} spin={spin} local={local} />
        </div>

        <div
          className="product-info-panel absolute right-3 top-[66%] z-30 w-[min(78vw,250px)] -translate-y-1/2 md:right-12 md:top-1/2 md:w-auto md:max-w-[270px]"
          style={{
            opacity: infoOpacity,
            transform: `translateY(calc(-50% + ${(1 - infoIn) * 18}px))`,
            pointerEvents: infoOpacity > 0.65 ? "auto" : "none",
          }}
        >
          <div
            key={active}
            className="rounded-md border border-cyan-300/24 bg-[#031119]/72 shadow-[0_18px_50px_rgba(0,0,0,0.32)] backdrop-blur-xl p-4 md:p-5"
          >
            <div className="text-[9px] uppercase tracking-[0.35em] text-cyan-300/80">
              0{active + 1} / 0{PRODUCTS.length}
            </div>
            <h3 className="mt-2 text-base md:text-lg font-light text-white">{product.name}</h3>
            <p className="mt-1 text-[10px] text-cyan-300/90 uppercase tracking-widest">
              {product.tagline}
            </p>
            <p className="mt-3 text-xs text-white/68 leading-relaxed">{product.desc}</p>
          </div>
        </div>

        <div className="absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 md:left-8 md:flex">
          {PRODUCTS.map((p, i) => (
            <div key={p.kind} className="flex items-center gap-3">
              <div
                className={`h-[2px] transition-all duration-500 ${
                  i === active ? "w-8 bg-cyan-300" : "w-3 bg-white/18"
                }`}
              />
              <span
                className={`text-[8px] uppercase tracking-[0.26em] transition-colors ${
                  i === active ? "text-white" : "text-white/30"
                }`}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-white/40">
          role para continuar
        </div>
      </div>

      <style>{`
        .product-png {
          width: min(58vw, 560px);
          filter:
            drop-shadow(0 24px 34px rgba(0, 0, 0, 0.36))
            drop-shadow(0 0 22px rgba(125, 211, 252, 0.18));
          transition: filter 0.25s ease;
          will-change: transform, opacity;
        }

        @media (max-width: 700px) {
          .product-visual-shell {
            align-items: flex-start;
            padding-top: 15vh;
            padding-bottom: 42vh;
          }

          .product-png {
            width: min(68vw, 270px);
            max-height: 29vh !important;
            filter: drop-shadow(0 14px 24px rgba(0, 0, 0, 0.34));
          }

          .product-info-panel {
            left: 24px;
            right: 24px;
            top: auto;
            bottom: 86px;
            width: auto;
            max-width: none;
            transform: translateY(0) !important;
          }

          .product-info-panel > div {
            padding: 0.85rem;
            backdrop-filter: blur(6px);
            background: rgba(3, 17, 25, 0.86);
          }
        }
      `}</style>
    </section>
  );
}
