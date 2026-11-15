import {
  formacionesHeader,
  formaciones,
  whatsappLink,
  type Formacion,
  type NivelFormacion,
} from "@/src/data/content";

const cormorant = { fontFamily: "var(--font-cormorant), serif" };

const whatsappNivel = (formacion: string, nivel: string) =>
  whatsappLink(
    `Hola Jimena! Me gustaría consultar sobre la formación de ${formacion} · ${nivel} 🌿`
  );

export default function Formaciones() {
  return (
    <>
      {/* Encabezado */}
      <section
        id="formaciones"
        className="bg-violeta text-blanco px-16 pt-28 pb-20 max-lg:px-10 max-lg:pt-20 max-lg:pb-16 max-md:px-6"
      >
        <div className="max-w-[1200px] mx-auto">
          <p className="font-titulo font-light text-[0.7rem] tracking-[0.25em] uppercase text-arena-light mb-4">
            {formacionesHeader.eyebrow}
          </p>
          <span className="block w-12 h-px bg-arena-light mb-8" />
          <h2
            className="font-titulo font-medium leading-[1.15] tracking-[-0.015em] text-blanco mb-6"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.6rem)" }}
          >
            {formacionesHeader.titulo[0]}
            <br />
            {formacionesHeader.titulo[1]}
            <em className="titulo-acento !text-arena-light">{formacionesHeader.titulo[2]}</em>
          </h2>
          <p
            className="italic leading-[1.85] max-w-[560px] mb-10"
            style={{ ...cormorant, fontSize: "1.1rem", color: "rgba(255,255,255,0.85)" }}
          >
            {formacionesHeader.texto}
          </p>

          {/* Accesos a cada formación */}
          <nav className="flex flex-wrap gap-3" aria-label="Formaciones">
            {formaciones.map((f) => (
              <a
                key={f.id}
                href={`#${f.id}`}
                className="py-2.5 px-6 rounded-full border border-[rgba(255,255,255,0.35)] font-titulo font-normal
                           text-[0.75rem] tracking-[0.12em] uppercase text-blanco no-underline
                           transition-all duration-300 hover:bg-blanco hover:text-violeta hover:border-blanco"
              >
                {f.nombre}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Una franja por formación */}
      {formaciones.map((f, i) => (
        <BloqueFormacion key={f.id} formacion={f} alterno={i % 2 === 1} />
      ))}
    </>
  );
}

function BloqueFormacion({ formacion: f, alterno }: { formacion: Formacion; alterno: boolean }) {
  return (
    <section
      id={f.id}
      className="scroll-mt-20 px-16 py-24 max-lg:px-10 max-lg:py-16 max-md:px-6"
      style={{
        background: alterno
          ? "linear-gradient(170deg, var(--lavanda-pale) 0%, var(--crema) 100%)"
          : "var(--crema)",
      }}
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-[1fr_1.45fr] gap-16 max-lg:grid-cols-1 max-lg:gap-10">
        {/* Info general */}
        <div className="lg:sticky lg:top-28 self-start">
          <p className="eyebrow">{f.eyebrow}</p>
          <span className="divisor" />
          <h3
            className="font-titulo font-medium tracking-[-0.015em] text-negro leading-[1.1] mb-5"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)" }}
          >
            {f.nombre}
          </h3>
          <p className="italic leading-[1.8] text-gris mb-8" style={{ ...cormorant, fontSize: "1.1rem" }}>
            {f.bajada}
          </p>

          <div className="font-titulo font-normal text-[0.75rem] tracking-[0.12em] uppercase text-violeta mb-2">
            Modalidad
          </div>
          <p className="italic text-negro mb-6" style={{ ...cormorant, fontSize: "1.05rem" }}>
            {f.modalidad}
          </p>

          <div className="font-titulo font-normal text-[0.75rem] tracking-[0.12em] uppercase text-violeta mb-2">
            Incluye
          </div>
          <ul className="flex flex-col gap-1.5 list-none">
            {f.incluye.map((item) => (
              <li
                key={item}
                className="relative pl-5 italic text-negro"
                style={{ ...cormorant, fontSize: "1.05rem" }}
              >
                <span className="absolute left-0 not-italic text-arena">–</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Camino de niveles */}
        <ol className="relative flex flex-col gap-8 list-none">
          {f.niveles.map((n, i) => (
            <Nivel
              key={n.titulo}
              formacion={f.nombre}
              nivel={n}
              ultimo={i === f.niveles.length - 1}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}

function Nivel({
  formacion,
  nivel: n,
  ultimo,
}: {
  formacion: string;
  nivel: NivelFormacion;
  ultimo: boolean;
}) {
  const datos = [
    { label: "Cursada", valor: n.cursada },
    { label: "Requisito", valor: n.requisito },
  ].filter((d) => d.valor);

  return (
    <li className="relative flex gap-6 max-md:gap-4">
      {/* Tramo del camino hasta el nivel siguiente: el último nivel cierra el camino */}
      {!ultimo && (
        <span
          className="absolute left-6 top-6 -bottom-8 w-px bg-violeta-mid/40 max-md:left-5 max-md:top-5"
          aria-hidden="true"
        />
      )}
      {/* Círculo del camino */}
      <div
        className={`relative z-10 shrink-0 w-12 h-12 max-md:w-10 max-md:h-10 rounded-full flex items-center justify-center
                    font-titulo font-medium text-[0.95rem] max-md:text-[0.85rem]
                    ${n.proximamente ? "bg-crema border border-dashed border-violeta-mid text-violeta-mid" : "bg-violeta text-blanco"}`}
      >
        {n.numero}
      </div>

      {/* Tarjeta del nivel */}
      <div
        className={`flex-1 flex flex-col gap-4 p-8 max-md:p-6 rounded-lg border transition-all duration-300
                    ${
                      n.proximamente
                        ? "border-dashed border-[rgba(128,104,139,0.3)] bg-transparent"
                        : "bg-blanco border-[rgba(128,104,139,0.1)] hover:shadow-[0_16px_36px_rgba(128,104,139,0.1)]"
                    }`}
      >
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <div className="font-titulo font-medium tracking-[-0.01em] text-negro text-[1.25rem]">
            {n.titulo}
          </div>
          {n.proximamente && (
            <span className="font-titulo font-light text-[0.68rem] tracking-[0.18em] uppercase text-violeta">
              Próximamente
            </span>
          )}
        </div>

        <p className="italic leading-[1.7] text-gris" style={{ ...cormorant, fontSize: "1.02rem" }}>
          {n.desc}
        </p>

        {n.temas && n.temas.length > 0 && (
          <div>
            <div className="font-titulo font-normal text-[0.7rem] tracking-[0.14em] uppercase text-violeta mb-2">
              Qué vamos a ver
            </div>
            <ul className="columns-2 max-md:columns-1 gap-x-6 list-none">
              {n.temas.map((t) => (
                <li
                  key={t}
                  className="relative pl-4 mb-2 leading-[1.35] text-negro break-inside-avoid"
                  style={{ ...cormorant, fontSize: "1rem" }}
                >
                  <span className="absolute left-0 text-arena">·</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {datos.length > 0 && (
          <dl className="flex flex-col border-t border-[rgba(128,104,139,0.12)]">
            {datos.map((d) => (
              <div
                key={d.label}
                className="flex items-baseline justify-between gap-6 py-2.5 border-b border-[rgba(128,104,139,0.12)] max-md:flex-col max-md:gap-0.5"
              >
                <dt className="font-titulo font-light text-[0.7rem] tracking-[0.14em] uppercase text-gris shrink-0">
                  {d.label}
                </dt>
                <dd className="text-negro text-right max-md:text-left" style={{ ...cormorant, fontSize: "1.02rem" }}>
                  {d.valor}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Valor y acciones */}
        <div className="flex items-center justify-between gap-4 flex-wrap pt-1">
          {n.proximamente ? (
            <span />
          ) : n.valor ? (
            <span className="text-violeta" style={{ ...cormorant, fontSize: "1.35rem" }}>
              {n.valor}
            </span>
          ) : (
            <span className="italic text-gris" style={{ ...cormorant, fontSize: "1.1rem" }}>
              Valor: próximamente 2027
            </span>
          )}
          <div className="flex items-center gap-5 flex-wrap">
            {n.link && (
              <a
                href={n.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-titulo font-normal text-[0.72rem] tracking-[0.12em] uppercase text-violeta no-underline
                           inline-flex items-center gap-1.5 group"
              >
                Programa completo
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
            )}
            <a
              href={whatsappNivel(formacion, n.titulo)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center py-2.5 px-6 rounded-full font-titulo font-normal
                         text-[0.75rem] tracking-[0.1em] uppercase no-underline
                         transition-all duration-300 border
                         text-violeta border-violeta hover:bg-violeta hover:text-blanco"
            >
              {n.valor === null && !n.proximamente ? "Consultar valor" : "Consultar"}
            </a>
          </div>
        </div>
      </div>
    </li>
  );
}
