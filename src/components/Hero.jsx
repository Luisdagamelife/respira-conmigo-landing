export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-paper px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-20"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        {/* Text column */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-4 py-1.5 font-body text-xs font-medium uppercase tracking-[0.18em] text-sage-dark">
            Un espacio sin juicios
          </span>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Hablar de lo que sientes también es cuidar de ti.
          </h1>

          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-ink/75 sm:text-lg">
            Respira Conmigo conecta a las personas con espacios de escucha,
            actividades de bienestar y grupos de apoyo. Ningún sentimiento es
            demasiado pequeño ni demasiado grande para compartirlo.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contacto"
              className="rounded-full bg-sage-dark px-7 py-3.5 font-body text-sm font-semibold text-paper shadow-lg shadow-sage-dark/20 transition-transform hover:-translate-y-0.5 hover:bg-ink"
            >
              Quiero pedir información
            </a>
            <a
              href="#recursos"
              className="font-body text-sm font-medium text-ink/70 underline decoration-sage/50 decoration-2 underline-offset-4 transition-colors hover:text-sage-dark"
            >
              Ver recursos disponibles
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 border-t border-ink/10 pt-6">
            <p className="font-display text-3xl text-sage-dark">+1,200</p>
            <p className="max-w-[14rem] font-body text-xs leading-snug text-ink/60">
              personas han encontrado un espacio de escucha a través de
              nuestra red este año.
            </p>
          </div>
        </div>

        {/* Image + breathing signature */}
        <div className="relative flex items-center justify-center">
          <span className="absolute h-72 w-72 rounded-full bg-sage/20 animate-breathe-slow sm:h-80 sm:w-80" />
          <span className="absolute h-56 w-56 rounded-full bg-blush/30 animate-breathe sm:h-64 sm:w-64" />
          <div className="relative aspect-[4/5] w-64 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-ink/20 sm:w-80">
            <img
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80"
              alt="Dos personas conversando con calidez en un espacio de apoyo emocional"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 w-56 -translate-x-1/2 rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-xl backdrop-blur sm:left-auto sm:right-[-1.5rem] sm:translate-x-0">
            <p className="font-display text-sm font-semibold text-ink">
              "Aquí encontré a alguien que solo quería escucharme."
            </p>
            <p className="mt-1 font-body text-xs text-ink/50">
              Testimonio de la comunidad
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
