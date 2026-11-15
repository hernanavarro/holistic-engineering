import type { Metadata } from "next";
import Membresia from "@/src/components/Membresia";

export const metadata: Metadata = {
  title: "Membresía",
  description:
    "Metanoia, la membresía de Ingeniería Holística para la evolución personal: un portal nuevo cada mes, encuentro en vivo y comunidad.",
};

export default function Page() {
  return <Membresia />;
}
