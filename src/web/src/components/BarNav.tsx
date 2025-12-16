import { useLocation } from "react-router-dom";

interface BarNavProps {
  barId: string;
  barName: string;
  onLogout: () => void;
}

export default function BarNav({ barId, barName, onLogout }: BarNavProps) {
  const location = useLocation();

  const links = [
    { path: "/stock", label: "Estoque" },
    { path: "/menu", label: "Cardápio" },
    { path: "/bartender", label: "Pedidos" },
    { path: "/customers", label: "Clientes" },
    { path: "/qrcode", label: "QR Code" },
  ];

  return (
    <header className="sticky top-0 z-10 bg-dark border-b border-dark-border p-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl text-gold">{barName}</h1>
          <p className="text-cream/30 text-xs font-mono">{barId}</p>
        </div>
        <div className="flex items-center gap-6">
          <nav className="flex gap-4">
            {links.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className={`transition-colors ${
                  location.pathname === link.path
                    ? "text-gold font-medium"
                    : "text-cream/50 hover:text-gold"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            onClick={onLogout}
            className="px-4 py-2 text-cream/50 hover:text-red-400 transition-colors"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
