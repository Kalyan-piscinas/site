import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import waterTexture from "@/assets/water-tornado-reference.jpg";
import poolBackdrop from "@/assets/pool-finished.jpg";

const EDGE_PARTICLE_COUNT = 52;
const FALL_DROP_COUNT = 58;
const MOBILE_EDGE_PARTICLE_COUNT = 18;
const MOBILE_FALL_DROP_COUNT = 26;

function edgeParticleStyle(i: number): CSSProperties {
  const side = i % 4;
  const spread = (i * 37) % 100;
  const size = 2 + ((i * 11) % 7);
  const delay = -((i * 17) % 70) / 10;
  const duration = 5.5 + ((i * 13) % 42) / 10;
  const depth = 8 + ((i * 19) % 44);

  const style = {
    width: `${size}px`,
    height: `${size}px`,
    animationDelay: `${delay}s`,
    animationDuration: `${duration}s`,
    "--edge-drift": `${depth}px`,
    "--edge-drift-y": `${depth * -0.7}px`,
  } as CSSProperties;

  if (side === 0) return { ...style, left: "0.6rem", top: `${spread}%` };
  if (side === 1) return { ...style, right: "0.6rem", top: `${spread}%` };
  if (side === 2) return { ...style, top: "0.6rem", left: `${spread}%` };
  return { ...style, bottom: "0.6rem", left: `${spread}%` };
}

function fallDropStyle(i: number): CSSProperties {
  const x = 8 + ((i * 29) % 84);
  const size = 2 + ((i * 7) % 8);
  const opacity = 0.24 + ((i * 13) % 45) / 100;
  const duration = 2.2 + ((i * 17) % 44) / 10;
  const drift = -26 + ((i * 31) % 52);

  return {
    left: `${x}%`,
    top: `${-18 - ((i * 11) % 86)}%`,
    width: `${size}px`,
    height: `${size * 1.8}px`,
    opacity,
    animationDelay: `${-((i * 19) % 80) / 10}s`,
    animationDuration: `${duration}s`,
    "--drop-drift": `${drift}px`,
  } as CSSProperties;
}

