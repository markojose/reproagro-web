import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/productos", label: "Productos y servicios" },
  { href: "/sucursales", label: "Sucursales" },
  { href: "/contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-hueso/95 backdrop-blur border-b border-tierra/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/logo.png"
            alt="ReproAgro Clínica Veterinaria"
            width={48}
            height={48}
            className="rounded-full"
            priority
          />
          <span className="font-display font-semibold text-lg text-tierra hidden sm:block">
            ReproAgro
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-tierra-soft">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-campo transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
