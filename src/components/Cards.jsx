const RESOURCES = [
  {
    title: "Espacios de escucha",
    description:
      "Sesiones individuales, presenciales o en línea, con voluntarios capacitados que te escuchan sin interrumpir ni juzgar, a tu propio ritmo.",
    image:
      "https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=600&q=80",
    tag: "Recurso",
  },
  {
    title: "Actividades de relajación",
    description:
      "Encuentros semanales de respiración consciente, estiramiento suave y meditación guiada para bajar el ritmo y reconectar con el cuerpo.",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
    tag: "Actividad",
  },
  {
    title: "Grupos de apoyo",
    description:
      "Círculos temáticos donde compartir experiencias similares con otras personas, acompañados por un facilitador con formación en salud mental.",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80",
    tag: "Recurso",
  },
  {
    title: "Actividades artísticas",
    description:
      "Talleres de pintura, escritura libre y música donde expresar lo que a veces cuesta poner en palabras, sin necesidad de experiencia previa.",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
    tag: "Actividad",
  },
];

function Card({ title, description, image, tag }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/60 shadow-sm transition-all hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sage/15">
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 font-body text-[0.65rem] font-semibold uppercase tracking-wider text-sage-dark">
          {tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-6 py-6">
        <h3 className="font-display text-xl font-semibold text-ink">
          {title}
        </h3>
        <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-ink/70">
          {description}
        </p>
        <a
          href="#contacto"
          className="mt-5 inline-flex items-center gap-1.5 font-body text-sm font-medium text-sage-dark transition-colors hover:text-ink"
        >
          Quiero saber más
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

export default function Cards() {
  return (
    <section id="recursos" className="bg-paper px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
            Recursos y actividades
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Distintas formas de encontrar apoyo
          </h2>
          <p className="mt-4 font-body text-ink/70">
            No hay una única manera de cuidar el bienestar emocional. Explora
            los espacios disponibles y elige el que mejor se acomode a lo que
            necesitas hoy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map((resource) => (
            <Card key={resource.title} {...resource} />
          ))}
        </div>
      </div>
    </section>
  );
}
