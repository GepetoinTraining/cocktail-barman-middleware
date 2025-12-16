import { useState, useEffect, useCallback } from "react";
import { getBarTabs, getTab, closeTab as closeTabApi } from "../api";
import BarNav from "../components/BarNav";

interface Tab {
  id: string;
  customerId: string;
  customerName: string;
  status: string;
  total: number;
  openedAt: string;
}

interface Order {
  id: string;
  recipeName: string;
  status: string;
  price: number;
  createdAt: string;
}

export default function Customers() {
  const barId = localStorage.getItem("barId") || "";
  const barName = localStorage.getItem("barName") || "";

  const [tabs, setTabs] = useState<Tab[]>([]);
  const [selectedTab, setSelectedTab] = useState<Tab | null>(null);
  const [tabOrders, setTabOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<"open" | "closed">("open");
  const [loading, setLoading] = useState(true);

  const loadTabs = useCallback(async () => {
    if (!barId) return;

    const data = await getBarTabs(barId, filter);
    setTabs(data);
    setLoading(false);
  }, [barId, filter]);

  useEffect(() => {
    loadTabs();
    const interval = setInterval(loadTabs, 10000);
    return () => clearInterval(interval);
  }, [loadTabs]);

  const loadTabDetails = async (tab: Tab) => {
    setSelectedTab(tab);
    const data = await getTab(tab.id);
    setTabOrders(data.orders || []);
  };

  const handleCloseTab = async (tabId: string) => {
    if (!confirm("Fechar esta comanda?")) return;

    await closeTabApi(tabId);
    setSelectedTab(null);
    loadTabs();
  };

  const handleLogout = () => {
    localStorage.removeItem("barId");
    localStorage.removeItem("barName");
    localStorage.removeItem("barPin");
    window.location.href = "/stock";
  };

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
      <BarNav barId={barId} barName={barName} onLogout={handleLogout} />

      <div className="max-w-6xl mx-auto p-4">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-dark-card border border-dark-border rounded-xl p-4 text-center">
            <p className="text-3xl font-light text-green-500">
              {tabs.filter((t) => t.status === "open").length}
            </p>
            <p className="text-cream/50 text-sm">Comandas abertas</p>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-4 text-center">
            <p className="text-3xl font-light text-gold">
              R${" "}
              {tabs
                .filter((t) => t.status === "open")
                .reduce((sum, t) => sum + (t.total || 0), 0)
                .toFixed(2)}
            </p>
            <p className="text-cream/50 text-sm">Total em aberto</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter("open")}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              filter === "open"
                ? "bg-gold text-dark"
                : "bg-dark-card text-cream/50"
            }`}
          >
            Abertas
          </button>
          <button
            onClick={() => setFilter("closed")}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              filter === "closed"
                ? "bg-gold text-dark"
                : "bg-dark-card text-cream/50"
            }`}
          >
            Fechadas
          </button>
        </div>

        {/* Tabs list */}
        {loading ? (
          <div className="text-center py-12 text-cream/30">Carregando...</div>
        ) : tabs.length === 0 ? (
          <div className="text-center py-12 text-cream/30">
            {filter === "open"
              ? "Nenhuma comanda aberta"
              : "Nenhuma comanda fechada"}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                onClick={() => loadTabDetails(tab)}
                className={`bg-dark-card border rounded-xl p-4 cursor-pointer transition-all hover:border-gold/50 ${
                  selectedTab?.id === tab.id
                    ? "border-gold"
                    : "border-dark-border"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-display text-xl text-cream">
                      {tab.customerName || "Cliente"}
                    </h3>
                    <p className="text-cream/40 text-sm">
                      {new Date(tab.openedAt).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      tab.status === "open"
                        ? "bg-green-500/20 text-green-500"
                        : "bg-gray-500/20 text-gray-500"
                    }`}
                  >
                    {tab.status === "open" ? "Aberta" : "Fechada"}
                  </span>
                </div>
                <p className="text-2xl text-gold font-light">
                  R$ {(tab.total || 0).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Selected tab detail */}
        {selectedTab && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <div className="bg-dark-card border border-dark-border rounded-2xl p-6 w-full max-w-lg max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="font-display text-2xl text-gold">
                    {selectedTab.customerName || "Cliente"}
                  </h2>
                  <p className="text-cream/40 text-sm">
                    Aberta às{" "}
                    {new Date(selectedTab.openedAt).toLocaleTimeString("pt-BR")}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTab(null)}
                  className="text-cream/50 hover:text-cream text-2xl"
                >
                  ×
                </button>
              </div>

              {/* Orders */}
              <div className="space-y-2 mb-6">
                {tabOrders.length === 0 ? (
                  <p className="text-cream/30 text-center py-4">
                    Nenhum pedido
                  </p>
                ) : (
                  tabOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex justify-between p-3 bg-dark rounded-lg"
                    >
                      <div>
                        <p className="text-cream">{order.recipeName}</p>
                        <p className="text-cream/40 text-xs">
                          {new Date(order.createdAt).toLocaleTimeString(
                            "pt-BR",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </p>
                      </div>
                      <p className="text-gold">
                        R$ {(order.price || 0).toFixed(2)}
                      </p>
                    </div>
                  ))
                )}
              </div>

              {/* Total */}
              <div className="border-t border-dark-border pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-cream/50">Total</span>
                  <span className="font-display text-3xl text-gold">
                    R$ {(selectedTab.total || 0).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              {selectedTab.status === "open" && (
                <button
                  onClick={() => handleCloseTab(selectedTab.id)}
                  className="w-full p-4 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500/30 transition-colors"
                >
                  Fechar comanda
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
