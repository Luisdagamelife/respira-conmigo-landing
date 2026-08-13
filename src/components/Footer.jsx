const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "TikTok", href: "https://tiktok.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night px-6 pb-8 pt-16 text-paper md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-paper/10 pb-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-8 w-8 items-center justify-center">
                <span className="absolute h-8 w-8 rounded-full bg-sage/25 animate-breathe" />
                <span className="relative h-3 w-3 rounded-full bg-sage-light" />
              </span>
              <span className="font-display text-lg font-semibold">
                Respira Conmigo
              </span>
            </div>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-paper/60">
              Iniciativa sin fines de lucro dedicada a promover espacios de
              apoyo y bienestar mental, y a reducir el estigma de hablar de
              nuestras emociones.
            </p>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">
              Contacto
            </h3>
            <ul className="mt-4 space-y-2 font-body text-sm text-paper/70">
              <li>hola@respiraconmigo.org</li>
              <li>+504 9999-0000</li>
              <li>La Ceiba, Atlántida, Honduras</li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-paper/50">
              Síguenos
            </h3>
            <ul className="mt-4 space-y-2">
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-paper/70 transition-colors hover:text-sage-light"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center font-body text-xs text-paper/45">
          © {year} Respira Conmigo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
