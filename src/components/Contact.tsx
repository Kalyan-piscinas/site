export function Contact() {
  const phone = "5514998354936";
  const display = "(14) 99835-4936";
  return (
    <section
      className="relative bg-gradient-to-b from-transparent to-black/60 py-24 px-6"
      id="contato"
    >

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-cyan-300/70">
          Bauru e região • Segunda a sábado
        </p>
        <h2 className="mt-4 text-2xl md:text-4xl font-light text-white leading-tight">
          Água limpa, segura<br />e sem preocupação.
        </h2>
        <p className="mt-6 text-sm md:text-base text-white/60 max-w-xl mx-auto">
          Especialista em manutenção e limpeza profissional de piscinas.
          Orçamentos personalizados via mensagem.
        </p>

        <div className="mt-10 inline-flex flex-col items-center gap-3 rounded-lg border border-cyan-400/18 bg-black/20 backdrop-blur-xl px-7 md:px-12 py-8">
          <p className="text-[10px] uppercase tracking-[0.4em] text-cyan-300/70">Kalyan</p>
          <div className="text-2xl md:text-3xl font-light text-white tracking-tight">
            {display}
          </div>
          <div className="flex flex-wrap gap-3 mt-2 justify-center">
            <a
              href={`https://wa.me/${phone}?text=Ol%C3%A1%20Kalyan%2C%20gostaria%20de%20um%20or%C3%A7amento%20para%20limpeza%20de%20piscina.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-medium text-[#04111f] hover:bg-cyan-300 transition"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Falar no WhatsApp
            </a>
            <a
              href="https://instagram.com/kalyanpiscinas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-light text-white hover:bg-white/5 transition"
            >
              @kalyanpiscinas
            </a>
          </div>
          <p className="text-xs text-white/40 mt-3">📍 Bauru — SP</p>
        </div>

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
          {[
            ["💦", "Especialista", "em piscinas"],
            ["✨", "Água limpa", "e segura"],
            ["🔧", "Manutenção", "profissional"],
            ["📞", "Orçamento", "sob medida"],
          ].map(([icon, t1, t2]) => (
            <div key={t1} className="rounded-md border border-white/5 bg-black/10 p-3">
              <div className="text-xl">{icon}</div>
              <div className="mt-2 text-[10px] uppercase tracking-widest text-cyan-300/80">{t1}</div>
              <div className="text-xs text-white/70">{t2}</div>
            </div>
          ))}
        </div>

        <footer className="mt-20 text-[10px] uppercase tracking-[0.4em] text-white/30">
          © Kalyan Piscinas — Bauru-SP
        </footer>
      </div>
    </section>
  );
}
