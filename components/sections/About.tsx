import Image from "next/image";
import { Ms_Madi, Poppins } from "next/font/google";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";

const msMadi = Ms_Madi({
  subsets: ["latin"],
  weight: ["400"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const GITHUB_PROFILE_URL = "https://github.com/laubenitez";

const highlights = [
  {
    number: "01",
    title: "Desarrollo Web",
    description:
      "Interés en construir aplicaciones y sitios web funcionales, claros y bien estructurados.",
    pinTop: "#FFC8DD",
    pinMid: "#FF8FB8",
    pinDark: "#D95B8A",
    badgeBg: "bg-[#FFF2F6] text-[#E06392]",
    tilt: "-rotate-1",
  },
  {
    number: "02",
    title: "Diseño de Interfaces y Código",
    description:
      "Gusto por unir la programación con interfaces limpias y agradables para quien las usa.",
    pinTop: "#FFD6E5",
    pinMid: "#F79BC0",
    pinDark: "#CC668E",
    badgeBg: "bg-[#FFF5F8] text-[#D95B8A]",
    tilt: "rotate-1",
  },
  {
    number: "03",
    title: "Proyectos Colaborativos",
    description:
      "Experiencia construyendo soluciones en proyectos académicos y en equipo.",
    pinTop: "#FFCEE1",
    pinMid: "#F494B6",
    pinDark: "#C85A82",
    badgeBg: "bg-[#FFF2F6] text-[#E06392]",
    tilt: "rotate-1",
  },
  {
    number: "04",
    title: "Aprendizaje Continuo",
    description:
      "Actitud abierta para adoptar nuevas herramientas y seguir creciendo profesionalmente.",
    pinTop: "#FFDBE9",
    pinMid: "#FAA4C6",
    pinDark: "#D16991",
    badgeBg: "bg-[#FFF5F8] text-[#D95B8A]",
    tilt: "-rotate-1",
  },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="relative overflow-hidden bg-[#FFFBFC] pt-0 pb-20 lg:pb-24"
    >
      {/* Onda superior que separa la sección anterior del rosa súper claro (#FFFBFC) */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden leading-none bg-[#ffffff]"
      >
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-14 w-full sm:h-20 lg:h-24"
          preserveAspectRatio="none"
        >
          <path
            d="M0 48C240 105 480 0 720 48C960 96 1200 12 1440 58V110H0V48Z"
            fill="#FFFBFC"
          />
        </svg>
      </div>

      {/* Contenido principal de Sobre mí */}
      <div className="mx-auto max-w-7xl px-6 pt-6 lg:px-12 lg:pt-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Columna izquierda: Título "Sobre mí" + GIF centrado debajo */}
          <div className="flex flex-col items-center lg:col-span-5">
            <h2
              className={`${msMadi.className} text-center text-6xl font-normal leading-none tracking-wide text-[#E94B91] sm:text-7xl lg:text-8xl`}
            >
              Sobre mí
            </h2>

            <div className="relative mt-4 flex w-full items-center justify-center">
              {/* Aura difuminada en rosa muy claro */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-80 w-80 rounded-full blur-3xl sm:h-96 sm:w-96 lg:h-[420px] lg:w-[420px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,190,214,0.42) 0%, rgba(255,233,239,0.55) 52%, rgba(255,251,252,0) 78%)",
                }}
              />

              <div className="relative z-10 h-80 w-80 sm:h-96 sm:w-96 lg:h-[410px] lg:w-[410px]">
                <Image
                  src="/images/about-avatar.gif"
                  alt="Caricatura animada de Laura Benítez"
                  fill
                  unoptimized
                  className="scale-110 object-contain drop-shadow-[0_14px_24px_rgba(240,101,154,0.14)]"
                  sizes="(max-width: 640px) 320px, 410px"
                />
              </div>
            </div>
          </div>

          {/* Columna derecha: Subtítulo + párrafos + tarjetas a la altura del título + enlace GitHub */}
          <div className="space-y-6 lg:col-span-7 lg:pt-3">
            <p
              className={`${poppins.className} text-2xl font-bold leading-snug text-[#25283A] sm:text-3xl`}
            >
              Un vistazo a quién soy y cómo construyo software.
            </p>

            <div className="space-y-4 text-base leading-7 text-[#5C5563]">
              <p>
                Soy {"Laura, "}
                <strong className="font-semibold text-[#25283A]">
                  Tecnóloga en Desarrollo de Software
                </strong>{" "}
                con un marcado interés por el diseño web. Disfruto crear
                interfaces que combinan funcionalidad y creatividad, pero
                también retarme a explorar otros horizontes del desarrollo y
                descubrir nuevas formas de construir.
              </p>
              <p>
                Actualmente, sigo explorando tecnologías, fortaleciendo mis
                habilidades y dando forma a mi propio camino como
                desarrolladora. Me entusiasma todo lo que todavía puedo aprender
                y, sobre todo, todo lo que puedo llegar a crear.
              </p>
            </div>

            {/* Tarjetas sujetas por chinchetas realistas */}
            <div className="grid gap-7 pt-2 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <article
                  key={item.title}
                  className={`relative rounded-2xl border border-[#FADCE6] bg-white/95 px-5 pt-8 pb-5 shadow-[0_14px_28px_rgba(240,101,154,0.08)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 ${item.tilt}`}
                >
                  {/* Chincheta realista 3D */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2"
                  >
                    <svg
                      width="40"
                      height="36"
                      viewBox="0 0 40 36"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="overflow-visible"
                    >
                      <defs>
                        <radialGradient
                          id={`pinHead-${idx}`}
                          cx="35%"
                          cy="30%"
                          r="65%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.95"
                          />
                          <stop offset="30%" stopColor={item.pinTop} />
                          <stop offset="75%" stopColor={item.pinMid} />
                          <stop offset="100%" stopColor={item.pinDark} />
                        </radialGradient>
                        <linearGradient
                          id={`pinCollar-${idx}`}
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop offset="0%" stopColor="#B8BEC8" />
                          <stop offset="45%" stopColor="#F9FAFB" />
                          <stop offset="100%" stopColor="#7C838F" />
                        </linearGradient>
                      </defs>

                      {/* Sombra proyectada sobre la tarjeta */}
                      <ellipse
                        cx="24"
                        cy="26"
                        rx="9"
                        ry="4"
                        fill="rgba(180, 90, 125, 0.2)"
                      />

                      {/* Punta metálica clavada */}
                      <path
                        d="M 20 18 L 20 26"
                        stroke="#8A909B"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />

                      {/* Cuello / base de la chincheta */}
                      <rect
                        x="15.5"
                        y="14.5"
                        width="9"
                        height="4.5"
                        rx="2"
                        fill={`url(#pinCollar-${idx})`}
                      />

                      {/* Cabeza abombada */}
                      <circle
                        cx="20"
                        cy="10.5"
                        r="8.5"
                        fill={`url(#pinHead-${idx})`}
                        stroke={item.pinDark}
                        strokeWidth="0.5"
                      />

                      {/* Brillo especular */}
                      <ellipse
                        cx="17.2"
                        cy="7.5"
                        rx="2.8"
                        ry="1.6"
                        transform="rotate(-25 17.2 7.5)"
                        fill="#FFFFFF"
                        opacity="0.85"
                      />
                    </svg>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-md px-2 py-0.5 text-xs font-bold tracking-wider ${item.badgeBg}`}
                    >
                      {item.number}
                    </span>
                    <h3 className="text-sm font-bold text-[#25283A]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-6 text-[#77717A]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            {/* Enlace de GitHub debajo de las tarjetas, sin contorno */}
            <div className="pt-1">
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${poppins.className} group inline-flex items-center gap-2 text-sm font-medium text-[#5C5563] transition-colors duration-200 hover:text-[#E94B91]`}
              >
                <FiGithub className="h-4 w-4 text-[#E94B91] transition-transform duration-200 group-hover:scale-110" />
                <span>github.com/laubenitez</span>
                <FiArrowUpRight className="h-4 w-4 text-[#77717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E94B91]" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Onda inferior para dividir la transición hacia la siguiente sección */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-12 w-full sm:h-16"
          preserveAspectRatio="none"
        >
          <path
            d="M0 36C320 92 720 -10 1120 44C1260 63 1360 52 1440 34V90H0V36Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}