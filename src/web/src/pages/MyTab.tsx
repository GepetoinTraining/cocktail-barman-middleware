import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { customerLookup } from "../api";

interface Order {
  id: string;
  recipeName: string;
  status: string;
  price: number;
  createdAt: string;
}

interface TabData {
  found: boolean;
  customer: { id: string; name: string; phone: string };
  tab: { id: string; total: number; status: string } | null;
  orders: Order[];
}

const STATUS_LABELS: Record<string, string> = {
  pending: "⏳ Aguardando",
  preparing: "🍸 Preparando",
  ready: "✅ Pronto",
  delivered: "🥂 Entregue",
};

export default function MyTab() {
  const [searchParams] = useSearchParams();
  const barId = searchParams.get("bar") || "";
  const barName = searchParams.get("name") || "Bar";

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TabData | null>(null);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    if (!phone || phone.length < 10) return;

    setLoading(true);
    setError("");

    try {
      const result = await customerLookup(phone, barId);

      if (result.found) {
        setData(result);
      } else {
        setError("Número não encontrado. Verifique e tente novamente.");
      }
    } catch (e) {
      setError("Erro ao buscar. Tente novamente.");
    }

    setLoading(false);
  };

  // Auto-refresh orders every 10 seconds
  useEffect(() => {
    if (!data) return;

    const interval = setInterval(async () => {
      const result = await customerLookup(phone, barId);
      if (result.found) setData(result);
    }, 10000);

    return () => clearInterval(interval);
  }, [data, phone, barId]);

  const total = data?.orders.reduce((sum, o) => sum + (o.price || 0), 0) || 0;

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <header className="p-6 border-b border-dark-border">
        <div className="max-w-md mx-auto text-center">
          <h1 className="font-display text-2xl text-gold">
            {decodeURIComponent(barName)}
          </h1>
          <p className="text-cream/50 text-sm">Minha Comanda</p>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6">
        {!data ? (
          // Login
          <div className="animate-fade-in space-y-8">
            <div className="text-center space-y-2">
              <div className="text-6xl">📱</div>
              <h2 className="font-display text-2xl text-cream">
                Acesse sua comanda
              </h2>
              <p className="text-cream/50">Digite o número do seu telefone</p>
            </div>

            <div className="space-y-4">
              <input
                type="tel"
                placeholder="(00) 00000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="w-full p-4 text-xl text-center bg-dark-card border border-dark-border rounded-xl text-cream placeholder-cream/30"
              />

              {error && <p className="text-red-500 text-center">{error}</p>}

              <button
                onClick={handleLookup}
                disabled={loading || phone.length < 10}
                className="w-full p-4 text-lg font-medium bg-gold text-dark rounded-xl disabled:opacity-50"
              >
                {loading ? "Buscando..." : "Ver minha comanda"}
              </button>
            </div>
          </div>
        ) : (
          // Tab view
          <div className="animate-fade-in space-y-6">
            {/* Customer info */}
            <div className="text-center">
              <p className="text-cream/50">Olá,</p>
              <h2 className="font-display text-3xl text-gold">
                {data.customer.name}
              </h2>
            </div>

            {/* Total */}
            <div className="bg-dark-card border border-gold/30 rounded-2xl p-6 text-center gold-glow">
              <p className="text-cream/50 text-sm">Total</p>
              <p className="font-display text-5xl text-gold">
                R$ {total.toFixed(2)}
              </p>
            </div>

            {/* Orders */}
            <div className="space-y-3">
              <h3 className="text-cream/50 text-sm uppercase tracking-wider">
                Seus pedidos
              </h3>

              {data.orders.length === 0 ? (
                <p className="text-center text-cream/30 py-8">
                  Nenhum pedido ainda
                </p>
              ) : (
                data.orders.map((order) => (
                  <div
                    key={order.id}
                    className={`bg-dark-card border rounded-xl p-4 ${
                      order.status === "ready"
                        ? "border-green-500/50"
                        : order.status === "preparing"
                          ? "border-blue-500/50"
                          : "border-dark-border"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-display text-lg text-cream">
                          {order.recipeName}
                        </p>
                        <p className="text-sm text-cream/40">
                          {new Date(order.createdAt).toLocaleTimeString(
                            "pt-BR",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-gold">
                          R$ {(order.price || 0).toFixed(2)}
                        </p>
                        <p
                          className={`text-sm ${
                            order.status === "ready"
                              ? "text-green-500"
                              : order.status === "preparing"
                                ? "text-blue-500"
                                : order.status === "delivered"
                                  ? "text-cream/40"
                                  : "text-yellow-500"
                          }`}
                        >
                          {STATUS_LABELS[order.status] || order.status}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Refresh hint */}
            <p className="text-center text-cream/20 text-xs">
              Atualiza automaticamente a cada 10 segundos
            </p>

            {/* Logout */}
            <button
              onClick={() => setData(null)}
              className="w-full p-3 text-cream/50 hover:text-cream text-sm"
            >
              Sair
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
