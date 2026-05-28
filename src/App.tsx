import { lazy, Suspense, useEffect, useState } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { Contact } from "@/components/Contact";
import { Gallery } from "@/components/Gallery";
import { IntroPortal } from "@/components/IntroPortal";
import { ProductsScroll } from "@/components/ProductsScroll";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TornadoBackdrop } from "@/components/TornadoBackdrop";
import { WhatsappFab } from "@/components/WhatsappFab";

const PoolScene = lazy(() =>
  import("@/components/PoolScene").then((m) => ({ default: m.PoolScene })),
);

export function App() {
  const [entered, setEntered] = useState(false);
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

  return (
    <main className="relative bg-[#031119] text-white">
      <ClientOnly>
        <SmoothScroll />
      </ClientOnly>
      <ClientOnly>
        <TornadoBackdrop />
      </ClientOnly>
      {!entered && <IntroPortal onEnter={() => setEntered(true)} />}

      <section className="relative h-screen w-full overflow-hidden">
        <ClientOnly fallback={null}>
          <Suspense
            fallback={
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.2),transparent_62%)]" />
            }
          >
            {(!isMobile || entered) && <PoolScene />}
          </Suspense>
        </ClientOnly>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/8 via-transparent to-black/46" />

        <header className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-5 py-4">
          <div className="text-[9px] uppercase tracking-[0.36em] text-white/80">
            Kalyan<span className="text-cyan-300"> - </span>Piscinas
          </div>
          <a
            href="#contato"
            className="text-[9px] uppercase tracking-[0.4em] text-white/70 transition hover:text-cyan-300"
          >
            Orcamento
          </a>
        </header>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end px-6 pb-28 text-center sm:pb-16">
          <p className="mb-3 text-[8px] uppercase tracking-[0.44em] text-cyan-300/80">
            Bauru-SP - Limpeza profissional
          </p>
          <h1 className="max-w-2xl text-xl font-extralight leading-[1.12] md:text-3xl">
            Esta na hora de <span className="italic text-cyan-300">mudar a paisagem</span>
            <br />
            da sua piscina.
          </h1>
          <p className="mt-3 max-w-sm text-xs text-white/68">
            Manutencao, tratamento de agua e limpeza completa.
            Sua piscina cristalina o ano inteiro.
          </p>

          <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
            <span className="text-[8px] uppercase tracking-[0.4em] text-white/40">
              role para baixo
            </span>
            <div className="h-8 w-px animate-pulse bg-gradient-to-b from-cyan-300 to-transparent" />
          </div>
        </div>
      </section>

      <ClientOnly>
        <ProductsScroll />
      </ClientOnly>

      <ServicesShowcase />
      <Gallery />
      <Contact />
      <WhatsappFab />
    </main>
  );
}
