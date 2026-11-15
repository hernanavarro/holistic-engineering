import type { Metadata } from "next";
import Formaciones from "@/src/components/Formaciones";

export const metadata: Metadata = {
  title: "Formaciones",
  description:
    "Formaciones en Tarot Evolutivo, Registros Akáshicos (Nivel I a III) y Reiki Usui (Nivel I a Maestría) y Reiki Kundalini, presenciales en Córdoba y online.",
};

export default function Page() {
  return <Formaciones />;
}
