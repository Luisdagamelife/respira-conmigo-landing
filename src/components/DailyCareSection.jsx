const HABITS = [
  {
    title: "Muévete al aire libre",
    text: "Una caminata corta entre árboles o al sol baja la tensión acumulada del día.",
  },
  {
    title: "Escribe lo que sientes",
    text: "Poner emociones en palabras, aunque sea en unas líneas, ayuda a ordenarlas.",
  },
  {
    title: "Comparte una comida",
    text: "La convivencia cercana con otras personas fortalece el sentido de pertenencia.",
  },
  {
    title: "Haz una pausa consciente",
    text: "Unos minutos de respiración lenta pueden calmar un momento de ansiedad.",
  },
];

export default function DailyCareSection() {
  return (
    <section id="actividades" className="bg-night text-paper">
      <div className="mx-auto grid max-w-6xl items-stretch md:grid-cols-2">
        {/* Text half */}
        <div className="order-2 flex flex-col justify-center px-6 py-16 md:order-1 md:px-14 md:py-0">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-sage-light">
            Actividades para el día a día
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Cuidar la mente también cabe en lo cotidiano.
          </h2>
          <p className="mt-5 font-body leading-relaxed text-paper/75">
            No todo el bienestar emocional pasa por una sesión formal.
            Pequeños hábitos, sostenidos con constancia, hacen una diferencia
            real en cómo nos sentimos día a día.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {HABITS.map((habit) => (
              <div
                key={habit.title}
                className="rounded-2xl border border-paper/15 bg-paper/5 p-5"
              >
                <h3 className="font-display text-base font-semibold text-paper">
                  {habit.title}
                </h3>
                <p className="mt-2 font-body text-xs leading-relaxed text-paper/65">
                  {habit.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Image half */}
        <div className="order-1 relative min-h-[22rem] overflow-hidden md:order-2 md:min-h-[30rem]">
          <img
            src="https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?auto=format&fit=crop&w=900&q=80"
            alt="Persona pintando al aire libre como actividad de bienestar y relajación"
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
