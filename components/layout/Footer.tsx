"use client";

import { useEffect, useRef } from "react";
import { Ms_Madi, JetBrains_Mono } from "next/font/google";

const msMadi = Ms_Madi({ subsets: ["latin"], weight: ["400"] });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

/* ------------------------------------------------------------------ */
/*  Paleta                                                             */
/*  El DOM usa las variables CSS de globals.css. El canvas no puede    */
/*  leer var(--x), así que las resolvemos en runtime con estos         */
/*  valores como respaldo.                                             */
/* ------------------------------------------------------------------ */
const FOOTER_BG = "#FFFBFC"; // fondo rosado muy claro de la sección

const FALLBACK = {
  pinkStrong: "#E94B91", // --color-pink-strong
  pinkLight: "#F9C5DC", // --color-pink-light
  ink: "#25283A", // --color-ink
  gray: "#77717A", // --color-gray
};

/* Ajusta los href a los ids reales de tus secciones */
const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

/* ------------------------------------------------------------------ */
/*  Sprites pixelados  (# = relleno, e = ojo, . = vacío)               */
/* ------------------------------------------------------------------ */
// SPRITES START
const CAT_PALETTE: Record<string, string> = {
  b: "#E08536", // pelaje
  d: "#BE6420", // sombras y rayas
  D: "#8E4A19", // marrón oscuro: punta de cola, orejas, bigotes y boca
  l: "#F7A233", // pecho claro
  c: "#FBE4C4", // hocico y patitas
  e: "#25283A", // ojos
  n: "#E94B91", // nariz
  p: "#F9C5DC", // interior de orejas y mejillas
};

/* Gatito de lado, 30×22, sin contorno (sombras en lugar de línea oscura).
   Cuerpo rechoncho y cabeza grande y redonda. Al correr alternan las patas. */
const CAT_RUN_A = [
  "..............................",
  "...............D.......D......",
  "...DD..........bp.....pb......",
  "..bD...........bpb...bpb......",
  "..bb............bbdbdbd.......",
  ".dd...........bbbbdbdbdbb.....",
  ".dd..........bbbbbbbbbbbbb....",
  ".bb..........bbbbbbbbbbbbb....",
  ".bb.........bbbbbbebbbbebbb...",
  ".dd.........bbbbbbebbbbebbbDD.",
  "..dd....bbb..bbbbppcnncppb....",
  "..bb.dbbdbbddbbbbbbDccDbbbDD..",
  "...bbdbbdbbdbdbbbbbbDDbbb.....",
  "...bbdbbdbbdbbbdbbbbbbb.......",
  "...bbbbbbbbbbbllb.............",
  "...bbbbbbbbbbllll.............",
  "....bbbbbbbbblll..............",
  "....dddddddddlldd.............",
  "....dd.dddddbb.dd.............",
  "....dd.bb...bb.dd.............",
  "....dd.cc...bb.cc.............",
  "....cc......cc................",
];

const CAT_RUN_B = [
  "..............................",
  "...............D.......D......",
  "...DD..........bp.....pb......",
  "..bD...........bpb...bpb......",
  "..bb............bbdbdbd.......",
  ".dd...........bbbbdbdbdbb.....",
  ".dd..........bbbbbbbbbbbbb....",
  ".bb..........bbbbbbbbbbbbb....",
  ".bb.........bbbbbbebbbbebbb...",
  ".dd.........bbbbbbebbbbebbbDD.",
  "..dd....bbb..bbbbppcnncppb....",
  "..bb.dbbdbbddbbbbbbDccDbbbDD..",
  "...bbdbbdbbdbdbbbbbbDDbbb.....",
  "...bbdbbdbbdbbbdbbbbbbb.......",
  "...bbbbbbbbbbbllb.............",
  "...bbbbbbbbbbllll.............",
  "....bbbbbbbbblll..............",
  "....dddddddddlldd.............",
  "....dd.dddddbb.dd.............",
  "....dd.bb...bb.dd.............",
  "....cc.bb...cc.dd.............",
  ".......cc......cc.............",
];

const CAT_JUMP = [
  "..............................",
  "...............D.......D......",
  "...DD..........bp.....pb......",
  "..bD...........bpb...bpb......",
  "..bb............bbdbdbd.......",
  ".dd...........bbbbdbdbdbb.....",
  ".dd..........bbbbbbbbbbbbb....",
  ".bb..........bbbbbbbbbbbbb....",
  ".bb.........bbbbbbebbbbebbb...",
  ".dd.........bbbbbbebbbbebbbDD.",
  "..dd....bbb..bbbbppcnncppb....",
  "..bb.dbbdbbddbbbbbbDccDbbbDD..",
  "...bbdbbdbbdbdbbbbbbDDbbb.....",
  "...bbdbbdbbdbbbdbbbbbbb.......",
  "...bbbbbbbbbbbllb.............",
  "...bbbbbbbbbbllll.............",
  "....bbbbbbbbblll..............",
  "...ddddddddddll.dd............",
  "...dd.bddddd.bb.dd............",
  "...dd.bb.....bb.dd............",
  "...cc.cc.....cc.cc............",
  "..............................",
];

