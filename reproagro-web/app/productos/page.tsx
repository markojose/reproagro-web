import type { Metadata } from "next";
import { whatsappGeneral, whatsappLink, whatsappLink as wl } from "@/config/contacto";

export const metadata: Metadata = {
  title: "Productos y servicios",
  description: "Catálogo de productos e insumos agroveterinarios de ReproAgro.",
};

// TODO: reemplazar por el catálogo real. Se puede migrar a leer desde
// la base del ERP más adelante sin cambiar el resto de esta página.
const categorias = [
  {
    nombre: "Grandes animales",
    productos: [
      { nombre: "Reproducción bovina y equina", detalle: "Servicios de asistencia reproductiva." },
      { nombre: "Sanidad de campo", detalle: "Vacunas, antiparasitarios y control sanitario." },
    ],
  },
  {
    nombre: "Mascotas",
    productos: [
      { nombre: "Consulta general", detalle: "Chequeos, vacunación y seguimiento." },
      { nombre: "Alimento balanceado", detalle: "Distintas marcas y presentaciones." },
    ],
  },
  {
    nombre: "Insumos agro",
    productos: [
      { nombre: "Productos para el campo", detalle: "Consultá disponibilidad y precios." },
    ],
  },
];

export default function ProductosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-tierra">Productos y servicios</h1>
      <p className="text-tierra-soft mt-2">
        Consultanos disponibilidad y precios por WhatsApp — te respondemos rápido.
      </p>

      <div className="mt-10 space-y-12">
        {categorias.map((cat) => (
          <div key={cat.nombre}>
            <h2 className="font-display text-xl font-semibold text-campo">{cat.nombre}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {cat.productos.map((p) => (
                <div
                  key={p.nombre}
                  className="rounded-2xl bg-white border border-tierra/10 p-5 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-tierra">{p.nombre}</h3>
                    <p className="text-sm text-tierra-soft mt-1">{p.detalle}</p>
                  </div>
                  <a
                    href={wl({
                      ...whatsappGeneral,
                      mensajePredefinido: `Hola, quería consultar sobre: ${p.nombre}`,
                    })}
                    className="mt-4 text-sm font-semibold text-campo hover:text-campo-dark"
                  >
                    Consultar por WhatsApp →
                  </a>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
