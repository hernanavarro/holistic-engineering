import { membresiaHeader, metanoia } from "@/src/data/content";

const cormorant = { fontFamily: "var(--font-cormorant), serif" };

export default function Membresia() {
  return (
    <section
      id="membresia"
      className="px-16 py-28 max-lg:px-10 max-lg:py-20 max-md:px-6"
      style={{
        background:
          "linear-gradient(160deg, var(--crema) 0%, var(--lavanda-pale) 100%)",
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="max-w-[580px] mb-16">
          <p className="eyebrow">{membresiaHeader.eyebrow}</p>
          <span className="divisor" />
          <h2 className="titulo-seccion">
            {membresiaHeader.titulo[0]}
            <br />
            {membresiaHeader.titulo[1]}
            <em>{membresiaHeader.titulo[2]}</em>
          </h2>
          <p className="texto-seccion">{membresiaHeader.texto}</p>
        </div>

        {/* Card Metanoia: info a la izquierda, precio y suscripción a la derecha */}
        <div
          className="grid grid-cols-[1.5fr_1fr] max-lg:grid-cols-1 rounded-xl overflow-hidden
                     bg-violeta text-blanco shadow-[0_24px_50px_-20px_rgba(128,104,139,0.45)]"
        >
          {/* Info */}
          <div className="flex flex-col gap-5 p-14 max-md:p-8">
            <div className="font-titulo font-light text-[0.7rem] tracking-[0.2em] uppercase text-[rgba(255,255,255,0.7)]">
              {metanoia.tipo}
            </div>
            <div className="font-titulo font-medium tracking-[0.12em] uppercase text-blanco text-[2rem]">
              {metanoia.nombre}
            </div>
            <p
              className="italic leading-[1.7] text-[1.1rem] text-[rgba(255,255,255,0.88)] max-w-[560px]"
              style={cormorant}
            >
              {metanoia.resumen}
            </p>
            <ul className="grid grid-cols-2 max-md:grid-cols-1 gap-x-8 gap-y-3 list-none mt-2">
              {metanoia.items.map((item) => (
                <li
                  key={item}
                  className="relative pl-5 italic leading-[1.5] text-[0.98rem] text-[rgba(255,255,255,0.82)]"
                  style={cormorant}
                >
                  <span className="absolute left-0 not-italic text-arena-light">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Precio y suscripción */}
          <div
            className="flex flex-col justify-center items-center text-center gap-4 p-14 max-md:p-8
                       bg-[rgba(255,255,255,0.07)] border-l border-[rgba(255,255,255,0.15)]
                       max-lg:border-l-0 max-lg:border-t"
          >
            <div className="font-titulo font-light text-[0.7rem] tracking-[0.2em] uppercase text-[rgba(255,255,255,0.7)]">
              Precio mensual
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-titulo font-medium text-arena-light leading-none text-[clamp(2.2rem,4vw,2.8rem)]">
                {metanoia.precio}
              </span>
              <span className="font-titulo font-light text-[0.85rem] tracking-[0.08em] text-[rgba(255,255,255,0.75)]">
                {metanoia.periodo}
              </span>
            </div>
            <a
              href={metanoia.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[280px] mt-2 text-center py-3 px-6 rounded-full font-titulo font-normal
                         text-[0.78rem] tracking-[0.1em] uppercase no-underline
                         transition-all duration-300 border
                         bg-blanco text-violeta border-blanco hover:bg-lavanda hover:-translate-y-0.5"
            >
              {metanoia.cta.label}
            </a>
            <p className="italic text-[0.95rem] text-[rgba(255,255,255,0.7)]" style={cormorant}>
              {metanoia.nota}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
