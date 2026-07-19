"use client";

import { useState } from "react";
import { whatsappGeneral, urgencias, whatsappLink, telLink } from "@/config/contacto";

// Nota: este formulario arma un mailto: con lo cargado, así no depende de
// un servicio de email para funcionar desde el día uno. Más adelante se
// puede reemplazar por un envío real (ej. Resend, Formspree) sin tocar el diseño.
export default function ContactoPage() {
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  const mailtoHref = `mailto:contacto@reproagro.com.ar?subject=${encodeURIComponent(
    "Consulta desde el sitio web"
  )}&body=${encodeURIComponent(`Nombre: ${nombre}\n\n${mensaje}`)}`;

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-tierra">Contacto</h1>
      <p className="text-tierra-soft mt-2">
        Elegí la vía que te resulte más cómoda. Para urgencias, mejor llamanos directamente.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          href={whatsappLink(whatsappGeneral)}
          className="rounded-2xl bg-campo text-white p-5 font-semibold hover:bg-campo-dark transition-colors"
        >
          Escribinos por WhatsApp
        </a>
        <a
          href={telLink(urgencias)}
          className="rounded-2xl bg-sol text-tierra p-5 font-semibold hover:bg-sol-dark hover:text-white transition-colors"
        >
          Llamar por urgencias
        </a>
      </div>

      <form
        action={mailtoHref}
        method="get"
        onSubmit={(e) => {
          // deja que el navegador abra el cliente de mail con lo cargado
        }}
        className="mt-10 space-y-4"
      >
        <div>
          <label htmlFor="nombre" className="block text-sm font-medium text-tierra">
            Nombre
          </label>
          <input
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="mt-1 w-full rounded-lg border border-tierra/20 px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label htmlFor="mensaje" className="block text-sm font-medium text-tierra">
            Mensaje
          </label>
          <textarea
            id="mensaje"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={5}
            className="mt-1 w-full rounded-lg border border-tierra/20 px-4 py-2 bg-white"
          />
        </div>
        <a
          href={mailtoHref}
          className="inline-block rounded-badge bg-tierra text-white font-semibold px-6 py-3 hover:opacity-90 transition-opacity"
        >
          Enviar mensaje
        </a>
      </form>
    </section>
  );
}
