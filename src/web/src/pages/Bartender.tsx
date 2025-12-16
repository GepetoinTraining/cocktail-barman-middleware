import { useState, useEffect, useCallback } from "react";
import { getBarOrders, updateOrderStatus } from "../api";
import BarNav from "../components/BarNav";

interface Order {
  id: string;
  tabId: string;
  recipeName: string;
  recipeGlass: string;
  recipeTechnique: string;
  recipeSpec: { ingredientId: string; amount: number; unit: string }[];
  recipeGarnish: string;
  status: string;
  price: number;
  notes: string;
  createdAt: string;
  customerName: string;
}

const STATUS_FLOW = ["pending", "preparing", "ready", "delivered"];
const STATUS_LABELS: Record<string, string> = {
  pending: "Pendente",
  preparing: "Preparando",
  ready: "Pronto",
  delivered: "Entregue",
};
const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-500",
  preparing: "bg-blue-500",
  ready: "bg-green-500",
  delivered: "bg-gray-500",
};

export default function Bartender() {
  const barId = localStorage.getItem("barId") || "";
  const barName = localStorage.getItem("barName") || "";

  const handleLogout = () => {
    localStorage.removeItem("barId");
    localStorage.removeItem("barName");
    window.location.href = "/stock";
  };

  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<string>("active");
  const [loading, setLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    if (!barId) return;

    const data = await getBarOrders(barId);
    setOrders(data);
    setLoading(false);
  }, [barId]);

  // Poll for new orders every 5 seconds
  useEffect(() => {
    loadOrders();
    const interval = setInterval(loadOrders, 5000);
    return () => clearInterval(interval);
  }, [loadOrders]);

  const handleStatusChange = async (
    orderId: string,
    newStatus: "pending" | "preparing" | "delivered",
  ) => {
    await updateOrderStatus(orderId, newStatus);
    loadOrders();
  };

  const getNextStatus = (
    currentStatus: string,
  ): "pending" | "preparing" | "delivered" | null => {
    const idx = STATUS_FLOW.indexOf(currentStatus);
    if (idx < STATUS_FLOW.length - 1) {
      return STATUS_FLOW[idx + 1] as "pending" | "preparing" | "delivered";
    }
    return null;
  };

  const filteredOrders = orders.filter((o) => {
    if (filter === "active")
      return ["pending", "preparing", "ready"].includes(o.status);
    if (filter === "all") return true;
    return o.status === filter;
  });

  if (!barId) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center">
        <div className="text-center">
          <p className="text-cream/50">Faça login primeiro em</p>
          <a href="/stock" className="text-gold hover:underline">
            /stock
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <BarNav barId={barId} barName={barName} onLogout={handleLogout} />

      <div className="max-w-6xl mx-auto p-4">
        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {["active", "pending", "preparing", "ready", "delivered", "all"].map(
            (f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${
                  filter === f
                    ? "bg-gold text-dark"
                    : "bg-dark-card text-cream/50 hover:text-cream"
                }`}
              >
                {f === "active"
                  ? "Ativos"
                  : f === "all"
                    ? "Todos"
                    : STATUS_LABELS[f] || f}
              </button>
            ),
          )}
        </div>

        {/* Orders Grid */}
        {loading ? (
          <div className="text-center py-12 text-cream/30">Carregando...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-cream/30">Nenhum pedido</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`bg-dark-card border rounded-xl p-4 transition-all ${
                  order.status === "pending"
                    ? "border-yellow-500/50 animate-pulse"
                    : order.status === "preparing"
                      ? "border-blue-500/50"
                      : order.status === "ready"
                        ? "border-green-500/50"
                        : "border-dark-border"
                }`}
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-display text-xl text-gold">
                      {order.recipeName}
                    </h3>
                    <p className="text-cream/40 text-sm">
                      {order.customerName || "Mesa"} •{" "}
                      {new Date(order.createdAt).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs text-white ${STATUS_COLORS[order.status]}`}
                  >
                    {STATUS_LABELS[order.status]}
                  </span>
                </div>

                {/* Spec */}
                <div className="space-y-1 mb-3 text-sm">
                  {order.recipeSpec?.map((s, i) => (
                    <div key={i} className="flex justify-between text-cream/60">
                      <span className="capitalize">
                        {s.ingredientId.replace(/-/g, " ")}
                      </span>
                      <span>
                        {s.amount}
                        {s.unit}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Details */}
                <div className="flex gap-3 text-xs text-cream/40 mb-3">
                  {order.recipeGlass && <span>🥃 {order.recipeGlass}</span>}
                  {order.recipeTechnique && (
                    <span>✨ {order.recipeTechnique}</span>
                  )}
                  {order.recipeGarnish && <span>🍊 {order.recipeGarnish}</span>}
                </div>

                {/* Notes */}
                {order.notes && (
                  <div className="bg-dark/50 rounded p-2 mb-3 text-sm text-yellow-500">
                    📝 {order.notes}
                  </div>
                )}

                {/* Action */}
                {getNextStatus(order.status) && (
                  <button
                    onClick={() =>
                      handleStatusChange(order.id, getNextStatus(order.status)!)
                    }
                    className="w-full p-3 rounded-lg font-medium bg-gold text-dark hover:bg-gold-light transition-colors"
                  >
                    {order.status === "pending" && "Começar a preparar"}
                    {order.status === "preparing" && "Marcar como pronto"}
                    {order.status === "ready" && "Marcar como entregue"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
