import Link from "next/link";
import {
  whatsappLink,
  type Formacion,
  type NivelFormacion,
} from "@/src/data/content";

const cormorant = { fontFamily: "var(--font-cormorant), serif" };

function Encabezado({ eyebrow, titulo }: { eyebrow: string; titulo: string[] }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <span className="divisor" />
      <h2 className="titulo-seccion">
        {titulo[0]}
        <br />
        {titulo[1]}
        <em>{titulo[2]}</em>
      </h2>
    </>
  );
}

// Página de un nivel de formación, con el recorrido de su Canva:
// hero → qué es → para qué sirve → qué vamos a ver → cursada y valor.
export default function ProgramaFormacion({
  formacion,
  nivel,
}: {
  formacion: Formacion;
  nivel: NivelFormacion;
}) {
  const p = nivel.programa!;
  const reservar = whatsappLink(
    `Hola Jimena! Quiero reservar mi lugar en la formación de ${formacion.nombre} · ${nivel.titulo} 🌿`
  );
  const consultarValor = whatsappLink(
    `Hola Jimena! Me gustaría consultar el valor de la formación de ${formacion.nombre} · ${nivel.titulo} 🌿`
  );
  const i = formacion.niveles.indexOf(nivel);
  const siguiente = formacion.niveles.slice(i + 1).find((n) => n.slug);

  return (
    <>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden bg-violeta text-blanco px-16 pt-16 pb-28 max-lg:px-10 max-lg:pb-20 max-md:px-6"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 80% 0%, rgba(199,174,219,0.35) 0%, transparent 55%), radial-gradient(ellipse at 0% 100%, rgba(212,194,158,0.22) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-[1200px] mx-auto">
          <Link
            href={`/formaciones#${formacion.id}`}
            className="inline-flex items-center gap-2 font-titulo font-light text-[0.72rem] tracking-[0.18em] uppercase
                       text-[rgba(255,255,255,0.75)] no-underline hover:text-blanco transition-colors mb-16 max-md:mb-12"
          >
            <span aria-hidden="true">←</span> Formaciones
          </Link>

          <div className="max-w-[760px] mx-auto text-center">
            <p className="font-titulo font-light text-[0.75rem] tracking-[0.25em] uppercase text-arena-light mb-4">
              {p.eyebrow}
            </p>
            <h1
              className="italic font-light leading-[0.95] mb-8"
              style={{ ...cormorant, fontSize: "clamp(3.2rem, 9vw, 6rem)" }}
            >
              {p.titulo}
            </h1>
            <p className="font-titulo font-light text-[clamp(1.1rem,2.2vw,1.45rem)] tracking-[-0.01em] leading-[1.4] mb-10 max-w-[640px] mx-auto">
              {p.frase}
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a
                href={reservar}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blanco text-violeta px-9 py-3 rounded-full font-titulo font-medium
                           text-[0.82rem] tracking-[0.1em] uppercase no-underline transition-all duration-300
                           hover:bg-lavanda hover:-translate-y-0.5"
              >
                Reservar mi lugar
              </a>
              <a
                href="#info-y-valores"
                className="inline-block px-9 py-3 rounded-full border border-blanco text-blanco font-titulo font-normal
                           text-[0.82rem] tracking-[0.1em] uppercase no-underline transition-all duration-300
                           hover:bg-blanco hover:text-violeta hover:-translate-y-0.5"
              >
                Info y valores
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Qué es ── */}
      <section className="bg-blanco px-16 py-28 max-lg:px-10 max-lg:py-20 max-md:px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-[1.15fr_1fr] gap-20 items-start max-lg:grid-cols-1 max-lg:gap-12">
          <div>
            <Encabezado eyebrow={formacion.nombre} titulo={p.queEs.titulo} />
            {p.queEs.parrafos.map((t) => (
              <p key={t} className="texto-seccion mb-4 last:mb-0">
                {t}
              </p>
            ))}
            <p
              className="mt-8 pl-5 border-l-2 border-arena italic text-negro leading-[1.6]"
              style={{ ...cormorant, fontSize: "1.15rem" }}
            >
              {p.requisito}
            </p>
          </div>

          <div
            className="rounded-lg p-10 max-md:p-8 flex flex-col gap-5"
            style={{ background: "linear-gradient(160deg, var(--lavanda-pale) 0%, var(--crema) 100%)" }}
          >
            <span className="text-arena text-[1.6rem] leading-none" aria-hidden="true">
              ✦
            </span>
            {p.bajada.map((t, j) => (
              <p
                key={t}
                className={`italic leading-[1.7] ${j === p.bajada.length - 1 ? "text-violeta" : "text-negro"}`}
                style={{ ...cormorant, fontSize: "1.2rem" }}
              >
                {t}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ── Para qué te puede servir ── */}
      <section
        className="px-16 py-28 max-lg:px-10 max-lg:py-20 max-md:px-6"
        style={{ background: "linear-gradient(160deg, var(--crema) 0%, var(--lavanda-pale) 100%)" }}
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[580px] mb-14">
            <Encabezado eyebrow="Beneficios" titulo={["¿Para qué", "te puede ", "servir?"]} />
          </div>
          <ul className="grid grid-cols-4 gap-6 list-none max-lg:grid-cols-2 max-md:grid-cols-1">
            {p.paraQue.map((item) => (
              <li
                key={item}
                className="relative bg-blanco border border-[rgba(128,104,139,0.1)] rounded-lg p-8 overflow-hidden flex flex-col gap-4"
              >
                <span
                  className="absolute top-0 left-0 w-full h-[3px]"
                  style={{ background: "linear-gradient(90deg, var(--violeta), var(--arena))" }}
                  aria-hidden="true"
                />
                <span className="text-arena text-[1.3rem] leading-none" aria-hidden="true">
                  ✦
                </span>
                <span className="italic leading-[1.5] text-negro" style={{ ...cormorant, fontSize: "1.15rem" }}>
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Qué vamos a ver ── */}
      <section className="bg-blanco px-16 py-28 max-lg:px-10 max-lg:py-20 max-md:px-6">
        <div className="max-w-[1200px] mx-auto grid grid-cols-[1fr_1.6fr] gap-20 items-start max-lg:grid-cols-1 max-lg:gap-10">
          <div>
            <Encabezado eyebrow="Contenido" titulo={["¿Qué vamos", "a ", "ver?"]} />
            <p className="texto-seccion">Todo desde un enfoque práctico, amoroso e integrador.</p>
          </div>
          <ol className="grid grid-cols-2 gap-x-10 list-none max-md:grid-cols-1">
            {p.temario.map((t, j) => (
              <li
                key={t}
                className="flex gap-5 items-baseline py-5 border-b border-[rgba(128,104,139,0.12)]"
              >
                <span className="italic text-lavanda-viva leading-none shrink-0" style={{ ...cormorant, fontSize: "1.8rem" }}>
                  {String(j + 1).padStart(2, "0")}
                </span>
                <span className="leading-[1.45] text-negro" style={{ ...cormorant, fontSize: "1.1rem" }}>
                  {t}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Cursada, incluye y valor ── */}
      <section
        id="info-y-valores"
        className="scroll-mt-20 px-16 py-28 max-lg:px-10 max-lg:py-20 max-md:px-6"
        style={{ background: "linear-gradient(170deg, var(--lavanda-pale) 0%, var(--crema) 100%)" }}
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="max-w-[580px] mb-14">
            <Encabezado eyebrow="Info y valores" titulo={["Modalidad", "y ", "duración"]} />
          </div>
          <div className="grid grid-cols-[1.4fr_1fr] gap-6 max-lg:grid-cols-1">
            <div className="bg-blanco border border-[rgba(128,104,139,0.1)] rounded-lg p-10 max-md:p-8 grid grid-cols-2 gap-10 max-md:grid-cols-1">
              {[
                { label: "Cursada", items: p.cursada },
                { label: "Incluye", items: p.incluye },
              ].map((b) => (
                <div key={b.label}>
                  <div className="font-titulo font-normal text-[0.75rem] tracking-[0.12em] uppercase text-violeta mb-4">
                    {b.label}
                  </div>
                  <ul className="flex flex-col gap-3 list-none">
                    {b.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-6 leading-[1.45] text-negro"
                        style={{ ...cormorant, fontSize: "1.1rem" }}
                      >
                        <span className="absolute left-0 text-arena" aria-hidden="true">
                          ✦
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-violeta text-blanco rounded-lg p-10 max-md:p-8 flex flex-col justify-center items-center text-center gap-4">
              <div className="font-titulo font-light text-[0.72rem] tracking-[0.2em] uppercase opacity-75">
                Inversión
              </div>
              {nivel.valor ? (
                <div className="font-titulo font-medium text-arena-light leading-tight text-[clamp(1.6rem,3vw,2.2rem)]">
                  {nivel.valor}
                </div>
              ) : (
                <div className="italic text-arena-light" style={{ ...cormorant, fontSize: "1.6rem" }}>
                  Valor: próximamente 2027
                </div>
              )}
              <a
                href={reservar}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-[280px] mt-3 inline-block bg-blanco text-violeta px-8 py-3 rounded-full font-titulo font-medium
                           text-[0.8rem] tracking-[0.1em] uppercase no-underline transition-all duration-300
                           hover:bg-lavanda hover:-translate-y-0.5"
              >
                Reservar mi lugar
              </a>
              {!nivel.valor && (
                <a
                  href={consultarValor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-titulo font-light text-[0.72rem] tracking-[0.14em] uppercase text-[rgba(255,255,255,0.8)]
                             no-underline border-b border-[rgba(255,255,255,0.35)] pb-0.5 hover:text-blanco hover:border-blanco transition-colors"
                >
                  Consultar valor
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Navegación entre niveles ── */}
      <nav
        className="px-16 py-10 max-lg:px-10 max-md:px-6 border-t border-[rgba(128,104,139,0.12)] bg-crema"
        aria-label="Más formaciones"
      >
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-6 flex-wrap">
          <Link
            href={`/formaciones#${formacion.id}`}
            className="font-titulo font-normal text-[0.75rem] tracking-[0.12em] uppercase text-violeta no-underline"
          >
            ← Todas las formaciones
          </Link>
          {siguiente && (
            <Link
              href={`/formaciones/${siguiente.slug}`}
              className="font-titulo font-normal text-[0.75rem] tracking-[0.12em] uppercase text-violeta no-underline"
            >
              Siguiente: {formacion.nombre} · {siguiente.titulo} →
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
