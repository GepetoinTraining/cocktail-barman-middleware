import { useState, useEffect } from "react";
import {
  createBar,
  barLogin,
  getInventory,
  updateInventory,
  getBarStats,
} from "../api";

type Stage = "auth" | "dashboard";

interface InventoryData {
  byCategory: Record<string, { id: string; name: string; inStock: boolean }[]>;
  counts: { inStock: number; outOfStock: number; total: number };
}

interface Stats {
  canMake: number;
  missingOne: number;
  totalRecipes: number;
  coverage: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  spirit: "Destilados",
  liqueur: "Licores",
  modifier: "Modificadores",
  bitters: "Bitters",
  citrus: "Cítricos",
  sweetener: "Adoçantes",
  juice: "Sucos",
  puree: "Purês",
  dairy: "Laticínios",
  carbonated: "Carbonatados",
  wine: "Vinhos",
  fresh: "Frescos",
  garnish: "Guarnições",
  other: "Outros",
  unknown: "Não Classificados",
};

const CATEGORY_ORDER = [
  "spirit",
  "liqueur",
  "modifier",
  "bitters",
  "wine",
  "citrus",
  "juice",
  "sweetener",
  "puree",
  "carbonated",
  "dairy",
  "fresh",
  "garnish",
  "other",
  "unknown",
];

