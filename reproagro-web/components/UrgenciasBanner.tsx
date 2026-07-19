import { urgencias, telLink } from "@/config/contacto";

export default function UrgenciasBanner() {
  return (
    <div className="bg-sol text-tierra text-sm font-medium">
      <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-center gap-2 text-center">
        <span>¿Es una urgencia?</span>
        <a
          href={telLink(urgencias)}
          className="underline underline-offset-2 font-semibold hover:opacity-80"
        >
          Llamar ahora: {urgencias.numero}
        </a>
      </div>
    </div>
  );
}
