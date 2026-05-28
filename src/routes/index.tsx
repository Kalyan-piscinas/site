import { createFileRoute } from "@tanstack/react-router";
import { useState, lazy, Suspense } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { IntroPortal } from "@/components/IntroPortal";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { WhatsappFab } from "@/components/WhatsappFab";
import { TornadoBackdrop } from "@/components/TornadoBackdrop";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ProductsScroll } from "@/components/ProductsScroll";
import { ServicesShowcase } from "@/components/ServicesShowcase";


const PoolScene = lazy(() =>
  import("@/components/PoolScene").then((m) => ({ default: m.PoolScene })),
);
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kalyan Piscinas — Limpeza profissional em Bauru-SP" },
      {
        name: "description",
        content:
          "Limpeza e manutenção profissional de piscinas em Bauru-SP. Água cristalina, segura e sem preocupação. Orçamentos: (14) 99835-4936.",
      },
      { property: "og:title", content: "Kalyan Piscinas — Bauru-SP" },
      {
        property: "og:description",
        content: "Limpeza e manutenção profissional de piscinas. Bauru-SP e região.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="relative bg-[#031119] text-white">
      <ClientOnly>
        <SmoothScroll />
      </ClientOnly>
      <ClientOnly>
        <TornadoBackdrop />
      </ClientOnly>
      {!entered && <IntroPortal onEnter={() => setEntered(true)} />}

      {/* Hero */}
      <section className="relative h-screen w-full overflow-hidden">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            <PoolScene />
          </Suspense>
        </ClientOnly>

        <div className="absolute inset-0 bg-gradient-to-b from-black/8 via-transparent to-black/46 pointer-events-none" />


        <header className="absolute top-0 left-0 right-0 z-20 px-5 py-4 flex justify-between items-center">
          <div className="text-[9px] uppercase tracking-[0.36em] text-white/80">
            Kalyan<span className="text-cyan-300"> · </span>Piscinas
          </div>
          <a
            href="#contato"
            className="text-[9px] uppercase tracking-[0.4em] text-white/70 hover:text-cyan-300 transition"
          >
            Orçamento
          </a>
        </header>

        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end px-6 pb-28 text-center sm:pb-16">
          <p className="text-[8px] uppercase tracking-[0.44em] text-cyan-300/80 mb-3">
            Bauru-SP • Limpeza profissional
          </p>
          <h1 className="text-xl md:text-3xl font-extralight leading-[1.12] max-w-2xl">
            Está na hora de <span className="italic text-cyan-300">mudar a paisagem</span>
            <br />
            da sua piscina.
          </h1>
          <p className="mt-3 text-xs text-white/68 max-w-sm">
            Manutenção, tratamento de água e limpeza completa.
            Sua piscina cristalina o ano inteiro.
          </p>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-[8px] uppercase tracking-[0.4em] text-white/40">
              role para baixo
            </span>
            <div className="h-8 w-[1px] bg-gradient-to-b from-cyan-300 to-transparent animate-pulse" />
          </div>
        </div>
      </section>

      {/* Products sticky scroll */}
      <ClientOnly>
        <ProductsScroll />
      </ClientOnly>

      <ServicesShowcase />

      {/* Gallery */}
      <Gallery />

      {/* Contact */}
      <Contact />

      <WhatsappFab />
    </main>
  );
}
