import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description: "Conocé a ReproAgro, clínica veterinaria de San Vicente, Misiones.",
};

export default function NosotrosPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-tierra">Nosotros</h1>
      <p className="text-tierra-soft mt-4 leading-relaxed">
        {/* TODO: reemplazar este texto con la historia real del negocio */}
        ReproAgro nació en San Vicente, Misiones, para dar una respuesta que en
        la zona hacía falta: un mismo lugar de confianza tanto para el productor
        que necesita atención de sus animales de campo, como para la familia que
        busca cuidar a su mascota. Con dos sucursales, acompañamos el día a día
        del campo y del hogar con atención profesional y cercana.
      </p>
      <p className="text-tierra-soft mt-4 leading-relaxed">
        {/* TODO: completar con valores, historia o formación del equipo */}
        Trabajamos con foco en la salud reproductiva y general de grandes
        animales, y en la atención de perros y gatos, además de ofrecer los
        insumos agroveterinarios que el productor necesita para su campo.
      </p>
    </section>
  );
}
