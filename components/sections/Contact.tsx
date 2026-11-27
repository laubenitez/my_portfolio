"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import type { IconType } from "react-icons";
import { Ms_Madi, Poppins, Andika, JetBrains_Mono } from "next/font/google";
import {
  FiSend,
  FiMail,
  FiUser,
  FiMessageSquare,
  FiTag,
  FiCheckCircle,
  FiAlertCircle,
  FiGithub,
  FiArrowUpRight,
  FiClock,
  FiWifi,
  FiBattery,
  FiChevronDown,
  FiHeart,
  FiMonitor,
  FiPenTool,
  FiUsers,
  FiMoreHorizontal,
} from "react-icons/fi";

const msMadi = Ms_Madi({ subsets: ["latin"], weight: ["400"] });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"] });
const andika = Andika({ subsets: ["latin"], weight: ["400", "700"] });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const MAX_MESSAGE = 500;
const GRADIENT = "bg-[linear-gradient(135deg,#E94B91,#F47CB2)]";

const topics: { label: string; icon: IconType }[] = [
  { label: "Proyecto web", icon: FiMonitor },
  { label: "Diseño UI", icon: FiPenTool },
  { label: "Colaboración", icon: FiUsers },
  { label: "Otro", icon: FiMoreHorizontal },
];

const services: { label: string; hint: string; icon: IconType }[] = [
  { label: "Desarrollo web", hint: "Sitios y apps a medida", icon: FiMonitor },
  { label: "Diseño de interfaces", hint: "Pantallas claras y bonitas", icon: FiPenTool },
  { label: "Colaboraciones", hint: "Trabajemos en equipo", icon: FiUsers },
];

/* Bordes perforados tipo postal */
const postalStyle: CSSProperties = {
  WebkitMaskImage:
    "radial-gradient(circle at 0 9px, transparent 5px, #000 5.5px), radial-gradient(circle at 100% 9px, transparent 5px, #000 5.5px), radial-gradient(circle at 9px 0, transparent 5px, #000 5.5px), radial-gradient(circle at 9px 100%, transparent 5px, #000 5.5px)",
  maskImage:
    "radial-gradient(circle at 0 9px, transparent 5px, #000 5.5px), radial-gradient(circle at 100% 9px, transparent 5px, #000 5.5px), radial-gradient(circle at 9px 0, transparent 5px, #000 5.5px), radial-gradient(circle at 9px 100%, transparent 5px, #000 5.5px)",
  WebkitMaskSize: "100% 18px, 100% 18px, 18px 100%, 18px 100%",
  maskSize: "100% 18px, 100% 18px, 18px 100%, 18px 100%",
  WebkitMaskRepeat: "repeat-y, repeat-y, repeat-x, repeat-x",
  maskRepeat: "repeat-y, repeat-y, repeat-x, repeat-x",
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
};

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const emptyForm: FormState = { name: "", email: "", subject: "", message: "" };

