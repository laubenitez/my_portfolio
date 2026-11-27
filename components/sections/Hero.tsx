import Link from "next/link";
import { Ms_Madi } from "next/font/google";
import ProfileCard from "@/components/ui/ProfileCard";

const msMadi = Ms_Madi({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#ffffff] px-6 pt-0 pb-16 md:pb-24 lg:px-12"
    >
      {/* From Uiverse.io by zjssun - https://uiverse.io/zjssun/curly-seahorse-76 */}
      {/* MIT License, Copyright (c) zjssun (SamRol) */}
      <style>{`
        .laura-bubbles-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 28px;
          border-radius: 9999px;
          border: none;
          color: #ffffff;
          font-size: 0.875rem;
          font-weight: 600;
          cursor: pointer;
          background-color: #E94B91;
          box-shadow: 0 10px 15px -3px rgba(251, 207, 232, 0.9), 0 4px 6px -4px rgba(251, 207, 232, 0.9);
          transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
          z-index: 1;
        }

        .laura-bubbles-btn:hover {
          background-color: #D9367D;
          transform: translateY(-2px);
        }

        .laura-bubbles-btn:active {
          transform: scale(0.96);
        }

        .laura-bubbles-btn::before,
        .laura-bubbles-btn::after {
          position: absolute;
          content: "";
          width: 150%;
          left: 50%;
          height: 100%;
          transform: translateX(-50%);
          z-index: -1;
          background-repeat: no-repeat;
          pointer-events: none;
        }

        .laura-bubbles-btn:hover::before {
          top: -70%;
          background-image:
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, transparent 20%, #E94B91 20%, transparent 30%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, transparent 10%, #E94B91 15%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%);
          background-size: 10% 10%, 20% 20%, 15% 15%, 20% 20%, 18% 18%, 10% 10%, 15% 15%, 10% 10%, 18% 18%;
          background-position: 50% 120%;
          animation: lauraTopBubbles 0.6s ease forwards;
        }

        @keyframes lauraTopBubbles {
          0% {
            background-position: 5% 90%, 10% 90%, 10% 90%, 15% 90%, 25% 90%, 25% 90%, 40% 90%, 55% 90%, 70% 90%;
          }
          50% {
            background-position: 0% 80%, 0% 20%, 10% 40%, 20% 0%, 30% 30%, 22% 50%, 50% 50%, 65% 20%, 90% 30%;
          }
          100% {
            background-position: 0% 70%, 0% 10%, 10% 30%, 20% -10%, 30% 20%, 22% 40%, 50% 40%, 65% 10%, 90% 20%;
            background-size: 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%;
          }
        }

        .laura-bubbles-btn:hover::after {
          bottom: -70%;
          background-image:
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, transparent 10%, #E94B91 15%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%),
            radial-gradient(circle, #E94B91 20%, transparent 20%);
          background-size: 15% 15%, 20% 20%, 18% 18%, 20% 20%, 15% 15%, 20% 20%, 18% 18%;
          background-position: 50% 0%;
          animation: lauraBottomBubbles 0.6s ease forwards;
        }

        @keyframes lauraBottomBubbles {
          0% {
            background-position: 10% -10%, 30% 10%, 55% -10%, 70% -10%, 85% -10%, 70% -10%, 70% 0%;
          }
          50% {
            background-position: 0% 80%, 20% 80%, 45% 60%, 60% 100%, 75% 70%, 95% 60%, 105% 0%;
          }
          100% {
            background-position: 0% 90%, 20% 90%, 45% 70%, 60% 110%, 75% 80%, 95% 70%, 110% 10%;
            background-size: 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%, 0% 0%;
          }
        }
      `}</style>

      <div className="mx-auto grid max-w-7xl items-start gap-12 md:grid-cols-2">
        {/* PRESENTACIÓN */}
        <div className="py-12 text-center md:py-20 md:text-left">
          <h1 className="font-serif text-4xl font-bold leading-tight text-[#25283A] sm:text-5xl lg:text-6xl">
            Hola, soy{" "}
            <span
              className={`${msMadi.className} inline-block text-6xl font-normal tracking-wide text-[#E94B91] sm:text-7xl lg:text-8xl`}
            >
              Laura Benítez.
            </span>
          </h1>

          <h2 className="mt-5 text-xl font-semibold text-[#77717A] sm:text-2xl">
            Desarrolladora de Software Junior.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#77717A] md:mx-0">
            Me apasiona crear soluciones digitales mediante el desarrollo de
            software. Disfruto aprender nuevas tecnologías, diseñar interfaces y
            transformar ideas en experiencias funcionales.
          </p>

          {/* BOTONES */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link href="#proyectos" className="laura-bubbles-btn">
              Conoce mis proyectos
            </Link>

            <Link
              href="#contacto"
              className="rounded-full border border-[#E94B91] px-7 py-3 text-sm font-semibold text-[#E94B91] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FDF0F6]"
            >
              Contáctame
            </Link>
          </div>
        </div>

        {/* CARNET PEGADO ARRIBA */}
        <div className="flex justify-center self-start -mt-6 md:-mt-10">
          <ProfileCard />
        </div>
      </div>
    </section>
  );
}