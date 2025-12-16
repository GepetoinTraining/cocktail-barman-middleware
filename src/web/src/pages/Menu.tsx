import { useState, useEffect } from "react";
import {
  getBarMenu,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  getRecipes,
} from "../api";
import BarNav from "../components/BarNav";

interface MenuItem {
  id: string;
  recipeId: string;
  recipeName?: string;
  recipeDescription?: string;
  recipeCategory?: string;
  price: number;
  available: boolean;
  featured: boolean;
}

interface Recipe {
  id: string;
  name: string;
  category?: string;
  description?: string;
}

export default function Menu() {
  const barId = localStorage.getItem("barId") || "";
  const barName = localStorage.getItem("barName") || "";

  const handleLogout = () => {
    localStorage.removeItem("barId");
    localStorage.removeItem("barName");
    window.location.href = "/stock";
  };

  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, [barId]);

  const loadData = async () => {
    if (!barId) return;

    try {
      const [menuData, recipesData] = await Promise.all([
        getBarMenu(barId),
        getRecipes(500, 0),
      ]);

      setMenu(menuData || []);
      setAllRecipes(recipesData || []);
      setError(null);
    } catch (e) {
      console.error("Menu load error:", e);
      setError("Erro ao carregar dados: " + String(e));
    }
    setLoading(false);
  };

  const handleAddToMenu = async () => {
    if (!selectedRecipe || !newPrice) return;

    await addMenuItem(barId, selectedRecipe.id, parseFloat(newPrice));
    setShowAddModal(false);
    setSelectedRecipe(null);
    setNewPrice("");
    loadData();
  };

  const handleToggleAvailable = async (item: MenuItem) => {
    await updateMenuItem(barId, item.id, { available: !item.available });
    loadData();
  };

  const handleToggleFeatured = async (item: MenuItem) => {
    await updateMenuItem(barId, item.id, { featured: !item.featured });
    loadData();
  };

  const handleRemove = async (item: MenuItem) => {
    if (!confirm(`Remover ${item.recipeName} do cardápio?`)) return;
    await deleteMenuItem(barId, item.id);
    loadData();
  };

  const handlePriceChange = async (item: MenuItem, newPrice: number) => {
    await updateMenuItem(barId, item.id, { price: newPrice });
    loadData();
  };

  // Recipes not yet on menu
  const availableRecipes = allRecipes.filter(
    (r) => !menu.some((m) => m.recipeId === r.id),
  );

  const filteredRecipes = availableRecipes.filter((r) =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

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
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-dark-card border border-dark-border rounded-xl p-4 text-center">
            <p className="text-3xl font-light text-gold">{menu.length}</p>
            <p className="text-cream/50 text-sm">Drinks no cardápio</p>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-4 text-center">
            <p className="text-3xl font-light text-green-500">
              {menu.filter((m) => m.available).length}
            </p>
            <p className="text-cream/50 text-sm">Disponíveis</p>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-4 text-center">
            <p className="text-3xl font-light text-yellow-500">
              {menu.filter((m) => m.featured).length}
            </p>
            <p className="text-cream/50 text-sm">Em destaque</p>
          </div>
        </div>

        {/* Add Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-gold text-dark rounded-lg hover:bg-gold-light"
          >
            + Adicionar drink
          </button>
        </div>

        {/* Menu Items */}
        {error ? (
          <div className="text-center py-12 text-red-500">{error}</div>
        ) : loading ? (
          <div className="text-center py-12 text-cream/30">Carregando...</div>
        ) : menu.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-cream/30 mb-4">Nenhum drink no cardápio ainda</p>
          </div>
        ) : (
          <div className="space-y-2">
            {menu.map((item) => (
              <div
                key={item.id}
                className={`bg-dark-card border rounded-xl p-4 flex items-center justify-between transition-all ${
                  item.available
                    ? "border-dark-border"
                    : "border-red-500/30 opacity-60"
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-xl text-cream">
                      {item.recipeName}
                    </h3>
                    {item.featured && (
                      <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-500 rounded text-xs">
                        ⭐ Destaque
                      </span>
                    )}
                    {!item.available && (
                      <span className="px-2 py-0.5 bg-red-500/20 text-red-500 rounded text-xs">
                        Indisponível
                      </span>
                    )}
                  </div>
                  <p className="text-cream/40 text-sm">{item.recipeCategory}</p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Price */}
                  <div className="flex items-center gap-1">
                    <span className="text-cream/50">R$</span>
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        handlePriceChange(item, parseFloat(e.target.value))
                      }
                      className="w-20 p-2 bg-dark border border-dark-border rounded text-gold text-right"
                    />
                  </div>

                  {/* Toggle Available */}
                  <button
                    onClick={() => handleToggleAvailable(item)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      item.available
                        ? "bg-green-500/20 text-green-500"
                        : "bg-dark-border text-cream/50"
                    }`}
                  >
                    {item.available ? "Disponível" : "Indisponível"}
                  </button>

                  {/* Toggle Featured */}
                  <button
                    onClick={() => handleToggleFeatured(item)}
                    className={`px-3 py-2 rounded-lg text-sm ${
                      item.featured
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-dark-border text-cream/50"
                    }`}
                  >
                    ⭐
                  </button>

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(item)}
                    className="px-3 py-2 rounded-lg text-sm bg-red-500/20 text-red-500 hover:bg-red-500/30"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-dark-card border border-dark-border rounded-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-2xl text-gold">
                Adicionar ao Cardápio
              </h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-cream/50 hover:text-cream text-2xl"
              >
                ×
              </button>
            </div>

            {selectedRecipe ? (
              <div className="space-y-4">
                <div className="bg-dark rounded-xl p-4">
                  <h3 className="font-display text-xl text-cream">
                    {selectedRecipe.name}
                  </h3>
                  <p className="text-cream/40">{selectedRecipe.category}</p>
                </div>

                <div>
                  <label className="text-cream/50 text-sm">Preço (R$)</label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full p-4 bg-dark border border-dark-border rounded-lg text-cream text-2xl"
                  />
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedRecipe(null)}
                    className="flex-1 p-4 border border-dark-border rounded-lg text-cream/50"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleAddToMenu}
                    disabled={!newPrice}
                    className="flex-1 p-4 bg-gold text-dark rounded-lg disabled:opacity-50"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Buscar drink..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full p-3 bg-dark border border-dark-border rounded-lg text-cream mb-4"
                />

                <div className="flex-1 overflow-y-auto space-y-2">
                  {filteredRecipes.slice(0, 50).map((recipe) => (
                    <button
                      key={recipe.id}
                      onClick={() => setSelectedRecipe(recipe)}
                      className="w-full p-4 bg-dark border border-dark-border rounded-lg text-left hover:border-gold/50 transition-colors"
                    >
                      <p className="text-cream">{recipe.name}</p>
                      <p className="text-cream/40 text-sm">{recipe.category}</p>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
