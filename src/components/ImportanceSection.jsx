export default function ImportanceSection() {
  return (
    <section
      id="importancia"
      className="bg-white/50 md:px-0"
    >
      <div className="mx-auto grid max-w-6xl items-stretch md:grid-cols-2">
        {/* Image half */}
        <div className="relative min-h-[22rem] overflow-hidden md:min-h-[30rem]">
          <img
            src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=900&q=80"
            alt="Persona participando en un círculo de conversación de apoyo emocional"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Text half */}
        <div className="flex flex-col justify-center px-6 py-16 md:px-14 md:py-0">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
            ¿Por qué es importante?
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Sentirse escuchado cambia la forma en que llevamos nuestras
            emociones.
          </h2>
          <p className="mt-5 font-body leading-relaxed text-ink/75">
            Muchas personas cargan sus preocupaciones en silencio por miedo
            al juicio o por no saber a quién acudir. Contar con espacios
            seguros para hablar reduce el estigma, previene crisis mayores y
            recuerda algo simple: pedir ayuda es un acto de valentía, no de
            debilidad.
          </p>
          <ul className="mt-6 space-y-3 font-body text-sm text-ink/75">
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sage" />
              Reduce el aislamiento y normaliza hablar de lo que sentimos.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sage" />
              Facilita identificar cuándo se necesita apoyo profesional.
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-sage" />
              Fortalece los vínculos comunitarios de cuidado mutuo.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
