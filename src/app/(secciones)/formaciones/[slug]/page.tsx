import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProgramaFormacion from "@/src/components/ProgramaFormacion";
import { programasFormacion } from "@/src/data/content";

type Props = { params: Promise<{ slug: string }> };

const buscar = (slug: string) => programasFormacion.find((p) => p.nivel.slug === slug);

export function generateStaticParams() {
  return programasFormacion.map((p) => ({ slug: p.nivel.slug! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = buscar((await params).slug);
  if (!p) return {};
  const { programa } = p.nivel;
  return {
    title: `${programa!.titulo} · ${p.nivel.titulo}`,
    description: programa!.frase,
  };
}

export default async function Page({ params }: Props) {
  const p = buscar((await params).slug);
  if (!p) notFound();
  return <ProgramaFormacion formacion={p.formacion} nivel={p.nivel} />;
}
