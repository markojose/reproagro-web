// Editá estos datos acá — nada más en el sitio tiene números hardcodeados.
// Para agregar un número nuevo (ej. WhatsApp de una sucursal específica),
// sumá una entrada más a este array.

export type Contacto = {
  tipo: "whatsapp_general" | "urgencias" | "whatsapp_sucursal";
  numero: string; // formato internacional sin espacios, ej: +5493764399229
  label: string;
  mensajePredefinido?: string;
};

export const contactos: Contacto[] = [
  {
    tipo: "whatsapp_general",
    numero: "+5493764399229",
    label: "WhatsApp",
    mensajePredefinido: "Hola, quería hacer una consulta.",
  },
  {
    tipo: "urgencias",
    numero: "+5493764399229",
    label: "Urgencias",
  },
];

export function whatsappLink(contacto: Contacto) {
  const numero = contacto.numero.replace(/[^\d]/g, "");
  const texto = contacto.mensajePredefinido
    ? `?text=${encodeURIComponent(contacto.mensajePredefinido)}`
    : "";
  return `https://wa.me/${numero}${texto}`;
}

export function telLink(contacto: Contacto) {
  return `tel:${contacto.numero.replace(/[^\d+]/g, "")}`;
}

export const whatsappGeneral = contactos.find((c) => c.tipo === "whatsapp_general")!;
export const urgencias = contactos.find((c) => c.tipo === "urgencias")!;

// TODO: completar con la dirección y horario real de cada sucursal
export const sucursales = [
  {
    nombre: "Sucursal 1",
    direccion: "[Completar dirección] — San Vicente, Misiones",
    horario: "[Completar horario de atención]",
    mapsQuery: "ReproAgro Clínica Veterinaria San Vicente Misiones",
  },
  {
    nombre: "Sucursal 2",
    direccion: "[Completar dirección] — San Vicente, Misiones",
    horario: "[Completar horario de atención]",
    mapsQuery: "ReproAgro Clínica Veterinaria San Vicente Misiones",
  },
];
