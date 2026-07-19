import Link from "next/link";
import Image from "next/image";
import { whatsappGeneral, whatsappLink } from "@/config/contacto";

const especies = [
  { emoji: "🐴", nombre: "Equinos" },
  { emoji: "🐄", nombre: "Bovinos" },
  { emoji: "🐕", nombre: "Perros" },
  { emoji: "🐈", nombre: "Gatos" },
];

const servicios = [
  {
    titulo: "Grandes animales",
    detalle: "Reproducción, sanidad y asistencia para bovinos y equinos.",
  },
  {
    titulo: "Mascotas",
    detalle: "Consultas, vacunación y atención general para perros y gatos.",
  },
  {
    titulo: "Insumos agroveterinarios",
    detalle: "Productos para el campo y la clínica, con asesoramiento.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pt-16 pb-20 grid gap-10 sm:grid-cols-2 items-center">
        <div>
          <p className="inline-block rounded-badge bg-sol-light text-sol-dark text-xs font-semibold px-3 py-1 mb-4">
            San Vicente, Misiones
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-tierra leading-tight">
            Atención veterinaria de campo y de mascota, en el mismo lugar.
          </h1>
          <p className="mt-5 text-tierra-soft text-lg">
            ReproAgro acompaña a productores y familias de San Vicente con atención
            a grandes y pequeños animales, insumos agroveterinarios y respuesta
            rápida ante urgencias.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(whatsappGeneral)}
              className="rounded-badge bg-campo text-white font-semibold px-6 py-3 hover:bg-campo-dark transition-colors"
            >
              Consultar por WhatsApp
            </a>
            <Link
              href="/sucursales"
              className="rounded-badge border border-campo text-campo font-semibold px-6 py-3 hover:bg-campo-light transition-colors"
            >
              Ver sucursales
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            {especies.map((e) => (
              <div
                key={e.nombre}
                className="flex items-center gap-2 rounded-badge bg-white border border-tierra/10 px-4 py-2 text-sm text-tierra-soft"
              >
                <span className="text-xl" aria-hidden="true">{e.emoji}</span>
                {e.nombre}
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-campo-light flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="ReproAgro Clínica Veterinaria"
              width={280}
              height={280}
              className="rounded-full"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-white border-y border-tierra/10">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="font-display text-2xl font-semibold text-tierra mb-8">
            Qué encontrás en ReproAgro
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {servicios.map((s) => (
              <div key={s.titulo} className="rounded-2xl bg-hueso p-6 border border-tierra/10">
                <h3 className="font-display font-semibold text-tierra text-lg">{s.titulo}</h3>
                <p className="text-tierra-soft text-sm mt-2">{s.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-tierra">
          ¿Tenés una urgencia con tu animal?
        </h2>
        <p className="text-tierra-soft mt-2">
          Llamanos directamente, te atendemos lo antes posible.
        </p>
        <Link
          href="/contacto"
          className="inline-block mt-6 rounded-badge bg-sol text-tierra font-semibold px-6 py-3 hover:bg-sol-dark hover:text-white transition-colors"
        >
          Ver formas de contacto
        </Link>
      </section>
    </>
  );
}
