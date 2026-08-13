import { useState } from "react";

const RESOURCE_OPTIONS = [
  "Espacios de escucha",
  "Actividades de relajación",
  "Grupos de apoyo",
  "Actividades artísticas",
  "No estoy seguro/a, quiero orientación",
];

const INITIAL_FORM = {
  nombre: "",
  correo: "",
  recurso: "",
  mensaje: "",
};

function validate(form) {
  const errors = {};

  if (!form.nombre.trim()) {
    errors.nombre = "Por favor comparte tu nombre.";
  } else if (form.nombre.trim().length < 2) {
    errors.nombre = "El nombre es demasiado corto.";
  }

  if (!form.correo.trim()) {
    errors.correo = "Necesitamos un correo para responderte.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
    errors.correo = "Ese correo no parece válido, revísalo.";
  }

  if (!form.recurso) {
    errors.recurso = "Selecciona el recurso que te interesa.";
  }

  if (!form.mensaje.trim()) {
    errors.mensaje = "Cuéntanos brevemente qué necesitas.";
  } else if (form.mensaje.trim().length < 10) {
    errors.mensaje = "Agrega un poco más de detalle (mínimo 10 caracteres).";
  }

  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <section id="contacto" className="bg-paper px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr]">
        {/* Intro column */}
        <div>
          <span className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-sage-dark">
            Contacto
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Cuéntanos qué necesitas, con calma.
          </h2>
          <p className="mt-4 max-w-sm font-body leading-relaxed text-ink/70">
            Completa el formulario y un miembro de nuestro equipo se pondrá
            en contacto contigo en un plazo de 48 horas para orientarte
            hacia el espacio más adecuado.
          </p>

          <div className="mt-8 rounded-2xl border border-sage/25 bg-sage/10 p-5">
            <p className="font-body text-sm text-ink/70">
              Si estás en una crisis o riesgo inmediato, comunícate de
              inmediato con una línea de emergencia local o acude al centro
              de salud más cercano.
            </p>
          </div>
        </div>

        {/* Form column */}
        <form
          noValidate
          onSubmit={handleSubmit}
          className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-sm sm:p-8"
        >
          {submitted && (
            <div
              role="status"
              className="mb-6 rounded-xl border border-sage/40 bg-sage/10 px-4 py-3 font-body text-sm text-sage-dark"
            >
              Gracias por escribirnos. Te contactaremos muy pronto. 🌿
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-1">
              <label
                htmlFor="nombre"
                className="mb-1.5 block font-body text-sm font-medium text-ink"
              >
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                value={form.nombre}
                onChange={handleChange}
                aria-invalid={Boolean(errors.nombre)}
                aria-describedby={errors.nombre ? "nombre-error" : undefined}
                placeholder="¿Cómo te llamas?"
                className={`w-full rounded-xl border bg-white px-4 py-3 font-body text-sm text-ink placeholder:text-ink/35 focus:outline-none ${
                  errors.nombre
                    ? "border-blush-dark"
                    : "border-ink/15 focus:border-sage"
                }`}
              />
              {errors.nombre && (
                <p id="nombre-error" className="mt-1.5 font-body text-xs text-blush-dark">
                  {errors.nombre}
                </p>
              )}
            </div>

            <div className="sm:col-span-1">
              <label
                htmlFor="correo"
                className="mb-1.5 block font-body text-sm font-medium text-ink"
              >
                Correo electrónico
              </label>
              <input
                id="correo"
                name="correo"
                type="email"
                value={form.correo}
                onChange={handleChange}
                aria-invalid={Boolean(errors.correo)}
                aria-describedby={errors.correo ? "correo-error" : undefined}
                placeholder="tucorreo@ejemplo.com"
                className={`w-full rounded-xl border bg-white px-4 py-3 font-body text-sm text-ink placeholder:text-ink/35 focus:outline-none ${
                  errors.correo
                    ? "border-blush-dark"
                    : "border-ink/15 focus:border-sage"
                }`}
              />
              {errors.correo && (
                <p id="correo-error" className="mt-1.5 font-body text-xs text-blush-dark">
                  {errors.correo}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="recurso"
                className="mb-1.5 block font-body text-sm font-medium text-ink"
              >
                Tipo de recurso que deseas conocer
              </label>
              <select
                id="recurso"
                name="recurso"
                value={form.recurso}
                onChange={handleChange}
                aria-invalid={Boolean(errors.recurso)}
                aria-describedby={errors.recurso ? "recurso-error" : undefined}
                className={`w-full rounded-xl border bg-white px-4 py-3 font-body text-sm text-ink focus:outline-none ${
                  errors.recurso
                    ? "border-blush-dark"
                    : "border-ink/15 focus:border-sage"
                }`}
              >
                <option value="">Selecciona una opción</option>
                {RESOURCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.recurso && (
                <p id="recurso-error" className="mt-1.5 font-body text-xs text-blush-dark">
                  {errors.recurso}
                </p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="mensaje"
                className="mb-1.5 block font-body text-sm font-medium text-ink"
              >
                Comentario o mensaje
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                value={form.mensaje}
                onChange={handleChange}
                aria-invalid={Boolean(errors.mensaje)}
                aria-describedby={errors.mensaje ? "mensaje-error" : undefined}
                placeholder="Cuéntanos brevemente qué te gustaría saber..."
                className={`w-full resize-none rounded-xl border bg-white px-4 py-3 font-body text-sm text-ink placeholder:text-ink/35 focus:outline-none ${
                  errors.mensaje
                    ? "border-blush-dark"
                    : "border-ink/15 focus:border-sage"
                }`}
              />
              {errors.mensaje && (
                <p id="mensaje-error" className="mt-1.5 font-body text-xs text-blush-dark">
                  {errors.mensaje}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-sage-dark px-6 py-3.5 font-body text-sm font-semibold text-paper transition-colors hover:bg-ink sm:w-auto"
          >
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  );
}