export default function Stock() {
  const [stage, setStage] = useState<Stage>("auth");
  const [barId, setBarId] = useState(localStorage.getItem("barId") || "");
  const [barName, setBarName] = useState(localStorage.getItem("barName") || "");
  const [pin, setPin] = useState("");
  const [newBarName, setNewBarName] = useState("");
  const [newBarPin, setNewBarPin] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const [inventory, setInventory] = useState<InventoryData | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [showInStock, setShowInStock] = useState<"all" | "in" | "out">("all");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);

  useEffect(() => {
    if (barId && localStorage.getItem("barPin")) {
      handleLogin(barId, localStorage.getItem("barPin")!);
    }
  }, []);

  const handleLogin = async (id?: string, p?: string) => {
    const useId = id || barId;
    const usePin = p || pin;

    if (!useId || !usePin) return;
    setLoading(true);

    try {
      const bar = await barLogin(useId, usePin);
      if (bar.error) {
        alert(bar.error);
        setLoading(false);
        return;
      }

      localStorage.setItem("barId", bar.id);
      localStorage.setItem("barName", bar.name);
      localStorage.setItem("barPin", usePin);

      setBarId(bar.id);
      setBarName(bar.name);
      await loadData(bar.id);
      setStage("dashboard");
    } catch (e) {
      console.error(e);
      alert("Falha no login");
    }
    setLoading(false);
  };

  const handleCreateBar = async () => {
    if (!newBarName || newBarPin.length !== 4) return;
    setLoading(true);

    try {
      const bar = await createBar(newBarName, newBarPin);
      alert(`Bar criado!\n\nID: ${bar.id}\n\nGuarde este ID para login.`);
      localStorage.setItem("barId", bar.id);
      localStorage.setItem("barName", bar.name);
      localStorage.setItem("barPin", newBarPin);

      setBarId(bar.id);
      setBarName(bar.name);
      await loadData(bar.id);
      setStage("dashboard");
    } catch (e) {
      console.error(e);
      alert("Falha ao criar bar");
    }
    setLoading(false);
  };

  const loadData = async (id: string) => {
    const [inv, st] = await Promise.all([getInventory(id), getBarStats(id)]);
    setInventory(inv);
    setStats(st);
  };

  const handleToggleStock = async (
    ingredientId: string,
    currentlyInStock: boolean,
  ) => {
    setSaving(ingredientId);
    await updateInventory(barId, ingredientId, !currentlyInStock);
    await loadData(barId);
    setSaving(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("barId");
    localStorage.removeItem("barName");
    localStorage.removeItem("barPin");
    setBarId("");
    setBarName("");
    setPin("");
    setStage("auth");
  };

  const categories = inventory
    ? CATEGORY_ORDER.filter((cat) => inventory.byCategory[cat]?.length > 0)
    : [];

  const filteredIngredients = inventory
    ? Object.entries(inventory.byCategory)
        .filter(
          ([cat]) => selectedCategory === "all" || cat === selectedCategory,
        )
        .flatMap(([_, items]) => items)
        .filter((item) => {
          if (showInStock === "in" && !item.inStock) return false;
          if (showInStock === "out" && item.inStock) return false;
          if (
            searchTerm &&
            !item.name.toLowerCase().includes(searchTerm.toLowerCase())
          )
            return false;
          return true;
        })
        .sort((a, b) => a.name.localeCompare(b.name))
    : [];

  const groupedIngredients =
    inventory && selectedCategory === "all"
      ? CATEGORY_ORDER.filter((cat) => inventory.byCategory[cat]?.length > 0)
          .map((cat) => ({
            category: cat,
            label: CATEGORY_LABELS[cat] || cat,
            items: inventory.byCategory[cat]
              .filter((item) => {
                if (showInStock === "in" && !item.inStock) return false;
                if (showInStock === "out" && item.inStock) return false;
                if (
                  searchTerm &&
                  !item.name.toLowerCase().includes(searchTerm.toLowerCase())
                )
                  return false;
                return true;
              })
              .sort((a, b) => a.name.localeCompare(b.name)),
          }))
          .filter((group) => group.items.length > 0)
      : null;

  return (
    <div className="min-h-screen bg-dark">
      {/* AUTH */}
      {stage === "auth" && (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="w-full max-w-md animate-fade-in space-y-10">
            <div className="text-center space-y-4">
              <h1 className="font-display text-4xl text-gold">
                Gestão de Estoque
              </h1>
              <p className="text-cream/50">Cocktail Barman Middleware</p>
            </div>

            {!showCreate ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    Bar ID
                  </label>
                  <input
                    type="text"
                    placeholder="bar_xxxxxxxxxxxx"
                    value={barId}
                    onChange={(e) => setBarId(e.target.value)}
                    className="w-full p-4 rounded-lg text-cream"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    PIN
                  </label>
                  <input
                    type="password"
                    placeholder="••••"
                    maxLength={4}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full p-4 rounded-lg text-cream text-center tracking-[1em]"
                  />
                </div>
                <button
                  onClick={() => handleLogin()}
                  disabled={loading || !barId || pin.length !== 4}
                  className="w-full p-4 font-medium bg-gold text-dark rounded-lg
                           disabled:opacity-30 hover:bg-gold-light transition-all mt-6"
                >
                  {loading ? "Entrando..." : "Entrar"}
                </button>
                <button
                  onClick={() => setShowCreate(true)}
                  className="w-full p-4 text-cream/50 hover:text-gold transition-colors"
                >
                  Criar novo bar
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    Nome do Bar
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: De Richter's"
                    value={newBarName}
                    onChange={(e) => setNewBarName(e.target.value)}
                    className="w-full p-4 rounded-lg text-cream"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    PIN (4 dígitos)
                  </label>
                  <input
                    type="password"
                    placeholder="••••"
                    maxLength={4}
                    value={newBarPin}
                    onChange={(e) => setNewBarPin(e.target.value)}
                    className="w-full p-4 rounded-lg text-cream text-center tracking-[1em]"
                  />
                </div>
                <button
                  onClick={handleCreateBar}
                  disabled={loading || !newBarName || newBarPin.length !== 4}
                  className="w-full p-4 font-medium bg-gold text-dark rounded-lg
                           disabled:opacity-30 hover:bg-gold-light transition-all mt-6"
                >
                  {loading ? "Criando..." : "Criar Bar"}
                </button>
                <button
                  onClick={() => setShowCreate(false)}
                  className="w-full p-4 text-cream/50 hover:text-gold transition-colors"
                >
                  Voltar ao login
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DASHBOARD */}
      {stage === "dashboard" && (
        <div className="animate-fade-in">
          {/* Header */}
          <header className="sticky top-0 z-10 bg-dark border-b border-dark-border p-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div>
                <h1 className="font-display text-2xl text-gold">{barName}</h1>
                <p className="text-cream/30 text-xs font-mono">{barId}</p>
              </div>
              <div className="flex items-center gap-6">
                <nav className="flex gap-4">
                  <a href="/stock" className="text-gold font-medium">
                    Estoque
                  </a>
                  <a
                    href="/menu"
                    className="text-cream/50 hover:text-gold transition-colors"
                  >
                    Cardápio
                  </a>
                  <a
                    href="/bartender"
                    className="text-cream/50 hover:text-gold transition-colors"
                  >
                    Pedidos
                  </a>
                  <a
                    href="/qrcode"
                    className="text-cream/50 hover:text-gold transition-colors"
                  >
                    QR Code
                  </a>
                </nav>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-cream/50 hover:text-red-400 transition-colors"
                >
                  Sair
                </button>
              </div>
            </div>
          </header>

          <div className="max-w-6xl mx-auto p-4 space-y-6">
            {/* Stats */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-dark-card border border-dark-border rounded-xl p-6 text-center">
                  <p className="text-4xl font-light text-green-500">
                    {stats.canMake}
                  </p>
                  <p className="text-cream/50 text-sm mt-1">Drinks possíveis</p>
                </div>
                <div className="bg-dark-card border border-dark-border rounded-xl p-6 text-center">
                  <p className="text-4xl font-light text-yellow-500">
                    {stats.missingOne}
                  </p>
                  <p className="text-cream/50 text-sm mt-1">
                    Falta 1 ingrediente
                  </p>
                </div>
                <div className="bg-dark-card border border-dark-border rounded-xl p-6 text-center">
                  <p className="text-4xl font-light text-cream">
                    {stats.totalRecipes}
                  </p>
                  <p className="text-cream/50 text-sm mt-1">
                    Total de receitas
                  </p>
                </div>
                <div className="bg-dark-card border border-gold/30 rounded-xl p-6 text-center gold-glow">
                  <p className="text-4xl font-light text-gold">
                    {stats.coverage}%
                  </p>
                  <p className="text-cream/50 text-sm mt-1">Cobertura</p>
                </div>
              </div>
            )}

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px]">
                <input
                  type="text"
                  placeholder="Buscar ingrediente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 rounded-lg text-cream"
                />
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="p-3 bg-dark-card border border-dark-border rounded-lg text-cream"
              >
                <option value="all">Todas categorias</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {CATEGORY_LABELS[cat] || cat}
                  </option>
                ))}
              </select>

              <div className="flex rounded-lg overflow-hidden border border-dark-border">
                {[
                  { value: "all", label: "Todos" },
                  { value: "in", label: "Em estoque" },
                  { value: "out", label: "Em falta" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setShowInStock(opt.value as any)}
                    className={`px-4 py-2 text-sm transition-colors ${
                      showInStock === opt.value
                        ? "bg-gold text-dark"
                        : "bg-dark-card text-cream/50 hover:text-cream"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inventory count */}
            {inventory && (
              <div className="flex items-center justify-between text-sm text-cream/50">
                <span>
                  {inventory.counts.inStock} em estoque de{" "}
                  {inventory.counts.total}
                </span>
                <span>{filteredIngredients.length} exibidos</span>
              </div>
            )}

            {/* Grouped view (when showing all categories) */}
            {groupedIngredients && (
              <div className="space-y-8">
                {groupedIngredients.map((group) => (
                  <div key={group.category}>
                    <h3 className="font-display text-xl text-gold mb-4 sticky top-20 bg-dark py-2">
                      {group.label}
                      <span className="text-cream/30 text-sm ml-2">
                        ({group.items.filter((i) => i.inStock).length}/
                        {group.items.length})
                      </span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {group.items.map((item) => (
                        <button
                          key={item.id}
                          onClick={() =>
                            handleToggleStock(item.id, item.inStock)
                          }
                          disabled={saving === item.id}
                          className={`p-4 rounded-lg flex items-center justify-between transition-all duration-300
                            ${
                              item.inStock
                                ? "bg-green-900/20 border border-green-800/50 hover:border-green-600"
                                : "bg-dark-card border border-dark-border hover:border-gold/30"
                            }
                            ${saving === item.id ? "opacity-50" : ""}
                            active:scale-[0.98]`}
                        >
                          <span
                            className={
                              item.inStock ? "text-cream" : "text-cream/50"
                            }
                          >
                            {item.name}
                          </span>
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors
                            ${item.inStock ? "bg-green-500 text-dark" : "bg-dark-border"}`}
                          >
                            {item.inStock && "✓"}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Flat view (when category selected) */}
            {!groupedIngredients && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {filteredIngredients.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleStock(item.id, item.inStock)}
                    disabled={saving === item.id}
                    className={`p-4 rounded-lg flex items-center justify-between transition-all duration-300
                      ${
                        item.inStock
                          ? "bg-green-900/20 border border-green-800/50 hover:border-green-600"
                          : "bg-dark-card border border-dark-border hover:border-gold/30"
                      }
                      ${saving === item.id ? "opacity-50" : ""}
                      active:scale-[0.98]`}
                  >
                    <span
                      className={item.inStock ? "text-cream" : "text-cream/50"}
                    >
                      {item.name}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors
                      ${item.inStock ? "bg-green-500 text-dark" : "bg-dark-border"}`}
                    >
                      {item.inStock && "✓"}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {filteredIngredients.length === 0 && (
              <div className="text-center py-12 text-cream/30">
                Nenhum ingrediente encontrado
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
