import { Ms_Madi, Poppins, Press_Start_2P } from "next/font/google";
import {
  SiFigma,
  SiDjango,
  SiNodedotjs,
  SiTailwindcss,
  SiPython,
  SiMysql,
  SiMongodb,
  SiGithub,
} from "react-icons/si";
import { FaFileExcel } from "react-icons/fa";
import {
  FiUsers,
  FiHeadphones,
  FiHeart,
  FiCheckSquare,
  FiFeather,
} from "react-icons/fi";

const msMadi = Ms_Madi({
  subsets: ["latin"],
  weight: ["400"],
});

const pressStart2P = Press_Start_2P({
  subsets: ["latin"],
  weight: ["400"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});



type SkillTool = {
  name: string;
};

type FolderCategory = {
  id: string;
  tabLabel: string;
  title: string;
  tools: SkillTool[];
};

const skillFolders: FolderCategory[] = [
  {
    id: "backend-core",
    tabLabel: "Backend",
    title: "Lógica & Servidores",
    tools: [{ name: "Python" }, { name: "Django" }, { name: "Node.js" }],
  },
  {
    id: "ui-workflow",
    tabLabel: "UI & Git",
    title: "Interfaces & Flujo",
    tools: [{ name: "Figma" }, { name: "Tailwind CSS" }, { name: "GitHub" }],
  },
  {
    id: "data-db",
    tabLabel: "Datos",
    title: "Bases de Datos & Hojas",
    tools: [{ name: "MySQL" }, { name: "MongoDB" }, { name: "Excel" }],
  },
];

type SoftSkillItem = {
  codeIndex: string;
  title: string;
  note: string;
  snippet: string;
  icon: "team" | "listen" | "empathy" | "organized" | "calm";
};

const softSkills: SoftSkillItem[] = [
  {
    codeIndex: "01",
    title: "Trabajo en equipo",
    note: "Colaboración cercana y aporte constante en proyectos compartidos.",
    snippet: "// team.build()",
    icon: "team",
  },
  {
    codeIndex: "02",
    title: "Escucha",
    note: "Atención real a ideas, requerimientos y retroalimentación.",
    snippet: "// listen.active()",
    icon: "listen",
  },
  {
    codeIndex: "03",
    title: "Empatía",
    note: "Comprensión de las personas y del usuario final al construir soluciones.",
    snippet: "// user.empathy()",
    icon: "empathy",
  },
  {
    codeIndex: "04",
    title: "Organizada",
    note: "Orden en tareas, tiempos, archivos y prioridades del día a día.",
    snippet: "// tasks.sortByPriority()",
    icon: "organized",
  },
  {
    codeIndex: "05",
    title: "Gestión del estrés",
    note: "Calma y enfoque para resolver retos o entregas ajustadas.",
    snippet: "// focus.keepCalm()",
    icon: "calm",
  },
];

const topSoftSkills = softSkills.slice(0, 3);
const bottomSoftSkills = softSkills.slice(3);

const iconFolderMotion = [
  "group-hover:-rotate-6 group-hover:-translate-y-1",
  "group-hover:-translate-y-2.5",
  "group-hover:rotate-6 group-hover:-translate-y-1",
];

function ToolIcon({ name }: { name: string }) {
  switch (name) {
    case "Figma":
      return <SiFigma className="h-7 w-7 text-[#F24E1E]" aria-label={name} />;
    case "Django":
      return <SiDjango className="h-7 w-7 text-[#092E20]" aria-label={name} />;
    case "Node.js":
      return <SiNodedotjs className="h-7 w-7 text-[#5FA04E]" aria-label={name} />;
    case "Tailwind CSS":
      return (
        <SiTailwindcss className="h-7 w-7 text-[#06B6D4]" aria-label={name} />
      );
    case "Python":
      return <SiPython className="h-7 w-7 text-[#3776AB]" aria-label={name} />;
    case "MySQL":
      return <SiMysql className="h-7 w-7 text-[#4479A1]" aria-label={name} />;
    case "Excel":
      return (
        <FaFileExcel className="h-7 w-7 text-[#217346]" aria-label={name} />
      );
    case "MongoDB":
      return (
        <SiMongodb className="h-7 w-7 text-[#47A248]" aria-label={name} />
      );
    default:
      return <SiGithub className="h-7 w-7 text-[#181717]" aria-label={name} />;
  }
}

function SoftSkillIcon({ icon }: { icon: SoftSkillItem["icon"] }) {
  switch (icon) {
    case "team":
      return <FiUsers className="h-4 w-4 text-[#E94B91]" />;
    case "listen":
      return <FiHeadphones className="h-4 w-4 text-[#E94B91]" />;
    case "empathy":
      return <FiHeart className="h-4 w-4 text-[#E94B91]" />;
    case "organized":
      return <FiCheckSquare className="h-4 w-4 text-[#E94B91]" />;
    case "calm":
      return <FiFeather className="h-4 w-4 text-[#E94B91]" />;
  }
}

function SoftSkillCard({ skill }: { skill: SoftSkillItem }) {
  return (
    <div className="group/soft flex h-full w-full flex-col justify-between rounded-2xl border border-[#F7D7E5] bg-white p-5 text-left shadow-[0_8px_22px_rgba(233,75,145,0.06)] transition-all duration-200 hover:-translate-y-1.5 hover:border-[#E94B91]/50 hover:bg-[#FFFBFD] hover:shadow-[0_16px_30px_rgba(233,75,145,0.14)]">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span
            className="text-xs font-bold text-[#D64286]"
          >
            {skill.codeIndex}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF0F6] transition-transform duration-200 group-hover/soft:scale-110">
            <SoftSkillIcon icon={skill.icon} />
          </span>
        </div>

        <p
          className={`${poppins.className} text-base font-bold text-[#25283A]`}
        >
          {skill.title}
        </p>
        <p className="mt-1.5 text-xs leading-5 text-[#68616F]">{skill.note}</p>
      </div>

      <p
        className="mt-4 border-t border-[#FCE6F0] pt-2.5 text-xs font-medium text-[#D64286]"
      >
        {skill.snippet}
      </p>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="relative overflow-hidden bg-[#ffffff] pt-14 pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Título de Habilidades DURAS */}
        <div className="mb-10 text-center">
          <h2 className="flex flex-wrap items-baseline justify-center gap-3 leading-none">
            <span
              className={`${msMadi.className} text-6xl font-normal leading-none text-[#E94B91] sm:text-7xl lg:text-8xl`}
            >
              Habilidades
            </span>
            <span
              className={`${pressStart2P.className} text-xl font-normal uppercase tracking-wider text-[#25283A] sm:text-2xl`}
            >
              DURAS
            </span>
          </h2>
        </div>

        {/* Carpetas de habilidades duras con mayor profundidad y sombra */}
        <div className="grid place-items-center gap-16 md:grid-cols-3 lg:gap-10">
          {skillFolders.map((folder) => (
            <div
              key={folder.id}
              className="group relative flex flex-col items-center justify-center pt-10"
            >
              {/* Sombra ambiental en la superficie debajo del folder */}
              <div className="pointer-events-none absolute -bottom-2 h-6 w-48 rounded-full bg-[#E94B91]/20 blur-xl transition-all duration-300 ease-out group-hover:w-56 group-hover:bg-[#E94B91]/30" />

              <div className="file relative z-20 h-40 w-60 origin-bottom cursor-pointer [perspective:1500px] transition-transform duration-300 ease-out group-hover:-translate-y-1.5">
                {/* Parte trasera del folder con pestaña y sombra profunda */}
                <div className="relative h-full w-full origin-top rounded-2xl rounded-tl-none bg-[#E94B91] shadow-[0_18px_34px_-10px_rgba(233,75,145,0.38),0_6px_14px_-4px_rgba(37,40,58,0.14)] transition-all duration-300 ease-out group-hover:shadow-[0_26px_46px_-10px_rgba(233,75,145,0.48),0_10px_20px_-6px_rgba(37,40,58,0.18)] after:absolute after:bottom-[99%] after:left-0 after:h-4 after:w-20 after:rounded-t-2xl after:bg-[#E94B91] after:shadow-[0_-4px_10px_rgba(233,75,145,0.2)] before:absolute before:-top-[15px] before:left-[75.5px] before:h-4 before:w-4 before:bg-[#E94B91] before:[clip-path:polygon(0_35%,0%_100%,50%_100%)]">
                  <span className="absolute -top-3.5 left-3 z-10 text-[10px] font-bold uppercase tracking-wider text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]">
                    {folder.tabLabel}
                  </span>
                </div>

                {/* Hojas / capas interiores con profundidad escalonada */}
                <div className="pointer-events-none absolute inset-1 origin-bottom rounded-2xl bg-[#FCE7F1] shadow-[inset_0_2px_6px_rgba(233,75,145,0.18)] transition-all duration-300 ease-out select-none group-hover:[transform:rotateX(-20deg)]" />
                <div className="pointer-events-none absolute inset-1 origin-bottom rounded-2xl bg-[#FFF2F7] shadow-[0_-2px_8px_rgba(37,40,58,0.06)] transition-all duration-300 ease-out group-hover:[transform:rotateX(-30deg)]" />
                <div className="pointer-events-none absolute inset-1 origin-bottom rounded-2xl bg-white shadow-[0_-3px_10px_rgba(37,40,58,0.08)] transition-all duration-300 ease-out group-hover:[transform:rotateX(-38deg)]" />

                {/* Íconos reales con movimiento al abrir la carpeta y hover individual */}
                <div className="absolute inset-x-2 top-4 z-10 flex items-center justify-center gap-3 transition-all duration-300 ease-out group-hover:z-30 group-hover:-translate-y-10">
                  {folder.tools.map((tool, idx) => (
                    <div
                      key={tool.name}
                      title={tool.name}
                      className={`group/icon relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl border border-[#F6D5E4] bg-white shadow-[0_8px_18px_rgba(37,40,58,0.12),0_2px_6px_rgba(233,75,145,0.16)] transition-all duration-200 ease-out ${
                        iconFolderMotion[idx] ?? ""
                      } hover:z-40 hover:!-translate-y-4 hover:!scale-125 hover:!rotate-0 hover:border-[#E94B91] hover:shadow-[0_14px_24px_rgba(233,75,145,0.32)]`}
                    >
                      <ToolIcon name={tool.name} />

                      <span className="pointer-events-none absolute -top-7 whitespace-nowrap rounded-full bg-[#25283A] px-2.5 py-0.5 text-[10px] font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover/icon:-top-8 group-hover/icon:opacity-100">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Tapa frontal en rosado más claro con sombras de volumen */}
                <div className="pointer-events-none absolute bottom-0 z-20 flex h-[154px] w-full origin-bottom items-end rounded-2xl rounded-tr-none bg-gradient-to-t from-[#F78FB8] to-[#FFA6C9] p-3.5 shadow-[0_-6px_14px_rgba(37,40,58,0.1),0_12px_22px_-6px_rgba(233,75,145,0.35),inset_0_1px_0_rgba(255,255,255,0.65)] transition-all duration-300 ease-out after:absolute after:bottom-[99%] after:right-0 after:h-[16px] after:w-[146px] after:rounded-t-2xl after:bg-[#FFA6C9] after:shadow-[0_-3px_8px_rgba(37,40,58,0.06)] before:absolute before:-top-[10px] before:right-[142px] before:size-3 before:bg-[#FFA6C9] before:[clip-path:polygon(100%_14%,50%_100%,100%_100%)] group-hover:shadow-[0_18px_30px_-6px_rgba(233,75,145,0.42),inset_0_20px_36px_rgba(255,240,246,0.6),inset_0_-18px_32px_rgba(233,75,145,0.3)] group-hover:[transform:rotateX(-46deg)_translateY(1px)]">
                  <span className="text-xs font-bold tracking-wide text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.22)]">
                    {folder.title}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Título y tarjetas de Habilidades BLANDAS: 3 arriba y 2 centradas debajo */}
        <div className="mx-auto mt-24 max-w-5xl">
          <div className="mb-10 text-center">
            <h3 className="flex flex-wrap items-baseline justify-center gap-3 leading-none">
              <span
                className={`${msMadi.className} text-6xl font-normal leading-none text-[#E94B91] sm:text-7xl lg:text-8xl`}
              >
                Habilidades
              </span>
              <span
                className={`${poppins.className} text-2xl font-bold uppercase tracking-wide text-[#25283A] sm:text-3xl`}
              >
                BLANDAS
              </span>
            </h3>
          </div>

          <div className="flex flex-col gap-5">
            {/* Fila superior: 3 tarjetas */}
            <div className="grid gap-5 md:grid-cols-3">
              {topSoftSkills.map((skill) => (
                <SoftSkillCard key={skill.title} skill={skill} />
              ))}
            </div>

            {/* Fila inferior: 2 tarjetas centradas debajo de las 3 */}
            <div className="mx-auto grid w-full gap-5 md:w-2/3 md:grid-cols-2">
              {bottomSoftSkills.map((skill) => (
                <SoftSkillCard key={skill.title} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}