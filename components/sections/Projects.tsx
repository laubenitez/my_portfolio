"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Ms_Madi, Andika, Poppins, JetBrains_Mono } from "next/font/google";
import {
  FiStar,
  FiLayers,
  FiChevronDown,
  FiChevronUp,
  FiUserCheck,
  FiUsers,
  FiShield,
  FiCode,
  FiCheckCircle,
  FiImage,
  FiMapPin,
  FiAlertTriangle,
  FiTarget,
  FiZap,
  FiTrendingUp,
  FiExternalLink,
} from "react-icons/fi";
import { projects } from "@/data/projects";

const msMadi = Ms_Madi({ subsets: ["latin"], weight: ["400"] });
const andika = Andika({ subsets: ["latin"], weight: ["400", "700"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"] });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

/* ------------------------------------------------------------------ */
/*  Paleta                                                             */
/* ------------------------------------------------------------------ */
const PINK = "#F47CB2"; // --color-pink
const PINK_STRONG = "#E94B91"; // --color-pink-strong
const PINK_LIGHT = "#F9C5DC"; // --color-pink-light
const PINK_SOFT = "#FDF0F6"; // --color-pink-soft
const INK = "#25283A"; // --color-ink
const GRAY = "#77717A"; // --color-gray

/* ------------------------------------------------------------------ */
/*  Medidas del folder                                                 */
/* ------------------------------------------------------------------ */
const T = 40; // cuánto sobresale la pestaña trasera sobre el frente
const DY = 64; // qué tan baja está la esquina izquierda del frente
const R = 22; // radio de las esquinas
const FLIP_MS = 950; // duración de la apertura de la portada

/* ------------------------------------------------------------------ */
/*  Estilo de los stickers de tecnologías                              */
/* ------------------------------------------------------------------ */
const STICKER_STYLES = [
  { bg: PINK_STRONG, fg: "#FFFFFF" },
  { bg: "#FFFFFF", fg: INK },
  { bg: PINK, fg: INK },
  { bg: INK, fg: "#FFFFFF" },
  { bg: PINK_SOFT, fg: PINK_STRONG },
];
const STICKER_ROTATIONS = [-4, 3, -2, 5, -3, 2, -5, 4];


const SCREENSHOT_DIR = "/images";
const SCREENSHOT_PREFIX = "spa-deseo";
const SCREENSHOT_EXTS = ["png", "jpg", "jpeg", "webp"];

const screenshotSources = (index: number) =>
  SCREENSHOT_EXTS.map(
    (ext) => `${SCREENSHOT_DIR}/${SCREENSHOT_PREFIX}${index + 1}.${ext}`
  );

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ------------------------------------------------------------------ */
/*  Utilidades de forma                                                */
/* ------------------------------------------------------------------ */
type Pt = [number, number, number]; // x, y, radio

function roundedPolygon(pts: Pt[]) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [cx, cy, r] = pts[i];
    const [px, py] = pts[(i - 1 + n) % n];
    const [nx, ny] = pts[(i + 1) % n];
    const l1 = Math.hypot(px - cx, py - cy);
    const l2 = Math.hypot(nx - cx, ny - cy);
    const rr = Math.min(r, l1 / 2, l2 / 2);
    const ax = cx + ((px - cx) / l1) * rr;
    const ay = cy + ((py - cy) / l1) * rr;
    const bx = cx + ((nx - cx) / l2) * rr;
    const by = cy + ((ny - cy) / l2) * rr;
    d += `${i === 0 ? "M" : "L"}${ax.toFixed(2)} ${ay.toFixed(2)} Q${cx.toFixed(
      2
    )} ${cy.toFixed(2)} ${bx.toFixed(2)} ${by.toFixed(2)} `;
  }
  return d + "Z";
}

function frontGeometry(w: number, h: number) {
  const sx0 = Math.max(130, w * 0.43);
  const sx1 = sx0 + 36;
  const path = roundedPolygon([
    [0, DY, R],
    [sx0, DY, 12],
    [sx1, 0, 12],
    [w, 0, R],
    [w, h, R],
    [0, h, R],
  ]);
  return { path, sx0 };
}

function backGeometry(w: number, h: number) {
  const tw = Math.max(110, w * 0.4);
  const H = h + T;
  return roundedPolygon([
    [0, 0, R],
    [tw, 0, 14],
    [tw + 62, T + 6, 14],
    [w - 1.5, T + 6, R],
    [w - 1.5, H, R],
    [0, H, R],
  ]);
}

function useSize<E extends HTMLElement>() {
  const ref = useRef<E>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

/* Capa con forma exacta, color plano, borde con brillo y grosor */
function ShapeLayer({
  path,
  w,
  h,
  color,
  edge = 0,
  edgeColor = "transparent",
  shadow,
  style,
  className = "",
}: {
  path: string;
  w: number;
  h: number;
  color: string;
  edge?: number;
  edgeColor?: string;
  shadow?: string;
  style?: CSSProperties;
  className?: string;
}) {
  const clip = `path('${path}')`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{ width: w, height: h, filter: shadow, ...style }}
    >
      {edge > 0 && (
        <div
          className="absolute inset-0"
          style={{
            clipPath: clip,
            background: edgeColor,
            transform: `translateY(${edge}px)`,
          }}
        />
      )}
      <div className="absolute inset-0" style={{ clipPath: clip, background: color }}>
        <div className="pf-grain absolute inset-0 opacity-[0.14]" />
      </div>
      <svg
        className="absolute inset-0"
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
      >
        <path
          d={path}
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animación al hacer scroll                                          */
/* ------------------------------------------------------------------ */
function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  from?: "up" | "left" | "right" | "scale";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = {
    up: "opacity-0 translate-y-10",
    left: "opacity-0 -translate-x-10",
    right: "opacity-0 translate-x-10",
    scale: "opacity-0 scale-90",
  }[from];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown ? "opacity-100 translate-x-0 translate-y-0 scale-100" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Tarjeta interna con icono + hover                                  */
/* ------------------------------------------------------------------ */
function InfoCard({
  icon,
  label,
  children,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group relative h-full overflow-hidden rounded-2xl border border-[#F7D7E5] bg-white/90 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E94B91]/60 hover:shadow-[0_16px_34px_rgba(233,75,145,0.18)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#FFD9E8]/70 to-transparent opacity-0 transition-all duration-700 group-hover:left-[130%] group-hover:opacity-100"
      />
      <div className="relative flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFE6F0] text-[#E94B91] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[#E94B91] group-hover:text-white group-hover:shadow-[0_8px_16px_rgba(233,75,145,0.35)]">
          {icon}
        </span>
        <p
          className={`${jetbrainsMono.className} text-xs font-bold uppercase tracking-wider text-[#E94B91]`}
        >
          {label}
        </p>
      </div>
      <div className="relative mt-3">{children}</div>
    </div>
  );
}

function BulletList({
  items,
  size = "text-sm",
}: {
  items: string[];
  size?: string;
}) {
  return (
    <ul
      className={`${andika.className} space-y-2 ${size} leading-6 text-[#5C5563]`}
    >
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 transition-transform duration-300 hover:translate-x-1"
        >
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E94B91]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  Computador (laptop) para cada captura                              */
/* ------------------------------------------------------------------ */
function Laptop({
  sources,
  label,
}: {
  sources: string[];
  label: string;
}) {
  // Prueba cada ruta; si una no existe pasa a la siguiente (otra extensión).
  const [idx, setIdx] = useState(0);
  const src = sources[idx];

  return (
    <div className="mx-auto w-full max-w-[340px]">
      {/* Pantalla */}
      <div className="relative rounded-t-xl border-[5px] border-b-0 border-[#2A2438] bg-[#2A2438] shadow-[0_0_0_rgba(233,75,145,0)] transition-shadow duration-500 group-hover:shadow-[0_0_34px_rgba(233,75,145,0.5)]">
        <span
          aria-hidden="true"
          className="absolute -top-[3px] left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#6A6382]"
        />
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-[#FFF4F7]">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={label}
              onError={() => setIdx((n) => n + 1)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[repeating-linear-gradient(45deg,#FFF4F7,#FFF4F7_10px,#FFEAF2_10px,#FFEAF2_20px)] p-3 text-center">
              <FiImage className="h-6 w-6 text-[#E94B91] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6" />
              <span
                className={`${jetbrainsMono.className} text-[10px] font-semibold text-[#25283A]`}
              >
                {label}
              </span>
              <span className="text-[10px] text-[#8C4A68]">
                Agrega tu captura aquí
              </span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25"
          />
        </div>
      </div>
      {/* Base */}
      <div className="relative -mx-[5%] h-3.5 rounded-b-2xl rounded-t-[2px] bg-gradient-to-b from-[#E4DFE9] to-[#B5AEC1] shadow-[0_8px_14px_rgba(40,20,60,0.25)]">
        <span className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-lg bg-[#9D97A8]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sección                                                            */
/* ------------------------------------------------------------------ */
export default function Projects() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [boxRef, { w, h }] = useSize<HTMLDivElement>();

  const featuredProject =
    projects.find((item) => item.featured) ?? projects[0];

  const ready = w > 0 && h > 0;

  const front = useMemo(
    () => (ready ? frontGeometry(w, h) : null),
    [ready, w, h]
  );
  const backPath = useMemo(
    () => (ready ? backGeometry(w, h) : ""),
    [ready, w, h]
  );

  if (!featuredProject) return null;

  const sheetLeft = w * 0.03;
  const sheetWidth = front ? front.sx0 + 46 - sheetLeft : 0;

  return (
    <section
      id="proyectos"
      className="relative overflow-hidden bg-[#FFFBFC] pt-24 pb-28 lg:pt-28 lg:pb-32"
    >
      <style>{`
        @keyframes pf-stamp {
          0% { opacity: 0; transform: scale(2.1) rotate(calc(var(--r) + 16deg)); }
          55% { opacity: 1; transform: scale(.9) rotate(var(--r)); }
          100% { opacity: 1; transform: scale(1) rotate(var(--r)); }
        }
        @keyframes pf-wave {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-14px); }
        }
        @keyframes pf-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pf-peek {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -8px; }
        }
        .pf-sticker {
          transform: rotate(var(--r));
          animation: pf-stamp .65s cubic-bezier(.2,1.3,.4,1) backwards;
          transition: transform .25s cubic-bezier(.2,1.3,.4,1), box-shadow .25s ease;
        }
        .pf-sticker:hover {
          transform: translateY(-5px) rotate(0deg) scale(1.1);
          box-shadow: 0 2px 0 rgba(37,40,58,.1), 0 14px 18px rgba(233,75,145,.4);
        }
        .pf-wave { animation: pf-wave 9s ease-in-out infinite; }
        .pf-bob { animation: pf-bob 4.5s ease-in-out infinite; }
        .pf-peek { animation: pf-peek 3.4s ease-in-out infinite; }
        .pf-paper-lines {
          background-image: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 31px,
            rgba(233, 75, 145, 0.07) 31px,
            rgba(233, 75, 145, 0.07) 32px
          );
        }
        .pf-grain {
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          mix-blend-mode: multiply;
        }
        @media (prefers-reduced-motion: reduce) {
          .pf-sticker, .pf-wave, .pf-bob, .pf-peek { animation: none; }
        }
      `}</style>

      {/* Onda superior en blanco */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pf-wave h-12 w-[104%] sm:h-16 lg:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0,48 C280,92 520,6 840,44 C1120,76 1300,24 1440,52 L1440,0 L0,0 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-12">
        {/* Encabezado */}
        <Reveal from="up" className="mb-6 text-center">
          <h2
            className={`${msMadi.className} text-6xl font-normal leading-none text-[#E94B91] sm:text-7xl lg:text-8xl`}
          >
            Mis Proyectos
          </h2>
        </Reveal>

        {/* ============================ FOLDER ============================ */}
        <Reveal from="scale" delay={100}>
          <div
            className="relative"
            style={{ paddingTop: T + 24, perspective: "1800px" }}
          >
            {/* Sombra en el piso */}
            <div
              aria-hidden="true"
              className="absolute -bottom-6 left-[5%] right-[5%] h-10 rounded-[50%] blur-2xl"
              style={{ background: "rgba(233,75,145,0.28)" }}
            />

            <div>
              <div
                ref={boxRef}
                className="relative grid"
                style={{ perspective: "1800px" }}
              >
                {/* ---------- Panel trasero con pestaña ---------- */}
                {ready && (
                  <ShapeLayer
                    path={backPath}
                    w={w}
                    h={h + T}
                    color={PINK}
                    shadow="drop-shadow(0 14px 16px rgba(233,75,145,.25))"
                    style={{ left: 0, top: -T, zIndex: 0 }}
                  />
                )}

                {/* texto en la pestaña */}
                <span
                  aria-hidden="true"
                  className={`${jetbrainsMono.className} pointer-events-none absolute z-[1] text-[11px] font-bold uppercase tracking-[0.2em] text-white/90`}
                  style={{ left: 26, top: -T + 13 }}
                >
                  Proyecto 01
                </span>

                {/* ---------- Hojas que asoman por la muesca ---------- */}
                {ready && front && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-0 z-[1] transition-opacity duration-500"
                    style={{
                      width: w,
                      height: DY + 10,
                      opacity: isExpanded ? 0 : 1,
                      transitionDelay: isExpanded ? "500ms" : "0ms",
                    }}
                  >
                    {[
                      { top: 10, left: 0, rot: -1.3, bg: PINK_SOFT, d: "0s" },
                      { top: 14, left: 5, rot: -0.7, bg: "#FFFFFF", d: "0.5s" },
                      { top: 19, left: 9, rot: 0.2, bg: "#FFFFFF", d: "1s" },
                    ].map((s, i) => (
                      <div
                        key={i}
                        className="absolute rounded-t-md border border-[#E94B91]/15 shadow-[0_2px_4px_rgba(233,75,145,0.25)]"
                        style={{
                          left: sheetLeft + s.left,
                          top: s.top,
                          width: sheetWidth - s.left,
                          height: DY,
                          background: s.bg,
                          transform: `rotate(${s.rot}deg)`,
                          transformOrigin: "left bottom",
                        }}
                      />
                    ))}
                  </div>
                )}

                {/* ============ Interior: hoja con los detalles ============ */}
                <div className="relative z-[2] self-start px-3 pt-[14px] [grid-area:1/1] sm:px-4">
                  <div
                    className="grid ease-out"
                    style={{
                      gridTemplateRows: isExpanded ? "1fr" : "0fr",
                      transitionProperty: "grid-template-rows",
                      transitionDuration: isExpanded ? `${FLIP_MS}ms` : "550ms",
                    }}
                    aria-hidden={!isExpanded}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="px-1 pb-8 pt-1 transition-all ease-out"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          transform: isExpanded
                            ? "translateY(0)"
                            : "translateY(40px)",
                          transitionDuration: "700ms",
                          transitionDelay: isExpanded ? "380ms" : "0ms",
                        }}
                      >
                        <div className="relative rounded-2xl border border-[#EBCFDB] bg-[#FFFEFB] shadow-[0_6px_0_-1px_#FFF3F8,0_12px_0_-2px_#FFE3EE,0_22px_30px_rgba(233,75,145,0.28)] sm:rounded-3xl">
                          {/* líneas del cuaderno */}
                          <div
                            aria-hidden="true"
                            className="pf-paper-lines pointer-events-none absolute inset-0 rounded-2xl sm:rounded-3xl"
                          />

                          {/* margen rosa */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-6 left-[3.6rem] top-6 hidden w-px bg-[#E94B91]/30 sm:block"
                          />

                          {/* agujeros circulares (solo izquierda) */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-10 left-3 top-10 hidden flex-col justify-around sm:flex"
                          >
                            {[0, 1, 2, 3, 4].map((n) => (
                              <span
                                key={n}
                                className="h-5 w-5 rounded-full shadow-[inset_0_3px_5px_rgba(150,20,80,0.4)] ring-1 ring-[#EBCFDB]"
                                style={{ background: PINK }}
                              />
                            ))}
                          </div>

                          {/* Contenido de la hoja */}
                          <div className="relative space-y-8 px-5 py-8 sm:py-10 sm:pl-24 sm:pr-10 lg:pr-14">
                            <Reveal from="up">
                              <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E94B91] text-white shadow-[0_8px_18px_rgba(233,75,145,0.35)]">
                                    <FiLayers className="h-5 w-5" />
                                  </span>
                                  <div>
                                    <p
                                      className={`${jetbrainsMono.className} text-[11px] font-bold uppercase tracking-[0.2em] text-[#9B5977]`}
                                    >
                                      Expediente del proyecto
                                    </p>
                                    <h4
                                      className={`${poppins.className} text-lg font-bold text-[#25283A] sm:text-xl`}
                                    >
                                      Detalles del proyecto
                                    </h4>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setIsExpanded(false)}
                                  tabIndex={isExpanded ? 0 : -1}
                                  className={`${poppins.className} group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#F3BED4] bg-white px-5 py-2 text-sm font-semibold text-[#E94B91] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E94B91] hover:text-white hover:shadow-[0_10px_22px_rgba(233,75,145,0.3)] active:scale-95`}
                                >
                                  Cerrar carpeta
                                  <FiChevronUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                                </button>
                              </div>
                            </Reveal>

                            {/* 1 y 2 */}
                            <div className="grid gap-6 md:grid-cols-2">
                              <Reveal from="left">
                                <InfoCard
                                  icon={<FiMapPin className="h-5 w-5" />}
                                  label="01 · Contexto del proyecto"
                                >
                                  <p
                                    className={`${andika.className} text-sm leading-6 text-[#5C5563]`}
                                  >
                                    Spa Deseo es un spa de uñas ubicado en{" "}
                                    {featuredProject.context.location}.{" "}
                                    {featuredProject.context.previousProcess}
                                  </p>
                                </InfoCard>
                              </Reveal>

                              <Reveal from="right" delay={100}>
                                <InfoCard
                                  icon={<FiAlertTriangle className="h-5 w-5" />}
                                  label="02 · Problema identificado"
                                >
                                  <BulletList
                                    items={featuredProject.context.painPoints}
                                  />
                                </InfoCard>
                              </Reveal>
                            </div>

                            {/* 3 y 4 */}
                            <div className="grid gap-6 md:grid-cols-2">
                              <Reveal from="left">
                                <InfoCard
                                  icon={<FiTarget className="h-5 w-5" />}
                                  label="03 · Objetivo"
                                >
                                  <p
                                    className={`${andika.className} text-sm leading-6 text-[#5C5563]`}
                                  >
                                    {featuredProject.objective}
                                  </p>
                                </InfoCard>
                              </Reveal>

                              <Reveal from="right" delay={100}>
                                <InfoCard
                                  icon={<FiZap className="h-5 w-5" />}
                                  label="04 · Solución desarrollada"
                                >
                                  <p
                                    className={`${andika.className} text-sm leading-6 text-[#5C5563]`}
                                  >
                                    {featuredProject.solution}
                                  </p>
                                </InfoCard>
                              </Reveal>
                            </div>

                            {/* 5. Roles */}
                            <div>
                              <Reveal from="up">
                                <p
                                  className={`${jetbrainsMono.className} flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E94B91]`}
                                >
                                  <FiUsers className="h-4 w-4" />
                                  05 · Roles y funcionalidades
                                </p>
                              </Reveal>
                              <div className="mt-4 grid gap-4 md:grid-cols-3">
                                {featuredProject.rolesAndFeatures.map(
                                  (group, i) => (
                                    <Reveal
                                      key={group.role}
                                      from="up"
                                      delay={i * 140}
                                    >
                                      <div className="group h-full rounded-2xl border border-[#F7D7E5] bg-white/90 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#E94B91]/60 hover:shadow-[0_18px_36px_rgba(233,75,145,0.2)]">
                                        <div className="mb-3 flex items-center gap-2.5">
                                          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE6F0] text-[#E94B91] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[#E94B91] group-hover:text-white">
                                            {group.role === "Cliente" && (
                                              <FiUserCheck className="h-4 w-4" />
                                            )}
                                            {group.role === "Manicurista" && (
                                              <FiUsers className="h-4 w-4" />
                                            )}
                                            {group.role === "Administradora" && (
                                              <FiShield className="h-4 w-4" />
                                            )}
                                          </span>
                                          <h4
                                            className={`${poppins.className} text-base font-bold text-[#25283A]`}
                                          >
                                            {group.role}
                                          </h4>
                                        </div>
                                        <ul
                                          className={`${andika.className} space-y-1.5 text-xs leading-5 text-[#5C5563]`}
                                        >
                                          {group.features.map((feat) => (
                                            <li
                                              key={feat}
                                              className="flex items-start gap-2 transition-transform duration-300 hover:translate-x-1"
                                            >
                                              <FiCheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E94B91]" />
                                              <span>{feat}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </Reveal>
                                  )
                                )}
                              </div>
                            </div>

                            {/* 6. Aporte individual */}
                            <Reveal from="scale">
                              <div className="group rounded-2xl border-2 border-[#E94B91]/35 bg-white/90 p-6 transition-all duration-300 hover:border-[#E94B91] hover:shadow-[0_18px_40px_rgba(233,75,145,0.22)]">
                                <div className="flex items-center gap-2.5">
                                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFE6F0] text-[#E94B91] transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#E94B91] group-hover:text-white">
                                    <FiCode className="h-5 w-5" />
                                  </span>
                                  <p
                                    className={`${jetbrainsMono.className} text-xs font-bold uppercase tracking-wider text-[#E94B91]`}
                                  >
                                    06 · Mi aporte individual
                                  </p>
                                </div>
                                <p
                                  className={`${andika.className} mt-3 rounded-xl bg-[#FFF4F7] px-4 py-3 text-xs leading-5 text-[#5C5563] sm:text-sm`}
                                >
                                  {featuredProject.teamContext}
                                </p>

                                <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                                  {featuredProject.individualContributions.map(
                                    (item, i) => (
                                      <Reveal
                                        key={item}
                                        from="up"
                                        delay={i * 80}
                                      >
                                        <div className="group/item flex h-full items-center gap-2.5 rounded-xl border border-[#F7D7E5] bg-[#FFFBFD] px-3.5 py-2.5 text-xs font-medium text-[#25283A] transition-all duration-300 hover:-translate-y-1 hover:border-[#E94B91] hover:bg-[#FFF0F6] hover:shadow-md sm:text-sm">
                                          <FiCheckCircle className="h-4 w-4 shrink-0 text-[#E94B91] transition-transform duration-300 group-hover/item:scale-125 group-hover/item:rotate-12" />
                                          <span>{item}</span>
                                        </div>
                                      </Reveal>
                                    )
                                  )}
                                </div>
                              </div>
                            </Reveal>

                            {/* 7. Aprendizajes */}
                            <Reveal from="up">
                              <InfoCard
                                icon={<FiTrendingUp className="h-5 w-5" />}
                                label="07 · Aprendizajes y resultados"
                              >
                                <BulletList
                                  items={featuredProject.learningsAndResults}
                                />
                              </InfoCard>
                            </Reveal>

                            {/* 8. Capturas en computadores (sin tarjeta) */}
                            <div>
                              <Reveal from="up">
                                <p
                                  className={`${jetbrainsMono.className} flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E94B91]`}
                                >
                                  <FiImage className="h-4 w-4" />
                                  08 · Capturas del sistema
                                </p>
                              </Reveal>
                              <div className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-3">
                                {featuredProject.gallery.map((shot, i) => {
                                  const img = shot as {
                                    image?: string;
                                    src?: string;
                                  };
                                  const sources = [
                                    ...(img.image ?? img.src
                                      ? [(img.image ?? img.src) as string]
                                      : []),
                                    ...screenshotSources(i),
                                  ];
                                  return (
                                    <Reveal
                                      key={shot.id}
                                      from="up"
                                      delay={i * 140}
                                    >
                                      <div className="group cursor-default">
                                        <div
                                          className="pf-bob transition-transform duration-500 group-hover:-translate-y-3 group-hover:scale-105"
                                          style={{
                                            animationDelay: `${i * 0.8}s`,
                                          }}
                                        >
                                          <Laptop
                                            sources={sources}
                                            label={shot.label}
                                          />
                                        </div>
                                        <div
                                          aria-hidden="true"
                                          className="mx-auto mt-2 h-3 w-3/4 rounded-[50%] bg-[#E94B91]/25 blur-md transition-all duration-500 group-hover:w-2/3 group-hover:opacity-60"
                                        />
                                        <p className="mx-auto mt-4 max-w-[300px] text-center text-xs leading-5 text-[#68616F] transition-colors duration-300 group-hover:text-[#25283A]">
                                          {shot.caption}
                                        </p>
                                      </div>
                                    </Reveal>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ===== Portada: gira hacia adelante al abrir ===== */}
                <div
                  className="relative z-10 [grid-area:1/1]"
                  aria-hidden={isExpanded}
                  style={{
                    transformOrigin: "bottom center",
                    transform: isExpanded
                      ? "translateY(26px) rotateX(-100deg)"
                      : "translateY(0) rotateX(0deg)",
                    backfaceVisibility: "hidden",
                    opacity: isExpanded ? 0 : 1,
                    pointerEvents: isExpanded ? "none" : "auto",
                    transition: isExpanded
                      ? `transform ${FLIP_MS}ms cubic-bezier(.55,.05,.35,1), opacity 260ms ease ${
                          FLIP_MS - 320
                        }ms`
                      : `transform ${FLIP_MS}ms cubic-bezier(.3,.6,.25,1) 80ms, opacity 200ms ease 0ms`,
                  }}
                >
                  {/* forma del frente (color plano) */}
                  {ready && front && (
                    <ShapeLayer
                      path={front.path}
                      w={w}
                      h={h}
                      edge={5}
                      edgeColor={PINK}
                      color={PINK_LIGHT}
                      shadow="drop-shadow(0 22px 20px rgba(233,75,145,.30))"
                      style={{ left: 0, top: 0 }}
                    />
                  )}

                  {/* contenido sobre el frente */}
                  <div
                    className="relative px-6 pb-8 sm:px-10"
                    style={{ paddingTop: DY + 24 }}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      {featuredProject.featured && (
                        <span
                          className={`${jetbrainsMono.className} inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm`}
                          style={{ background: PINK_STRONG }}
                        >
                          <FiStar className="h-3.5 w-3.5" />
                          {featuredProject.badgeText}
                        </span>
                      )}
                      <span
                        className={`${jetbrainsMono.className} inline-flex items-center gap-1 rounded-full border bg-white/70 px-2.5 py-0.5 text-[10px] font-medium`}
                        style={{ color: INK, borderColor: `${PINK_STRONG}55` }}
                      >
                        <FiMapPin className="h-3 w-3" />
                        {featuredProject.context.location}
                      </span>
                    </div>

                    <h3
                      className={`${poppins.className} mt-4 text-xl font-bold leading-snug sm:text-3xl`}
                      style={{ color: INK }}
                    >
                      {featuredProject.title}
                    </h3>

                    <p
                      className={`${andika.className} mt-3 max-w-3xl text-sm leading-6 sm:text-base`}
                      style={{ color: INK, opacity: 0.85 }}
                    >
                      {featuredProject.summary}
                    </p>

                    {/* Tecnologías como stickers pegados al folder */}
                    <div className="mt-6">
                      <p
                        className={`${jetbrainsMono.className} mb-3 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider`}
                        style={{ color: INK, opacity: 0.7 }}
                      >
                        <FiCode className="h-3.5 w-3.5" />
                        Tecnologías utilizadas
                      </p>
                      <div className="flex flex-wrap gap-x-3 gap-y-4 pb-1">
                        {featuredProject.technologies.map((tech, i) => {
                          const s = STICKER_STYLES[i % STICKER_STYLES.length];
                          const rot =
                            STICKER_ROTATIONS[i % STICKER_ROTATIONS.length];
                          return (
                            <span
                              key={tech}
                              className={`${jetbrainsMono.className} pf-sticker relative inline-flex cursor-pointer select-none items-center rounded-[10px] border-[3px] border-white px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-[0_2px_0_rgba(37,40,58,0.1),0_7px_10px_rgba(233,75,145,0.28)]`}
                              style={
                                {
                                  "--r": `${rot}deg`,
                                  background: s.bg,
                                  color: s.fg,
                                  animationDelay: `${350 + i * 110}ms`,
                                } as CSSProperties
                              }
                            >
                              {tech}
                              {/* esquina despegada */}
                              <span
                                aria-hidden="true"
                                className="absolute -bottom-[3px] -right-[3px] h-3 w-3 bg-white shadow-[-1px_-1px_2px_rgba(37,40,58,0.18)]"
                                style={{
                                  clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                                  borderTopLeftRadius: 3,
                                }}
                              />
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <div
                      className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                      style={{ borderColor: `${INK}1F` }}
                    >
                      <div className="flex flex-wrap items-center gap-4">
                        <span
                          className={`${jetbrainsMono.className} inline-flex items-center gap-1.5 text-[11px] font-medium`}
                          style={{ color: INK, opacity: 0.7 }}
                        >
                          <FiUsers className="h-3.5 w-3.5" />
                          Proyecto desarrollado en equipo
                        </span>

                        <a
                          href="https://laubenitez.pythonanywhere.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${jetbrainsMono.className} inline-flex items-center gap-1 text-[11px] font-semibold transition-colors duration-200 hover:underline`}
                          style={{ color: PINK_STRONG }}
                        >
                          <FiExternalLink className="h-3.5 w-3.5" />
                          <span>laubenitez.pythonanywhere.com</span>
                        </a>
                      </div>

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        tabIndex={isExpanded ? -1 : 0}
                        onClick={() => setIsExpanded(true)}
                        className={`${poppins.className} group inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(233,75,145,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-95 hover:shadow-[0_14px_28px_rgba(233,75,145,0.48)] active:scale-95`}
                        style={{ background: PINK_STRONG }}
                      >
                        Ver proyecto
                        <FiChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Onda inferior en blanco */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pf-wave h-12 w-[104%] sm:h-16 lg:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0,42 C240,4 540,86 880,46 C1160,12 1320,64 1440,34 L1440,90 L0,90 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}