/* ───────────── Campo sencillo ───────────── */
function Field({
  id,
  label,
  icon: Icon,
  placeholder,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  rows = 4,
  maxLength,
}: {
  id: string;
  label: string;
  icon: IconType;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  maxLength?: number;
}) {
  const inputClass = `${andika.className} w-full rounded-2xl border border-[#F9C5DC] bg-[#ffffff] px-4 py-3 text-sm text-[#25283A] placeholder-[#77717A]/70 outline-none transition focus:border-[#E94B91]`;

  return (
    <div>
      <label
        htmlFor={id}
        className={`${jetbrainsMono.className} mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#25283A]`}
      >
        <Icon className="h-3.5 w-3.5 text-[#E94B91]" />
        {label}
      </label>

      {textarea ? (
        <textarea
          id={id}
          required={required}
          rows={rows}
          maxLength={maxLength}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={inputClass}
        />
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [sent, setSent] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const replyRef = useRef<HTMLDivElement>(null);

  function setField(key: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (status !== "loading") setStatus("idle");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Ocurrió un error al enviar el mensaje.");
        return;
      }

      setSent(form);
      setStatus("success");
      setFeedback("¡Gracias por escribirme! Te responderé muy pronto.");
      setForm(emptyForm);
    } catch {
      setStatus("error");
      setFeedback("Error de conexión. Intenta de nuevo en unos segundos.");
    }
  }

  /* Lleva el chat del móvil hasta la respuesta cuando se envía */
  useEffect(() => {
    if (status === "idle") return;
    const box = scrollRef.current;
    const target = replyRef.current;
    if (!box || !target) return;
    box.scrollTo({ top: Math.max(target.offsetTop - 70, 0), behavior: "smooth" });
  }, [status]);

  const shown = status === "success" ? sent : form;
  const hasDraft = Boolean(shown.name || shown.subject || shown.message);

  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-[#ffffff] py-14 lg:py-16"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-12">
        {/* Encabezado */}
        <div className="mb-10 text-center lg:mb-12">
          <h2
            className={`${msMadi.className} text-6xl font-normal leading-none text-[#E94B91] sm:text-7xl lg:text-8xl`}
          >
            Contáctame
          </h2>
          <p
            className={`${andika.className} mx-auto mt-3 max-w-xl text-sm leading-6 text-[#77717A] sm:text-base`}
          >
            Toda gran idea comienza con una conversación. Cuéntame la tuya y exploremos juntos cómo hacerla realidad. 
          </p>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* ───────── Izquierda: móvil con scroll y vista previa en vivo ───────── */}
          <div className="relative mx-auto w-full max-w-[420px] select-none lg:col-span-5">
            {/* Fondo decorativo */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FDF0F6]"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[#F9C5DC]"
            />

            <div className="relative mx-auto w-[292px] sm:w-[312px] lg:-rotate-3">
              {/* Botones laterales */}
              <span aria-hidden="true" className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-[#25283A]" />
              <span aria-hidden="true" className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-[#25283A]" />
              <span aria-hidden="true" className="absolute -left-[3px] top-52 h-12 w-[3px] rounded-l bg-[#25283A]" />
              <span aria-hidden="true" className="absolute -right-[3px] top-40 h-16 w-[3px] rounded-r bg-[#25283A]" />

              {/* Marco */}
              <div className="rounded-[46px] bg-[#25283A] p-[9px] shadow-[0_34px_60px_rgba(233,75,145,0.30),0_10px_22px_rgba(37,40,58,0.28)] ring-1 ring-[#77717A]/40">
                {/* Pantalla */}
                <div className="relative flex h-[560px] flex-col overflow-hidden rounded-[38px] bg-[#FDF0F6]">
                  {/* Isla dinámica */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-2 z-30 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-[#25283A]"
                  />

                  {/* Cabecera de la app */}
                  <div
                    className={`${GRADIENT} relative z-20 shrink-0 rounded-b-[28px] px-5 pb-4 pt-12 text-[#ffffff] shadow-[0_10px_24px_rgba(233,75,145,0.25)]`}
                  >
                    {/* Barra de estado */}
                    <div
                      className={`${jetbrainsMono.className} absolute inset-x-6 top-2.5 flex items-center justify-between text-[10px] font-bold`}
                    >
                      <span>9:41</span>
                      <span className="flex items-center gap-1.5">
                        <FiWifi className="h-3 w-3" />
                        <FiBattery className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffffff] text-[#E94B91]">
                        <FiHeart className="h-5 w-5" />
                        <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#E94B91] bg-[#ffffff]" />
                      </span>
                      <div className="min-w-0">
                        <p className={`${poppins.className} text-sm font-bold leading-tight`}>
                          Hablemos
                        </p>
                        <p className={`${andika.className} text-[11px] opacity-90`}>
                          en línea
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Contenido con scroll */}
                  <div
                    ref={scrollRef}
                    onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 24)}
                    className="relative flex-1 overflow-y-auto overscroll-contain px-4 pb-16 pt-4 [scrollbar-color:#F47CB2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#F47CB2]"
                  >
                    <p
                      className={`${jetbrainsMono.className} mb-3 text-center text-[9px] font-bold uppercase tracking-widest text-[#77717A]`}
                    >
                      Hoy
                    </p>

                    <div className={`${andika.className} space-y-2.5`}>
                      {/* Entrantes */}
                      <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-[#ffffff] px-3.5 py-2.5 text-[12px] leading-5 text-[#25283A] shadow-[0_4px_10px_rgba(233,75,145,0.08)]">
                        ¡Hola! 👋 Cuéntame, ¿qué tienes en mente?
                      </div>
                      <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-[#ffffff] px-3.5 py-2.5 text-[12px] leading-5 text-[#25283A] shadow-[0_4px_10px_rgba(233,75,145,0.08)]">
                        Cuéntame sobre tu idea y empecemos a construirla juntos.
                      </div>

                      {/* Tu mensaje en vivo */}
                      {hasDraft ? (
                        <div className="ml-auto max-w-[86%]">
                          <div
                            className={`${GRADIENT} rounded-2xl rounded-br-md px-3.5 py-2.5 text-[12px] leading-5 text-[#ffffff] shadow-[0_8px_16px_rgba(233,75,145,0.30)]`}
                          >
                            {shown.subject && (
                              <p className="break-words font-bold">{shown.subject}</p>
                            )}
                            {shown.message && (
                              <p className="whitespace-pre-wrap break-words">
                                {shown.message}
                              </p>
                            )}
                            {shown.name && (
                              <p className="mt-1 break-words text-[10px] opacity-80">
                                — {shown.name}
                              </p>
                            )}
                          </div>
                          <p
                            className={`${jetbrainsMono.className} mt-1 text-right text-[9px] text-[#77717A]`}
                          >
                            {status === "success"
                              ? "Enviado ✓"
                              : status === "loading"
                                ? "Enviando..."
                                : "Borrador"}
                          </p>
                        </div>
                      ) : (
                        <div className="ml-auto max-w-[86%] rounded-2xl rounded-br-md border-2 border-dashed border-[#F47CB2] px-3.5 py-2.5 text-[12px] leading-5 text-[#E94B91]">
                          Tu mensaje aparecerá aquí mientras escribes ✍️
                        </div>
                      )}

                      {/* Respuesta según el estado */}
                      <div ref={replyRef}>
                        {status === "loading" && (
                          <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md bg-[#ffffff] px-3.5 py-3 shadow-[0_4px_10px_rgba(233,75,145,0.08)]">
                            {[0, 150, 300].map((delay) => (
                              <span
                                key={delay}
                                className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E94B91]"
                                style={{ animationDelay: `${delay}ms` }}
                              />
                            ))}
                          </div>
                        )}

                        {status === "success" && (
                          <div className="max-w-[82%] rounded-2xl rounded-bl-md bg-[#ffffff] px-3.5 py-2.5 text-[12px] leading-5 text-[#25283A] shadow-[0_4px_10px_rgba(233,75,145,0.08)]">
                            {feedback} 💖
                          </div>
                        )}

                        {status === "error" && (
                          <div className="max-w-[86%] rounded-2xl rounded-bl-md border-2 border-[#E94B91] bg-[#ffffff] px-3.5 py-2.5 text-[12px] leading-5 text-[#25283A]">
                            {feedback}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Tarjetas de contacto */}
                    <div className="mt-6 space-y-2.5">
                      <p
                        className={`${jetbrainsMono.className} text-[9px] font-bold uppercase tracking-widest text-[#77717A]`}
                      >
                        En qué puedo ayudarte
                      </p>

                      {services.map(({ label, hint, icon: Icon }) => (
                        <div
                          key={label}
                          className="flex items-center gap-3 rounded-2xl bg-[#ffffff] p-3 shadow-[0_4px_10px_rgba(233,75,145,0.08)]"
                        >
                          <span
                            className={`${GRADIENT} flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#ffffff]`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[12px] font-semibold text-[#25283A]">
                              {label}
                            </p>
                            <p className="truncate text-[11px] text-[#77717A]">
                              {hint}
                            </p>
                          </div>
                        </div>
                      ))}

                      <p
                        className={`${jetbrainsMono.className} pt-2 text-[9px] font-bold uppercase tracking-widest text-[#77717A]`}
                      >
                        Mira mi código
                      </p>

                      <a
                        href="https://github.com/laubenitez"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-2xl bg-[#ffffff] p-3 shadow-[0_4px_10px_rgba(233,75,145,0.08)] transition hover:-translate-y-0.5"
                      >
                        <span
                          className={`${GRADIENT} flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#ffffff]`}
                        >
                          <FiGithub className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className={`${jetbrainsMono.className} text-[9px] font-bold uppercase tracking-wider text-[#77717A]`}>
                            GitHub
                          </p>
                          <p className="truncate text-[12px] font-semibold text-[#25283A] group-hover:text-[#E94B91]">
                            github.com/laubenitez
                          </p>
                        </div>
                        <FiArrowUpRight className="h-4 w-4 shrink-0 text-[#77717A] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E94B91]" />
                      </a>
                    </div>
                  </div>

                  {/* Indicador de scroll */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-14 items-end justify-center pb-4 transition-opacity duration-300 ${
                      scrolled ? "opacity-0" : "opacity-100"
                    } bg-[linear-gradient(to_top,#FDF0F6_30%,rgba(253,240,246,0))]`}
                  >
                    <span
                      className={`${jetbrainsMono.className} flex animate-bounce flex-col items-center text-[9px] font-bold uppercase tracking-widest text-[#E94B91]`}
                    >
                      Desliza
                      <FiChevronDown className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Barra de inicio */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1.5 left-1/2 z-30 h-1 w-24 -translate-x-1/2 rounded-full bg-[#25283A]/80"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* ───────── Derecha: formulario ───────── */}
          <div
            className="lg:col-span-7"
            style={{
              filter:
                "drop-shadow(8px 12px 10px rgba(37,40,58,0.16))",
            }}
          >
            <div style={postalStyle}>
            <form
              onSubmit={handleSubmit}
              className="relative overflow-hidden bg-[#ffffff] p-6 sm:p-8"
            >
              <div className="relative">
                {/* Título */}
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="h-0 flex-1 border-t-2 border-solid border-[#25283A]"
                  />
                  <h3
                    className={`${poppins.className} text-center text-2xl font-bold leading-tight text-[#25283A] sm:text-3xl`}
                  >
                    Cuéntame tu idea
                  </h3>
                  <span
                    aria-hidden="true"
                    className="h-0 flex-1 border-t-2 border-solid border-[#25283A]"
                  />
                </div>

                {/* Temas rápidos */}
                <div className="mt-6">
                  <p
                    className={`${jetbrainsMono.className} mb-2.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#77717A]`}
                  >
                    <FiTag className="h-3 w-3 text-[#E94B91]" />
                    ¿Sobre qué quieres hablar?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topics.map(({ label, icon: Icon }) => {
                      const active = form.subject === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setField("subject", active ? "" : label)}
                          className={`${andika.className} inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                            active
                              ? "border-transparent bg-[linear-gradient(135deg,#E94B91,#F47CB2)] text-[#ffffff] shadow-[0_8px_16px_rgba(233,75,145,0.32)]"
                              : "border-[#F9C5DC] bg-[#ffffff] text-[#25283A] hover:border-[#E94B91] hover:text-[#E94B91]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Campos */}
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <Field
                    id="contact-name"
                    label="Nombre"
                    placeholder="Tu nombre"
                    icon={FiUser}
                    required
                    value={form.name}
                    onChange={(v) => setField("name", v)}
                  />
                  <Field
                    id="contact-email"
                    label="Correo"
                    placeholder="tu@correo.com"
                    icon={FiMail}
                    type="email"
                    required
                    value={form.email}
                    onChange={(v) => setField("email", v)}
                  />
                </div>

                <div className="mt-4">
                  <Field
                    id="contact-subject"
                    label="Asunto"
                    placeholder="Ej. Propuesta de proyecto web"
                    icon={FiTag}
                    value={form.subject}
                    onChange={(v) => setField("subject", v)}
                  />
                </div>

                <div className="mt-4">
                  <Field
                    id="contact-message"
                    label="Mensaje"
                    placeholder="Cuéntame sobre tu idea o en qué puedo ayudarte..."
                    icon={FiMessageSquare}
                    textarea
                    rows={4}
                    required
                    maxLength={MAX_MESSAGE}
                    value={form.message}
                    onChange={(v) => setField("message", v)}
                  />
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FDF0F6]">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,#F47CB2,#E94B91)] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            (form.message.length / MAX_MESSAGE) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                    <span
                      className={`${jetbrainsMono.className} text-[10px] font-medium text-[#77717A]`}
                    >
                      {form.message.length}/{MAX_MESSAGE}
                    </span>
                  </div>
                </div>

                {/* Estados */}
                {status === "success" && (
                  <div
                    role="status"
                    className="mt-5 flex items-center gap-2.5 rounded-2xl border-2 border-[#F47CB2] bg-[#FDF0F6] px-4 py-3 text-xs font-semibold text-[#25283A] sm:text-sm"
                  >
                    <FiCheckCircle className="h-4 w-4 shrink-0 text-[#E94B91]" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="mt-5 flex items-center gap-2.5 rounded-2xl border-2 border-[#E94B91] bg-[#FDF0F6] px-4 py-3 text-xs font-semibold text-[#25283A] sm:text-sm"
                  >
                    <FiAlertCircle className="h-4 w-4 shrink-0 text-[#E94B91]" />
                    <span>{feedback}</span>
                  </div>
                )}

                {/* Enviar */}
                <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p
                    className={`${andika.className} flex items-center gap-1.5 text-xs text-[#77717A]`}
                  >
                    <FiClock className="h-3.5 w-3.5 text-[#E94B91]" />
                    Respuesta en menos de 24 horas
                  </p>

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className={`${poppins.className} group relative inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E94B91] px-8 py-3.5 text-sm font-semibold text-[#ffffff] shadow-[0_10px_22px_rgba(233,75,145,0.30)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C93A7A] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    <span className="relative">
                      {status === "loading" ? "Enviando..." : "Enviar mensaje"}
                    </span>
                    {status === "loading" ? (
                      <span className="relative h-4 w-4 animate-spin rounded-full border-2 border-[#ffffff]/40 border-t-[#ffffff]" />
                    ) : (
                      <FiSend className="relative h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}