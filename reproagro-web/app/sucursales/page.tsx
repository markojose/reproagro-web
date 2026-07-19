import type { Metadata } from "next";
import { sucursales } from "@/config/contacto";

export const metadata: Metadata = {
  title: "Sucursales",
  description: "Dirección, horarios y ubicación de las sucursales de ReproAgro en San Vicente, Misiones.",
};

export default function SucursalesPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-tierra">Sucursales</h1>
      <p className="text-tierra-soft mt-2">
        Encontranos en San Vicente, Misiones.
      </p>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        {sucursales.map((s) => (
          <div key={s.nombre} className="rounded-2xl bg-white border border-tierra/10 overflow-hidden">
            <iframe
              title={`Mapa ${s.nombre}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(s.mapsQuery)}&output=embed`}
              className="w-full h-56 border-0"
              loading="lazy"
            />
            <div className="p-5">
              <h2 className="font-display font-semibold text-tierra text-lg">{s.nombre}</h2>
              <p className="text-sm text-tierra-soft mt-1">{s.direccion}</p>
              <p className="text-sm text-tierra-soft mt-1">{s.horario}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