export function TornadoBackdrop() {
  const stageRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const boost = useRef(0);
  const flow = useRef(0);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const onChange = () => setIsMobile(query.matches);
    onChange();
    if (query.addEventListener) query.addEventListener("change", onChange);
    else query.addListener(onChange);
    return () => {
      if (query.removeEventListener) query.removeEventListener("change", onChange);
      else query.removeListener(onChange);
    };
  }, []);

  const edgeParticles = useMemo(
    () =>
      Array.from(
        { length: isMobile ? MOBILE_EDGE_PARTICLE_COUNT : EDGE_PARTICLE_COUNT },
        (_, i) => edgeParticleStyle(i),
      ),
    [isMobile],
  );
  const fallDrops = useMemo(
    () =>
      Array.from(
        { length: isMobile ? MOBILE_FALL_DROP_COUNT : FALL_DROP_COUNT },
        (_, i) => fallDropStyle(i),
      ),
    [isMobile],
  );

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY.current);
      lastScrollY.current = window.scrollY;
      boost.current = Math.min(boost.current + dy * (isMobile ? 0.0016 : 0.003), 1.1);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    let raf = 0;
    let lastFrame = 0;
    const tick = (time = 0) => {
      if (isMobile && time - lastFrame < 33) {
        raf = requestAnimationFrame(tick);
        return;
      }
      lastFrame = time;

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      boost.current *= isMobile ? 0.86 : 0.92;

      const speed = isMobile
        ? 0.58 + progress * 0.46 + boost.current * 1.5
        : 0.92 + progress * 0.88 + boost.current * 3.6;
      flow.current = (flow.current + speed * (isMobile ? 2.4 : 3.8)) % 1800;

      if (stageRef.current) {
        stageRef.current.style.setProperty("--fall-flow", `${flow.current}px`);
        stageRef.current.style.setProperty("--fall-flow-slow", `${flow.current * 0.42}px`);
        stageRef.current.style.setProperty("--fall-flow-up", `${flow.current * -1}px`);
        stageRef.current.style.setProperty("--fall-flow-slow-up", `${flow.current * -0.42}px`);
        stageRef.current.style.setProperty("--fall-flow-mid-up", `${flow.current * -0.55}px`);
        const wave = Math.sin(flow.current * 0.015) * 10;
        stageRef.current.style.setProperty("--fall-wave", `${wave}px`);
        stageRef.current.style.setProperty("--fall-wave-alt", `${wave * -0.7}px`);
        stageRef.current.style.setProperty("--fall-wave-soft", `${wave * 0.45}px`);
        stageRef.current.style.setProperty("--fall-glow", `${0.34 + boost.current * 0.16}`);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [isMobile]);

  return (
    <div
      ref={stageRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute -inset-8"
        style={{
          backgroundImage: `url(${poolBackdrop})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(12px) brightness(0.42) saturate(1.28)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#03121a]/80 via-[#061b22]/58 to-[#02070a]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(125,211,252,0.13),transparent_58%)]" />

      <div className="edge-water-particles">
        {edgeParticles.map((style, i) => (
          <span key={i} className="edge-water-dot" style={style} />
        ))}
      </div>

      <div className="waterfall-stage">
        <div className="waterfall-glow" />
        <div className="waterfall-stream">
          <div
            className="waterfall-texture"
            style={{ backgroundImage: `url(${waterTexture})` }}
          />
          <div className="waterfall-ribbon waterfall-ribbon-a" />
          <div className="waterfall-ribbon waterfall-ribbon-b" />
          <div className="waterfall-ribbon waterfall-ribbon-c" />
          <div className="waterfall-sheen" />
          <div className="waterfall-drops">
            {fallDrops.map((style, i) => (
              <span key={i} className="fall-drop" style={style} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .waterfall-stage {
          --fall-flow: 0px;
          --fall-flow-slow: 0px;
          --fall-flow-up: 0px;
          --fall-flow-slow-up: 0px;
          --fall-flow-mid-up: 0px;
          --fall-wave: 0px;
          --fall-wave-alt: 0px;
          --fall-wave-soft: 0px;
          --fall-glow: 0.34;
          position: absolute;
          left: 50%;
          top: 50%;
          width: clamp(190px, 24vw, 360px);
          height: 134vh;
          transform: translate(-50%, -50%);
          opacity: 0.64;
        }

        .waterfall-glow,
        .waterfall-stream {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .waterfall-glow {
          width: 135%;
          height: 100%;
          border-radius: 40% 60% 48% 52% / 8% 8% 92% 92%;
          background:
            radial-gradient(ellipse at 50% 38%, rgba(224,242,254,0.28), transparent 24%),
            radial-gradient(ellipse, rgba(34, 211, 238, var(--fall-glow)), transparent 68%);
          filter: blur(34px);
        }

        .waterfall-stream {
          width: 86%;
          height: 100%;
          overflow: hidden;
          border-radius: 38% 62% 44% 56% / 6% 7% 93% 94%;
          clip-path: polygon(
            16% 0%, 86% 0%, 80% 13%, 88% 25%, 76% 40%, 84% 55%,
            75% 72%, 83% 100%, 20% 100%, 27% 72%, 16% 55%,
            25% 40%, 12% 25%, 22% 13%
          );
          background:
            linear-gradient(90deg, transparent 0 8%, rgba(240,249,255,0.54) 32%, rgba(186,230,253,0.28) 54%, transparent 94%),
            linear-gradient(180deg, rgba(224,242,254,0.45), rgba(56,189,248,0.28), rgba(14,116,144,0.2));
          box-shadow:
            inset 0 0 34px rgba(255, 255, 255, 0.28),
            inset 0 0 72px rgba(14, 165, 233, 0.35),
            0 0 30px rgba(56, 189, 248, 0.22);
        }

        .waterfall-stream::before,
        .waterfall-stream::after {
          content: "";
          position: absolute;
          inset: -18% -64%;
          background:
            repeating-linear-gradient(
              172deg,
              transparent 0 22px,
              rgba(240, 249, 255, 0.42) 23px 25px,
              transparent 26px 54px,
              rgba(125, 211, 252, 0.22) 55px 59px
            );
          background-position: 50% var(--fall-flow);
          mix-blend-mode: screen;
          filter: blur(0.4px);
          opacity: 0.72;
        }

        .waterfall-stream::after {
          background:
            repeating-linear-gradient(
              8deg,
              transparent 0 30px,
              rgba(255, 255, 255, 0.3) 31px 33px,
              transparent 34px 62px
            );
          background-position: 50% var(--fall-flow-slow);
          opacity: 0.46;
          filter: blur(1.2px);
        }

        .waterfall-texture {
          position: absolute;
          inset: -12% -70%;
          background-size: auto 32%;
          background-repeat: repeat-y;
          background-position: 50% var(--fall-flow);
          mix-blend-mode: screen;
          opacity: 0.22;
          filter: contrast(1.32) saturate(1.3) blur(0.8px);
        }

        .waterfall-ribbon {
          position: absolute;
          top: -18%;
          bottom: -18%;
          width: 34%;
          border-radius: 999px;
          background: linear-gradient(180deg, transparent, rgba(255,255,255,0.34), transparent);
          filter: blur(2px);
          mix-blend-mode: screen;
          opacity: 0.5;
        }

        .waterfall-ribbon-a {
          left: 18%;
          transform: translateY(var(--fall-flow-up)) translateX(var(--fall-wave)) rotate(4deg);
        }

        .waterfall-ribbon-b {
          left: 45%;
          width: 24%;
          transform: translateY(var(--fall-flow-slow-up)) translateX(var(--fall-wave-alt)) rotate(-5deg);
          opacity: 0.42;
        }

        .waterfall-ribbon-c {
          right: 13%;
          width: 18%;
          transform: translateY(var(--fall-flow-mid-up)) translateX(var(--fall-wave-soft)) rotate(7deg);
          opacity: 0.36;
        }

        .waterfall-sheen {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse at 50% 22%, rgba(255,255,255,0.42), transparent 22%),
            radial-gradient(ellipse at 48% 64%, rgba(186,230,253,0.24), transparent 24%);
          mix-blend-mode: screen;
          animation: waterSheen 5.8s ease-in-out infinite;
        }

        .waterfall-drops {
          position: absolute;
          inset: -6% -28%;
          overflow: hidden;
        }

        .fall-drop {
          position: absolute;
          display: block;
          border-radius: 999px;
          background: rgba(240, 249, 255, 0.84);
          box-shadow: 0 0 10px rgba(125, 211, 252, 0.72);
          filter: blur(0.25px);
          animation: fallDrop linear infinite;
        }

        .edge-water-particles {
          position: absolute;
          inset: 0;
        }

        .edge-water-dot {
          position: absolute;
          display: block;
          border-radius: 999px;
          background: rgba(219, 234, 254, 0.72);
          box-shadow: 0 0 12px rgba(125, 211, 252, 0.75);
          filter: blur(0.4px);
          opacity: 0;
          animation: edgeWaterFloat ease-in-out infinite;
        }

        @keyframes fallDrop {
          0% {
            transform: translate3d(0, -18vh, 0) scale(0.7);
            opacity: 0;
          }
          12% { opacity: 0.82; }
          100% {
            transform: translate3d(var(--drop-drift), 150vh, 0) scale(1.15);
            opacity: 0;
          }
        }

        @keyframes edgeWaterFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(0.65);
            opacity: 0;
          }
          22% { opacity: 0.7; }
          54% {
            transform: translate3d(var(--edge-drift), var(--edge-drift-y), 0) scale(1);
            opacity: 0.9;
          }
          82% { opacity: 0.22; }
        }

        @keyframes waterSheen {
          0%, 100% { opacity: 0.4; transform: translateY(-4%); }
          50% { opacity: 0.74; transform: translateY(6%); }
        }

        @media (max-width: 700px) {
          .edge-water-particles {
            opacity: 0.5;
          }

          .waterfall-stage {
            width: clamp(148px, 42vw, 220px);
            height: 128vh;
            opacity: 0.46;
          }

          .waterfall-stream {
            width: 86%;
            box-shadow:
              inset 0 0 22px rgba(255, 255, 255, 0.2),
              inset 0 0 42px rgba(14, 165, 233, 0.26);
          }

          .waterfall-glow {
            filter: blur(22px);
          }

          .waterfall-texture {
            opacity: 0.12;
            filter: saturate(1.1);
          }

          .waterfall-stream::before,
          .waterfall-stream::after,
          .waterfall-ribbon {
            opacity: 0.34;
          }

          .fall-drop {
            box-shadow: 0 0 5px rgba(125, 211, 252, 0.42);
          }
        }
      `}</style>
    </div>
  );
}
