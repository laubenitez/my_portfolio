"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Proyectos", href: "#proyectos" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visibleInHero, setVisibleInHero] = useState(true);

  useEffect(() => {
    const heroElement = document.getElementById("inicio");
    if (!heroElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting;
        setVisibleInHero(isVisible);
        if (!isVisible) setMenuOpen(false);
      },
      { threshold: 0.15 }
    );

    observer.observe(heroElement);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`z-50 w-full border-b border-[#F5DCE6] bg-[#ffffff]/95 backdrop-blur-md transition-all duration-300 ${
        visibleInHero
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-4 opacity-0"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        {/* Logo y nombre */}
        <Link
          href="#inicio"
          className="flex items-center gap-3"
          aria-label="Laura Benítez, ir al inicio"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/mi-logo.png"
            alt="Logotipo de Laura Benítez"
            width={48}
            height={48}
            className="h-12 w-12 rounded-xl object-contain"
          />

          <span className="flex flex-col">
            <span className="font-semibold tracking-wide text-[#25283A]">
              Laura Benítez
            </span>

            <span className="text-xs tracking-wider text-[#77717A]">
              SOFTWARE DEVELOPER
            </span>
          </span>
        </Link>

        {/* Navegación para escritorio */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[#77717A] transition-colors duration-200 hover:text-[#E94B91]"
            >
              {link.label}
            </Link>
          ))}

          {/* Botón llamativo para Contacto */}
          <Link
            href="#contacto"
            className="rounded-full bg-[#E94B91] px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-[#E94B91]/25 transition-all duration-200 hover:bg-[#d63b80] hover:shadow-md hover:shadow-[#E94B91]/30 active:scale-95"
          >
            Contacto
          </Link>
        </div>

        {/* Botón del menú móvil */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg text-[#25283A] transition-colors hover:bg-[#FDF0F6] md:hidden"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 rounded-full bg-current transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Menú desplegable para móvil */}
      {menuOpen && (
        <div className="border-t border-[#F5DCE6] bg-[#FAF8F7] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-[#77717A] transition-colors hover:text-[#E94B91]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            {/* Botón llamativo para Contacto en móvil */}
            <Link
              href="#contacto"
              className="mt-1 rounded-full bg-[#E94B91] px-5 py-2.5 text-center text-sm font-medium text-white shadow-sm shadow-[#E94B91]/25 transition-colors hover:bg-[#d63b80]"
              onClick={() => setMenuOpen(false)}
            >
              Contacto
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}