const BUG = [
  "..#...#..",
  "...###...",
  "..#####..",
  ".#######.",
  "..#####..",
  ".#.###.#.",
  "#..#.#..#",
];

const CLOUD = [
  "....####.......",
  "..########.###.",
  ".##############",
  "###############",
];
// SPRITES END

/* Todas las proporciones salen de SCENE_H: el tamaño del gato, de los
   bugs y de las nubes y la altura del salto se ajustan solos si cambias
   la altura de la escena. */
const SCENE_H = 120;
const GROUND_OFFSET = 16; // px de suelo bajo la línea del horizonte
const PX = Math.max(2, Math.round(SCENE_H / 56)); // "píxel" del gato y los bugs
const CAT_P = PX;
const CAT_W = CAT_RUN_A[0].length * CAT_P;
const CAT_H = CAT_RUN_A.length * CAT_P;
const CAT_X = 24;
/* caja de choque: sin la cola (izquierda) ni los bigotes (derecha) */
const CAT_HIT_L = CAT_P * 4;
const CAT_HIT_R = CAT_P * 5;
const BUG_W = 9;
const BUG_H = 7;
const CLOUD_P = PX + 1;

const BASE_SPEED = 340;
const MAX_SPEED = 560;
const ACCEL = 5;
const GRAVITY = 1900;
const JUMP_PEAK = Math.round(SCENE_H * 0.42); // altura máxima del salto
const JUMP_V = Math.sqrt(2 * GRAVITY * JUMP_PEAK);
const JUMP_T = JUMP_V / GRAVITY; // segundos hasta el punto más alto

type Mode = "demo" | "play" | "over";
type Obstacle = { x: number; p: number; n: number };

const pad = (n: number) => String(n).padStart(5, "0");
const obstacleWidth = (o: Obstacle) =>
  o.n * BUG_W * o.p + (o.n - 1) * o.p * 2;

