import { useMemo, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import type { CSSProperties } from "react";
import poolHero from "@/assets/pool-1.jpg";

export function IntroPortal({ onEnter }: { onEnter: () => void }) {
  const [exiting, setExiting] = useState(false);
  const [clickPoint, setClickPoint] = useState({ x: 50, y: 50 });
  const enteringRef = useRef(false);
  const glassDrops = useMemo(() => Array.from({ length: 46 }), []);
  const mistParticles = useMemo(() => Array.from({ length: 24 }), []);
  const ripples = useMemo(() => Array.from({ length: 3 }), []);

  const handleEnter = (event?: PointerEvent<HTMLDivElement> | MouseEvent<HTMLDivElement>) => {
    if (enteringRef.current) return;
    if (event) {
      setClickPoint({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    }
    enteringRef.current = true;
    setExiting(true);
    setTimeout(onEnter, 1650);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleEnter}
      onPointerDown={handleEnter}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") handleEnter();
      }}
      className={`intro-portal fixed inset-0 z-[100] cursor-pointer overflow-hidden bg-black transition-opacity duration-500 ${
        exiting ? "intro-exiting opacity-0" : "opacity-100"
      }`}
      style={{ transitionDelay: exiting ? "1180ms" : "0ms" }}
    >
      <div
        className="intro-pool-bg absolute -inset-10"
        style={{
          backgroundImage: `url(${poolHero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#02090d]/64 via-[#06303a]/24 to-[#02090d]/72" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(103,232,249,0.18),transparent_58%)]" />

      <div className="wet-glass absolute inset-0">
        {glassDrops.map((_, i) => (
          <span
            key={i}
            className="glass-drop"
            style={
              {
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                width: `${2 + ((i * 7) % 7)}px`,
                height: `${10 + ((i * 11) % 38)}px`,
                animationDelay: `${-((i * 17) % 80) / 10}s`,
                animationDuration: `${4.2 + ((i * 13) % 52) / 10}s`,
                opacity: 0.22 + ((i * 19) % 48) / 100,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="intro-mist-layer pointer-events-none absolute inset-0">
        {mistParticles.map((_, i) => (
          <span
            key={i}
            className="intro-mist-particle"
            style={
              {
                width: `${2 + ((i * 7) % 5)}px`,
                height: `${2 + ((i * 7) % 5)}px`,
                left: `${(i * 29) % 100}%`,
                top: `${(i * 43) % 100}%`,
                animationDelay: `${-((i * 11) % 50) / 10}s`,
                animationDuration: `${4.5 + ((i * 13) % 45) / 10}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div
        className="click-ripple-layer pointer-events-none absolute inset-0"
        style={{ "--click-x": `${clickPoint.x}%`, "--click-y": `${clickPoint.y}%` } as CSSProperties}
      >
        {ripples.map((_, i) => (
          <span
            key={i}
            className="click-water-ring"
            style={
              {
                animationDelay: `${i * 110}ms`,
                "--ring-size": `${86 + i * 54}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="water-curtain pointer-events-none absolute inset-x-0 -top-[120%] h-[130%]" />

      <div
        className={`intro-copy absolute inset-x-0 top-1/2 mx-auto flex max-w-4xl -translate-y-1/2 flex-col items-center px-6 text-center transition-opacity duration-500 ${
          exiting ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="intro-glass-mark mb-8 h-20 w-20 rounded-full" />
        <p className="intro-main-copy text-base font-light uppercase leading-relaxed tracking-[0.42em] md:text-2xl md:tracking-[0.58em]">
          toque pra conhecer nosso trabalho!
        </p>
        <p className="mt-5 text-[11px] uppercase tracking-[0.44em] text-cyan-100/82">
          Kalyan Piscinas • Bauru-SP
        </p>
      </div>

      <style>{`
        .intro-exiting {
          pointer-events: none;
        }

        .intro-pool-bg {
          filter: blur(15px) brightness(0.72) saturate(1.36);
          transform: scale(1.08);
          animation: introWaterDrift 10s ease-in-out infinite alternate;
        }

        .wet-glass {
          backdrop-filter: blur(7px);
          background:
            linear-gradient(115deg, rgba(255,255,255,0.12), transparent 22%, rgba(255,255,255,0.06) 46%, transparent 72%),
            radial-gradient(ellipse at 50% 50%, rgba(240,249,255,0.08), transparent 62%);
          box-shadow: inset 0 0 80px rgba(240,249,255,0.08);
        }

        .wet-glass::before,
        .wet-glass::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            repeating-linear-gradient(96deg, transparent 0 42px, rgba(255,255,255,0.08) 43px 45px, transparent 46px 96px),
            repeating-linear-gradient(178deg, transparent 0 76px, rgba(125,211,252,0.05) 77px 79px, transparent 80px 150px);
          opacity: 0.52;
        }

        .wet-glass::after {
          background:
            radial-gradient(circle, rgba(255,255,255,0.38) 0 1px, transparent 2px),
            radial-gradient(circle, rgba(186,230,253,0.22) 0 1px, transparent 3px);
          background-size: 44px 36px, 82px 58px;
          animation: glassMistDrift 8s linear infinite;
          opacity: 0.45;
        }

        .glass-drop {
          position: absolute;
          display: block;
          border-radius: 999px;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.8), rgba(186,230,253,0.3) 46%, rgba(255,255,255,0.12));
          box-shadow:
            inset 0 1px 2px rgba(255,255,255,0.74),
            0 0 10px rgba(125,211,252,0.25);
          filter: blur(0.15px);
          animation: glassDropSlide linear infinite;
        }

        .intro-mist-particle {
          position: absolute;
          display: block;
          border-radius: 999px;
          background: rgba(240, 249, 255, 0.68);
          box-shadow: 0 0 9px rgba(186, 230, 253, 0.72);
          filter: blur(0.45px);
          opacity: 0;
          animation: introMist ease-in-out infinite;
        }

        .intro-glass-mark {
          border: 1px solid rgba(224,242,254,0.48);
          background:
            radial-gradient(circle at 35% 25%, rgba(255,255,255,0.72), transparent 20%),
            radial-gradient(circle at 50% 58%, rgba(34,211,238,0.16), transparent 56%);
          box-shadow:
            inset 0 0 20px rgba(255,255,255,0.16),
            0 0 28px rgba(103,232,249,0.32);
          animation: glassMarkPulse 3.4s ease-in-out infinite;
        }

        .intro-main-copy {
          color: rgb(165, 243, 252);
          text-shadow:
            0 0 8px rgba(103, 232, 249, 0.95),
            0 0 22px rgba(14, 165, 233, 0.66),
            0 0 42px rgba(56, 189, 248, 0.36);
        }

        .click-water-ring {
          position: absolute;
          left: var(--click-x);
          top: var(--click-y);
          width: var(--ring-size);
          height: var(--ring-size);
          border: 1px solid rgba(240, 249, 255, 0.9);
          border-radius: 50%;
          transform: translate(-50%, -50%) scale(0.1);
          opacity: 0;
          box-shadow: 0 0 18px rgba(125, 211, 252, 0.7);
        }

        .intro-exiting .click-water-ring {
          animation: clickWaterRing 850ms ease-out forwards;
        }

        .water-curtain {
          background:
            linear-gradient(90deg, transparent 0 8%, rgba(240,249,255,0.7) 30%, rgba(125,211,252,0.38) 52%, transparent 94%),
            repeating-linear-gradient(94deg, transparent 0 26px, rgba(255,255,255,0.36) 27px 29px, transparent 30px 64px);
          filter: blur(0.8px);
          opacity: 0;
          box-shadow: 0 28px 70px rgba(14,165,233,0.34);
        }

        .intro-exiting .water-curtain {
          animation: curtainReveal 1.35s cubic-bezier(.74, 0, .2, 1) forwards;
        }

        .intro-exiting .wet-glass,
        .intro-exiting .intro-mist-layer,
        .intro-exiting .intro-copy {
          animation: glassFade 1.05s cubic-bezier(.74, 0, .2, 1) forwards;
        }

        .intro-exiting .intro-pool-bg {
          animation: backgroundReveal 1.35s cubic-bezier(.74, 0, .2, 1) forwards;
        }

        @keyframes introWaterDrift {
          0% { transform: scale(1.08) translate3d(-0.8%, -0.8%, 0); }
          100% { transform: scale(1.12) translate3d(0.8%, 0.8%, 0); }
        }

        @keyframes glassMistDrift {
          0% { background-position: 0 0, 0 0; }
          100% { background-position: 120px 80px, -80px 120px; }
        }

        @keyframes glassDropSlide {
          0% { transform: translateY(-18px); }
          100% { transform: translateY(120px); }
        }

        @keyframes introMist {
          0%, 100% { transform: translateY(18px) translateX(-8px); opacity: 0; }
          38% { opacity: 0.38; }
          58% { transform: translateY(-24px) translateX(14px); opacity: 0.58; }
        }

        @keyframes glassMarkPulse {
          0%, 100% { transform: scale(1); opacity: 0.82; }
          50% { transform: scale(1.05); opacity: 1; }
        }

        @keyframes clickWaterRing {
          0% { opacity: 0.98; transform: translate(-50%, -50%) scale(0.08); filter: blur(0); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(1.7); filter: blur(2px); }
        }

        @keyframes curtainReveal {
          0% { transform: translateY(0); opacity: 0; }
          16% { opacity: 0.9; }
          100% { transform: translateY(190%); opacity: 0.28; }
        }

        @keyframes glassFade {
          0% { opacity: 1; filter: blur(0); }
          100% { opacity: 0; filter: blur(8px); }
        }

        @keyframes backgroundReveal {
          0% { opacity: 1; filter: blur(15px) brightness(0.72) saturate(1.36); }
          100% { opacity: 0; filter: blur(24px) brightness(0.9) saturate(1.5); }
        }

        @media (max-width: 700px) {
          .intro-pool-bg {
            filter: blur(10px) brightness(0.68) saturate(1.22);
          }

          .wet-glass {
            backdrop-filter: blur(3px);
            box-shadow: inset 0 0 42px rgba(240,249,255,0.06);
          }

          .wet-glass::before {
            opacity: 0.34;
          }

          .wet-glass::after {
            animation: none;
            opacity: 0.28;
          }

          .glass-drop:nth-child(n+31),
          .intro-mist-particle:nth-child(n+15) {
            display: none;
          }

          .intro-main-copy {
            text-shadow:
              0 0 7px rgba(103, 232, 249, 0.76),
              0 0 20px rgba(14, 165, 233, 0.42);
          }
        }
      `}</style>
    </div>
  );
}
