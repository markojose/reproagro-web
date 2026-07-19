import { whatsappGeneral, urgencias, whatsappLink, telLink } from "@/config/contacto";

export default function Footer() {
  return (
    <footer className="bg-campo text-white mt-24">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-display font-semibold text-lg">ReproAgro</p>
          <p className="text-sm text-white/80 mt-1">Clínica Veterinaria</p>
          <p className="text-sm text-white/80 mt-3">San Vicente, Misiones, Argentina</p>
        </div>
        <div className="text-sm">
          <p className="font-semibold mb-2">Contacto</p>
          <a href={whatsappLink(whatsappGeneral)} className="block text-white/80 hover:text-white">
            WhatsApp: {whatsappGeneral.numero}
          </a>
          <a href={telLink(urgencias)} className="block text-white/80 hover:text-white mt-1">
            Urgencias: {urgencias.numero}
          </a>
        </div>
        <div className="text-sm">
          <p className="font-semibold mb-2">Sucursales</p>
          <p className="text-white/80">Sucursal 1 y Sucursal 2 — ver dirección y horarios en la sección Sucursales.</p>
        </div>
      </div>
      <div className="border-t border-white/20 text-center text-xs text-white/70 py-4">
        © {new Date().getFullYear()} ReproAgro Clínica Veterinaria.
      </div>
    </footer>
  );
}
