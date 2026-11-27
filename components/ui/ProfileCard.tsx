import Image from "next/image";
import { Cinzel, Great_Vibes, Montserrat } from "next/font/google";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function ProfileCard() {
  return (
    <div
      className={`${montserrat.className} -mt-6 sm:-mt-8 flex flex-col items-center select-none transition-transform duration-500 ease-out origin-top hover:-rotate-1`}
    >
      {/* 1. CINTA ROSA LISA Y CONTINUA (pegada al navbar) */}
      <div
        className="relative z-20 w-[92px] h-[120px] shadow-[0_8px_14px_rgba(217,54,125,0.22)]"
        style={{
          backgroundColor: "#E94B91",
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              rgba(130, 15, 65, 0.1) 0px,
              rgba(130, 15, 65, 0.1) 1px,
              transparent 1px,
              transparent 3px
            ),
            linear-gradient(90deg, #C72C71 0%, #F47CB2 22%, #E94B91 50%, #F47CB2 78%, #C72C71 100%)
          `,
        }}
      />

      {/* 2. MOSQUETÓN METÁLICO REALISTA */}
      <div className="relative z-30 -mt-[8px] w-[116px] h-[130px] pointer-events-none drop-shadow-[0_6px_6px_rgba(0,0,0,0.28)]">
        <svg viewBox="0 0 130 145" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="chromeGradPinkCard" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4f4f5" />
              <stop offset="22%" stopColor="#a1a1aa" />
              <stop offset="45%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#3f3f46" />
              <stop offset="88%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#71717a" />
            </linearGradient>

            <linearGradient id="chromeDarkPinkCard" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#52525b" />
              <stop offset="50%" stopColor="#e4e4e7" />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>
          </defs>

          {/* Argolla en D superior */}
          <path
            d="M 22 4 L 108 4 C 113 4, 114 14, 111 24 C 105 45, 86 58, 65 58 C 44 58, 25 45, 19 24 C 16 14, 17 4, 22 4 Z"
            fill="none"
            stroke="url(#chromeGradPinkCard)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M 24 6 L 106 6 C 110 6, 111 14, 108 23 C 102 42, 84 55, 65 55"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.2"
            opacity="0.85"
          />

          {/* Remache giratorio */}
          <rect x="58" y="54" width="14" height="10" rx="3" fill="url(#chromeDarkPinkCard)" />
          <rect x="56" y="61" width="18" height="7" rx="2.5" fill="url(#chromeGradPinkCard)" />

          {/* Cuerpo del mosquetón */}
          <path
            d="M 61 68 L 53 106 C 51 116, 51 126, 55 133 C 58 138, 63 141, 68 141"
            fill="none"
            stroke="url(#chromeGradPinkCard)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />

          {/* Gatillo */}
          <path
            d="M 69 68 L 76 96"
            fill="none"
            stroke="url(#chromeGradPinkCard)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path d="M 74 82 L 82 86 L 75 91 Z" fill="url(#chromeDarkPinkCard)" />

          {/* Gancho inferior que entra en la tarjeta */}
          <path
            d="M 76 105 C 80 116, 80 132, 72 138 C 67 142, 60 141, 56 136"
            fill="none"
            stroke="url(#chromeGradPinkCard)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 77 108 C 80 118, 79 131, 72 137"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </div>

      {/* 3. TARJETA PVC DEL CARNET */}
      <div
        className="relative z-10 -mt-[38px] w-[320px] sm:w-[345px] rounded-[16px] border border-[#F3DCE6] px-6 pt-5 pb-7 flex flex-col items-center"
        style={{
          background: "linear-gradient(145deg, #ffffff 0%, #fffafd 60%, #f9f2f5 100%)",
          boxShadow:
            "0 25px 45px -12px rgba(37, 40, 58, 0.2), 0 10px 20px -8px rgba(233, 75, 145, 0.14), inset 0 1px 1px rgba(255, 255, 255, 0.95)",
        }}
      >
        {/* Ranura troquelada superior */}
        <div className="relative w-[50px] h-[13px] rounded-full bg-[#F5E4EC] shadow-[inset_0_2px_4px_rgba(0,0,0,0.28)] border-b border-white flex items-center justify-center mb-3">
          <div className="w-[9px] h-full bg-black/20 rounded-full ml-2" />
        </div>

        {/* Sombra proyectada por el gancho */}
        <div className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[32px] h-[30px] bg-black/10 blur-[4px] rounded-full pointer-events-none" />

        {/* ENCABEZADO: Monograma + DEV Access + PORTFOLIO 2026 */}
        <div className="relative w-full flex flex-col items-center mt-1 mb-5">
          <div className="self-end mr-5 -mb-3 opacity-90">
            <svg width="42" height="34" viewBox="0 0 60 48" fill="none">
              <text
                x="6"
                y="34"
                fontFamily="Cinzel, serif"
                fontSize="32"
                fill="none"
                stroke="#E94B91"
                strokeWidth="1"
                opacity="0.55"
              >
                L
              </text>
              <text
                x="21"
                y="38"
                fontFamily="Great Vibes, cursive"
                fontSize="36"
                fill="#D9367D"
              >
                B
              </text>
            </svg>
          </div>

          <div className="relative flex items-center justify-center w-full">
            <span
              className={`${cinzel.className} text-[52px] sm:text-[58px] leading-none tracking-[-0.04em] text-transparent`}
              style={{
                WebkitTextStroke: "1.6px #E94B91",
                textShadow: "2px 0 0 rgba(233, 75, 145, 0.2)",
              }}
            >
              DEV
            </span>
            <span
              className={`${greatVibes.className} text-[58px] sm:text-[64px] leading-none text-[#D9367D] -ml-3 mt-2 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]`}
            >
              Access
            </span>
          </div>

          <div className="self-end mr-5 -mt-1">
            <span className="text-[8.5px] font-semibold tracking-[0.26em] text-[#77717A] uppercase">
              PORTFOLIO · 2026
            </span>
          </div>
        </div>

        {/* SECCIÓN CENTRAL: Tu foto a la izquierda + Datos a la derecha */}
        <div className="w-full grid grid-cols-12 gap-4 items-center my-1">
          <div className="col-span-5">
            <div className="relative w-full aspect-[4/4.4] bg-[#FDF0F6] border border-[#F47CB2] overflow-hidden shadow-[inset_0_1px_3px_rgba(0,0,0,0.06)]">
              <Image
                src="/images/profile.png"
                alt="Fotografía de Laura Benítez"
                fill
                className="object-cover object-center"
                sizes="130px"
                priority
              />
            </div>
          </div>

          <div className="col-span-7 flex flex-col justify-between space-y-3 pl-1">
            <div className="flex flex-col items-center text-center">
              <span className="text-[10.5px] font-semibold tracking-[0.06em] text-[#25283A] uppercase pb-1">
                LAURA BENÍTEZ
              </span>
              <div className="w-full h-[1.5px] bg-[#E94B91]" />
              <span className="text-[8px] font-bold tracking-[0.16em] text-[#D9367D] uppercase mt-1">
                NAME
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[10.5px] font-medium tracking-[0.08em] text-[#555555] uppercase pb-1">
                LB2026DEV
              </span>
              <div className="w-full h-[1.5px] bg-[#E94B91]" />
              <span className="text-[8px] font-bold tracking-[0.16em] text-[#D9367D] uppercase mt-1">
                MEMBER ID
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <span className="text-[9.5px] font-medium tracking-[0.04em] text-[#555555] uppercase pb-1">
                SOFTWARE DEVELOPER
              </span>
              <div className="w-full h-[1.5px] bg-[#E94B91]" />
              <span className="text-[8px] font-bold tracking-[0.16em] text-[#D9367D] uppercase mt-1">
                ROLE
              </span>
            </div>
          </div>
        </div>

        {/* SECCIÓN INFERIOR: Código de barras rosado */}
        <div className="w-full flex flex-col items-center mt-7 pt-1">
          <svg className="w-[210px] h-[34px]" viewBox="0 0 240 40" preserveAspectRatio="none">
            <g fill="#E94B91">
              <rect x="2" y="0" width="3" height="40" />
              <rect x="7" y="0" width="1.5" height="40" />
              <rect x="12" y="0" width="4" height="40" />
              <rect x="19" y="0" width="1.5" height="40" />
              <rect x="23" y="0" width="2.5" height="40" />
              <rect x="29" y="0" width="1.5" height="40" />
              <rect x="33" y="0" width="4.5" height="40" />
              <rect x="40" y="0" width="2" height="40" />
              <rect x="45" y="0" width="1.5" height="40" />
              <rect x="49" y="0" width="3.5" height="40" />
              <rect x="56" y="0" width="2" height="40" />
              <rect x="61" y="0" width="4" height="40" />
              <rect x="68" y="0" width="1.5" height="40" />
              <rect x="72" y="0" width="2.5" height="40" />
              <rect x="78" y="0" width="3.5" height="40" />
              <rect x="84" y="0" width="1.5" height="40" />
              <rect x="89" y="0" width="2" height="40" />
              <rect x="94" y="0" width="4.5" height="40" />
              <rect x="102" y="0" width="1.5" height="40" />
              <rect x="106" y="0" width="3" height="40" />
              <rect x="112" y="0" width="2" height="40" />
              <rect x="117" y="0" width="1.5" height="40" />
              <rect x="122" y="0" width="4" height="40" />
              <rect x="129" y="0" width="2.5" height="40" />
              <rect x="134" y="0" width="1.5" height="40" />
              <rect x="139" y="0" width="3.5" height="40" />
              <rect x="145" y="0" width="2" height="40" />
              <rect x="150" y="0" width="4.5" height="40" />
              <rect x="157" y="0" width="1.5" height="40" />
              <rect x="162" y="0" width="2.5" height="40" />
              <rect x="168" y="0" width="3.5" height="40" />
              <rect x="174" y="0" width="1.5" height="40" />
              <rect x="179" y="0" width="2" height="40" />
              <rect x="184" y="0" width="4" height="40" />
              <rect x="191" y="0" width="1.5" height="40" />
              <rect x="196" y="0" width="3" height="40" />
              <rect x="202" y="0" width="2" height="40" />
              <rect x="207" y="0" width="4.5" height="40" />
              <rect x="214" y="0" width="1.5" height="40" />
              <rect x="219" y="0" width="2.5" height="40" />
              <rect x="225" y="0" width="1.5" height="40" />
              <rect x="229" y="0" width="3.5" height="40" />
              <rect x="235" y="0" width="2" height="40" />
            </g>
          </svg>

          <span className="text-[9px] tracking-[0.22em] text-[#77717A] mt-1.5 font-medium">
            LB · SOFTWARE DEVELOPER
          </span>
        </div>
      </div>
    </div>
  );
}