function drawSprite(
  ctx: CanvasRenderingContext2D,
  sprite: string[],
  x: number,
  y: number,
  p: number,
  palette: Record<string, string>
) {
  for (let r = 0; r < sprite.length; r++) {
    const row = sprite[r];
    for (let c = 0; c < row.length; c++) {
      const color = palette[row[c]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x + c * p, y + r * p, p, p);
    }
  }
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */
export default function Footer() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const hiRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const hint = hintRef.current;
    const scoreEl = scoreRef.current;
    const hiEl = hiRef.current;
    if (!box || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GROUND = SCENE_H - GROUND_OFFSET;

    /* colores resueltos desde las variables CSS */
    const cs = getComputedStyle(document.documentElement);
    const cssVar = (name: string, fallback: string) =>
      cs.getPropertyValue(name).trim() || fallback;
    const INK = cssVar("--color-ink", FALLBACK.ink);
    const GRAY = cssVar("--color-gray", FALLBACK.gray);
    const PINK_LIGHT = cssVar("--color-pink-light", FALLBACK.pinkLight);
    const PINK_STRONG = cssVar("--color-pink-strong", FALLBACK.pinkStrong);
    const catPalette = {
      ...CAT_PALETTE,
      e: INK,
      n: PINK_STRONG,
      p: PINK_LIGHT,
    };
    const cloudPalette = { "#": PINK_LIGHT };
    const bugPalette = { "#": INK };

    let W = box.clientWidth;
    let mode: Mode = "demo";
    let dist = 0;
    let speed = BASE_SPEED;
    let y = 0; // altura sobre el suelo
    let vy = 0;
    let obstacles: Obstacle[] = [];
    let nextGap = 400;
    let clouds: { x: number; y: number }[] = [];
    let bumps: { o: number; w: number; dy: number }[] = [];
    let bumpLoop = 900;
    let raf = 0;
    let last = 0;
    let visible = false;
    let shownScore = -1;
    let best = 0;

    try {
      best = Number(localStorage.getItem("lb-footer-best")) || 0;
    } catch {
      /* sin almacenamiento: no pasa nada */
    }

    /* ----- interfaz (DOM) ----- */
    const setHint = () => {
      if (!hint) return;
      if (reduce) {
        hint.textContent = "";
        return;
      }
      if (mode === "play") hint.textContent = "";
      else if (mode === "over")
        hint.textContent = "G A M E\u00A0\u00A0\u00A0O V E R\ntoca para reintentar";
      else hint.textContent = "espacio · clic · toque para jugar";
    };

    const setScore = () => {
      const s = Math.floor(dist / 30);
      if (s !== shownScore) {
        shownScore = s;
        if (scoreEl) scoreEl.textContent = pad(s);
      }
      if (hiEl) {
        hiEl.hidden = best === 0;
        hiEl.textContent = `HI ${pad(best)}`;
      }
    };

    /* ----- juego ----- */
    const reset = () => {
      dist = 0;
      speed = BASE_SPEED;
      y = 0;
      vy = 0;
      obstacles = [];
      nextGap = 380;
      shownScore = -1;
    };

    const jump = () => {
      if (y === 0) vy = JUMP_V;
    };

    const press = () => {
      if (reduce) return;
      if (mode === "demo") {
        reset();
        mode = "play";
        jump();
      } else if (mode === "over") {
        reset();
        mode = "play";
      } else {
        jump();
      }
      setHint();
      setScore();
    };

    const spawn = () => {
      const p = Math.random() < 0.7 ? PX : PX + 1;
      const n = Math.random() < 0.3 ? 2 : 1;
      obstacles.push({ x: W + 20, p, n });
      nextGap = 300 + Math.random() * 300 + speed * 0.3;
    };

    const gameOver = () => {
      mode = "over";
      const s = Math.floor(dist / 30);
      if (s > best) {
        best = s;
        try {
          localStorage.setItem("lb-footer-best", String(best));
        } catch {
          /* ignorar */
        }
      }
      setHint();
      setScore();
    };

    const update = (dt: number) => {
      if (mode === "over") return;

      speed = Math.min(MAX_SPEED, speed + ACCEL * dt);
      dist += speed * dt;

      if (y > 0 || vy > 0) {
        y += vy * dt;
        vy -= GRAVITY * dt;
        if (y <= 0) {
          y = 0;
          vy = 0;
        }
      }

      for (const c of clouds) {
        c.x -= speed * 0.12 * dt;
        if (c.x < -70) {
          c.x = W + Math.random() * 160;
          c.y = 8 + Math.random() * 18;
        }
      }

      for (const o of obstacles) o.x -= speed * dt;
      obstacles = obstacles.filter((o) => o.x + obstacleWidth(o) > -20);
      const lastO = obstacles[obstacles.length - 1];
      if (!lastO || lastO.x < W - nextGap) spawn();

      /* piloto automático en modo demostración */
      if (mode === "demo" && y === 0) {
        const next = obstacles.find(
          (o) => o.x + obstacleWidth(o) > CAT_X + CAT_HIT_L
        );
        if (next) {
          const gap = next.x - (CAT_X + CAT_W);
          /* salta para que el punto más alto caiga a mitad del bug */
          const catHit = CAT_W - CAT_HIT_L - CAT_HIT_R;
          const bugHit = obstacleWidth(next) - next.p * 2;
          const lead = next.p + CAT_HIT_R + (catHit + bugHit) / 2;
          if (gap > 0 && gap <= JUMP_T * speed - lead) jump();
        }
      }

      /* choques (solo cuando juega la persona) */
      if (mode === "play") {
        const cx1 = CAT_X + CAT_HIT_L;
        const cx2 = CAT_X + CAT_W - CAT_HIT_R;
        const cy2 = GROUND - y - CAT_P;
        for (const o of obstacles) {
          const ox1 = o.x + o.p;
          const ox2 = o.x + obstacleWidth(o) - o.p;
          const oy1 = GROUND - BUG_H * o.p + o.p;
          if (cx2 > ox1 && cx1 < ox2 && cy2 > oy1) {
            gameOver();
            break;
          }
        }
      }

      setScore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, SCENE_H);

      /* nubes */
      for (const c of clouds) {
        drawSprite(
          ctx,
          CLOUD,
          Math.round(c.x),
          Math.round(c.y),
          CLOUD_P,
          cloudPalette
        );
      }

      /* suelo */
      ctx.fillStyle = INK;
      ctx.fillRect(0, GROUND, W, 2);
      ctx.fillStyle = GRAY;
      for (const b of bumps) {
        const x = (((b.o - dist) % bumpLoop) + bumpLoop) % bumpLoop;
        if (x < W) ctx.fillRect(Math.round(x), GROUND + b.dy, b.w, 2);
      }

      /* bugs */
      for (const o of obstacles) {
        for (let k = 0; k < o.n; k++) {
          drawSprite(
            ctx,
            BUG,
            Math.round(o.x + k * (BUG_W * o.p + 2 * o.p)),
            GROUND - BUG_H * o.p,
            o.p,
            bugPalette
          );
        }
      }

      /* gatito */
      const sprite =
        y > 0 ? CAT_JUMP : Math.floor(dist / 26) % 2 ? CAT_RUN_B : CAT_RUN_A;
      drawSprite(
        ctx,
        sprite,
        CAT_X,
        Math.round(GROUND - y - CAT_H),
        CAT_P,
        catPalette
      );
    };

    const step = (t: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
      last = t;
      update(dt);
      draw();
    };

    const start = () => {
      if (raf || reduce) return;
      last = performance.now();
      raf = requestAnimationFrame(step);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    /* ----- tamaño ----- */
    const resize = () => {
      W = box.clientWidth;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(SCENE_H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      bumpLoop = Math.max(W + 40, 900);
      let s = 7;
      const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
      bumps = [];
      for (let p = 0; p < bumpLoop; p += 14 + rnd() * 30) {
        bumps.push({
          o: p,
          w: 2 + Math.floor(rnd() * 4) * 2,
          dy: 4 + Math.floor(rnd() * 2) * 5,
        });
      }

      if (clouds.length === 0) {
        clouds = [0.18, 0.52, 0.86].map((f, i) => ({
          x: W * f,
          y: 8 + ((i * 11) % 18),
        }));
      }
      draw();
    };

    /* ----- entradas ----- */
    const onPointer = (e: PointerEvent) => {
      if (e.button !== undefined && e.button > 0) return;
      press();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "Enter") {
        e.preventDefault();
        press();
      }
    };

    box.addEventListener("pointerdown", onPointer);
    box.addEventListener("keydown", onKey);

    const ro = new ResizeObserver(resize);
    ro.observe(box);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(box);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    setHint();
    setScore();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      box.removeEventListener("pointerdown", onPointer);
      box.removeEventListener("keydown", onKey);
    };
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: FOOTER_BG, color: "var(--color-ink)" }}
    >
      <style>{`
        @keyframes ft-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .ft-blink { animation: ft-blink 1.1s steps(1) infinite; }
        .group:hover .ft-cursor,
        .group:focus-visible .ft-cursor {
          opacity: 1;
          animation: ft-blink 1.1s steps(1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .ft-blink,
          .group:hover .ft-cursor,
          .group:focus-visible .ft-cursor { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-5xl px-6 lg:px-12">
        {/* ============ Escena ============ */}
        <div className="relative pt-6">
          {/* marcador */}
          <div
            className={`${jetbrainsMono.className} pointer-events-none absolute right-0 top-3 z-10 flex gap-4 text-xs font-bold tracking-[0.2em]`}
            aria-hidden="true"
          >
            <span ref={hiRef} hidden style={{ color: "var(--color-gray)" }} />
            <span ref={scoreRef}>00000</span>
          </div>

          <div
            ref={boxRef}
            tabIndex={0}
            role="button"
            aria-label="Mini juego: ayuda al gatito a saltar los bugs. Presiona espacio o toca para jugar"
            className="relative w-full cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-pink-strong)]"
            style={{ height: SCENE_H, touchAction: "manipulation" }}
          >
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            />
            <div
              ref={hintRef}
              aria-hidden="true"
              className={`${jetbrainsMono.className} ft-blink pointer-events-none absolute inset-x-0 top-[24%] whitespace-pre-line text-center text-[11px] font-medium uppercase leading-6 tracking-[0.25em]`}
              style={{ color: "var(--color-gray)" }}
            />
          </div>
        </div>

        {/* ============ Información ============ */}
        <div className="flex flex-col items-center gap-5 pb-6 pt-5 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <p
              className={`${msMadi.className} text-4xl leading-tight`}
              style={{ color: "var(--color-pink-strong)" }}
            >
              Laura Benítez
            </p>
            <p
              className={`${jetbrainsMono.className} text-[11px] font-medium uppercase tracking-[0.2em]`}
              style={{ color: "var(--color-gray)" }}
            >
              Software Developer
            </p>
          </div>

          <nav aria-label="Pie de página">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:gap-x-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${jetbrainsMono.className} group relative inline-block text-sm font-medium transition-colors hover:text-[color:var(--color-pink-strong)]`}
                  >
                    <span
                      aria-hidden="true"
                      className="ft-cursor absolute -left-4 top-1/2 hidden h-2 w-2 -translate-y-1/2 bg-[color:var(--color-pink-strong)] opacity-0 md:block"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ============ Línea final ============ */}
        <div
          className="border-t border-dashed py-4 text-center"
          style={{ borderColor: "var(--color-pink-light)" }}
        >
          <p
            className={`${jetbrainsMono.className} text-[11px] leading-5`}
            style={{ color: "var(--color-gray)" }}
          >
            <span className="block sm:inline">© {year} Laura Benítez</span>
            <span className="mx-2 hidden opacity-50 sm:inline">/</span>
            <span className="block sm:inline">
              Hecho con Next.js, React y Tailwind
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}