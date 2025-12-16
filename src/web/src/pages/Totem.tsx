import { useState, useEffect } from "react";
import {
  customerLogin,
  getRecommendations,
  rateDrink,
  updatePreferences,
  getBarMenu,
} from "../api";
import type { Customer, Recommendation, MenuItem } from "../api";

// Questions
const QUESTIONS = [
  {
    id: "bitter",
    text: "Como você se sente sobre sabores amargos?",
    subtext: "How do you feel about bitter flavors?",
    options: [
      { text: "Prefiro evitar", emoji: "😌", value: 0.2 },
      { text: "Na medida certa", emoji: "👌", value: 0.5 },
      { text: "Quanto mais, melhor", emoji: "😈", value: 0.9 },
    ],
  },
  {
    id: "sweet_sour",
    text: "Doce ou ácido?",
    subtext: "Sweet or sour?",
    options: [
      { text: "Doce", emoji: "🍯", value: { sweet: 0.8, sour: 0.2 } },
      { text: "Equilibrado", emoji: "⚖️", value: { sweet: 0.5, sour: 0.5 } },
      { text: "Cítrico", emoji: "🍋", value: { sweet: 0.2, sour: 0.8 } },
    ],
  },
  {
    id: "boozy",
    text: "Qual a intensidade desejada?",
    subtext: "How strong do you want it?",
    options: [
      { text: "Suave", emoji: "🌸", value: 0.3 },
      { text: "Presente", emoji: "🥃", value: 0.6 },
      { text: "Intenso", emoji: "🔥", value: 0.9 },
    ],
  },
  {
    id: "adventure",
    text: "Qual seu humor hoje?",
    subtext: "How adventurous tonight?",
    options: [
      { text: "Clássico", emoji: "👔", value: "anchor" },
      { text: "Surpreenda-me", emoji: "✨", value: "adjacent" },
      { text: "Ousado", emoji: "🎰", value: "maximizer" },
    ],
  },
];

const BAR_ID = localStorage.getItem("barId") || "";

type Stage =
  | "login"
  | "welcome"
  | "menu"
  | "questions"
  | "loading"
  | "results"
  | "detail"
  | "rating"
  | "thanks";

export default function Totem() {
  const [stage, setStage] = useState<Stage>("login");
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [selectedDrink, setSelectedDrink] = useState<Recommendation | null>(
    null,
  );
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  // Auto-reset after inactivity (for totem)
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const resetTimer = () => {
      clearTimeout(timeout);
      if (stage !== "login") {
        timeout = setTimeout(() => {
          resetAll();
        }, 120000); // 2 minutes
      }
    };

    window.addEventListener("touchstart", resetTimer);
    window.addEventListener("click", resetTimer);
    resetTimer();

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("touchstart", resetTimer);
      window.removeEventListener("click", resetTimer);
    };
  }, [stage]);

  const handleLogin = async () => {
    if (!name || !phone) return;
    setLoading(true);
    try {
      const cust = await customerLogin(name, phone);
      setCustomer(cust);
      setStage(cust.isNew ? "questions" : "welcome");
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const handleAnswer = (value: any) => {
    const q = QUESTIONS[questionIndex];

    if (q.id === "sweet_sour") {
      setAnswers((prev) => ({ ...prev, ...value }));
    } else if (q.id === "adventure") {
      setAnswers((prev) => ({ ...prev, exploration: value }));
    } else {
      setAnswers((prev) => ({ ...prev, [q.id]: value }));
    }

    if (questionIndex < QUESTIONS.length - 1) {
      setQuestionIndex((i) => i + 1);
    } else {
      fetchRecommendations();
    }
  };

  const fetchRecommendations = async () => {
    setStage("loading");
    try {
      const { exploration, ...preferences } = answers;

      if (customer) {
        await updatePreferences(customer.id, preferences, exploration);
      }

      const recs = await getRecommendations(preferences, {
        exploration,
        barId: BAR_ID || undefined,
        customerId: customer?.id,
        history: customer?.lastDrink ? [customer.lastDrink.recipeId] : [],
        limit: 5,
      });

      setRecommendations(recs);

      // Dramatic pause
      setTimeout(() => setStage("results"), 1500);
    } catch (e) {
      console.error(e);
      setStage("questions");
    }
  };

  const handleSameAgain = () => {
    if (customer?.lastDrink) {
      setSelectedDrink({
        recipe: {
          id: customer.lastDrink.recipeId,
          name: customer.lastDrink.recipeName,
        } as any,
        score: 1,
        reason: "Seu favorito",
      });
      setStage("detail");
    }
  };

  const handleSomethingNew = () => {
    setQuestionIndex(0);
    setAnswers({});
    setStage("questions");
  };

  const handleViewMenu = async () => {
    if (BAR_ID) {
      try {
        const items = await getBarMenu(BAR_ID);
        setMenuItems(items.filter((m: MenuItem) => m.available));
        setStage("menu");
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleSelectFromMenu = (item: MenuItem) => {
    setSelectedDrink({
      recipe: {
        id: item.recipeId,
        name: item.recipeName || "",
        description: item.recipeDescription,
        glass: item.recipeGlass || "",
        technique: "",
        spec: [],
        flavorProfile: item.flavorProfile || {},
      },
      score: 1,
      reason: "Do cardápio",
    });
    setStage("detail");
  };

  const handleSelectDrink = (rec: Recommendation) => {
    setSelectedDrink(rec);
    setStage("detail");
  };

  const handleOrder = () => {
    setStage("rating");
  };

  const handleRate = async (stars: number) => {
    setRating(stars);
    if (customer && selectedDrink) {
      await rateDrink(
        customer.id,
        selectedDrink.recipe.id,
        stars,
        BAR_ID || undefined,
      );
    }
    setStage("thanks");
    setTimeout(() => resetAll(), 4000);
  };

  const resetAll = () => {
    setStage("login");
    setCustomer(null);
    setName("");
    setPhone("");
    setQuestionIndex(0);
    setAnswers({});
    setRecommendations([]);
    setSelectedDrink(null);
    setRating(0);
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col">
      {/* Header */}
      <header className="p-6 border-b border-dark-border">
        <div className="max-w-2xl mx-auto flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-display text-2xl text-gold">De Richter's</h1>
            <p className="text-xs text-cream/50 tracking-[0.3em] uppercase mt-1">
              Cocktail Experience
            </p>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          {/* LOGIN */}
          {stage === "login" && (
            <div className="animate-fade-in text-center space-y-10">
              <div className="space-y-4">
                <p className="text-cream/60 text-sm tracking-widest uppercase">
                  Bem-vindo
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-cream">
                  Qual será seu <span className="text-gold">veneno</span> hoje?
                </h2>
                <p className="text-cream/40">
                  Descubra o drink perfeito para você
                </p>
              </div>

              <div className="space-y-4 max-w-sm mx-auto">
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    placeholder="Como podemos chamá-lo?"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-4 text-lg rounded-lg text-cream placeholder-cream/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-cream/50 uppercase tracking-wider">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    placeholder="(00) 00000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-4 text-lg rounded-lg text-cream placeholder-cream/30"
                  />
                </div>
                <button
                  onClick={handleLogin}
                  disabled={!name || !phone || loading}
                  className="w-full p-4 text-lg font-medium bg-gold text-dark rounded-lg
                           disabled:opacity-30 disabled:cursor-not-allowed
                           hover:bg-gold-light active:bg-gold-dark
                           transition-all duration-300 gold-glow-hover mt-6"
                >
                  {loading ? "Carregando..." : "Descobrir meu drink"}
                </button>

                {BAR_ID && (
                  <button
                    onClick={handleViewMenu}
                    className="w-full p-4 text-lg font-medium border border-gold/30 text-gold rounded-lg
                             hover:bg-gold/10 transition-all duration-300 mt-3"
                  >
                    Ver Cardápio
                  </button>
                )}
              </div>
            </div>
          )}

          {/* WELCOME BACK */}
          {stage === "welcome" && customer && (
            <div className="animate-fade-in text-center space-y-10">
              <div className="space-y-4">
                <p className="text-gold text-sm tracking-widest uppercase">
                  Que prazer revê-lo
                </p>
                <h2 className="font-display text-4xl text-cream">
                  Olá, {customer.name}
                </h2>
                <p className="text-cream/40">Visita nº {customer.visitCount}</p>
              </div>

              {customer.lastDrink && (
                <div className="bg-dark-card border border-dark-border rounded-xl p-8 space-y-4">
                  <p className="text-cream/50 text-sm">Sua última escolha</p>
                  <p className="font-display text-3xl text-gold">
                    {customer.lastDrink.recipeName}
                  </p>
                  {customer.lastDrink.rating && (
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span
                          key={i}
                          className={
                            i <= customer.lastDrink!.rating!
                              ? "text-gold"
                              : "text-dark-border"
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-4 max-w-sm mx-auto">
                {customer.lastDrink && (
                  <button
                    onClick={handleSameAgain}
                    className="flex-1 p-4 font-medium border border-gold/30 text-gold rounded-lg
                             hover:bg-gold/10 transition-all duration-300"
                  >
                    Repetir
                  </button>
                )}
                <button
                  onClick={handleSomethingNew}
                  className="flex-1 p-4 font-medium bg-gold text-dark rounded-lg
                           hover:bg-gold-light transition-all duration-300 gold-glow-hover"
                >
                  Algo novo
                </button>
              </div>
            </div>
          )}

          {/* MENU */}
          {stage === "menu" && (
            <div className="animate-fade-in space-y-8">
              <div className="text-center space-y-2">
                <p className="text-gold text-sm tracking-widest uppercase">
                  Nosso Cardápio
                </p>
                <h2 className="font-display text-2xl text-cream">
                  Escolha seu drink
                </h2>
              </div>

              <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                {menuItems.length === 0 ? (
                  <p className="text-center text-cream/40 py-8">
                    Nenhum drink disponível no momento
                  </p>
                ) : (
                  menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelectFromMenu(item)}
                      className="w-full p-5 bg-dark-card border border-dark-border rounded-xl
                               hover:border-gold/50 transition-all duration-300 text-left"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-display text-xl text-cream">
                            {item.recipeName}
                          </h3>
                          {item.recipeDescription && (
                            <p className="text-cream/40 text-sm mt-1 line-clamp-2">
                              {item.recipeDescription}
                            </p>
                          )}
                          {item.featured && (
                            <span className="inline-block mt-2 px-2 py-0.5 bg-yellow-500/20 text-yellow-500 rounded text-xs">
                              ⭐ Destaque
                            </span>
                          )}
                        </div>
                        <p className="text-gold text-xl font-light">
                          R$ {item.price.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>

              <button
                onClick={() => setStage("login")}
                className="w-full text-cream/40 text-sm hover:text-gold transition-colors"
              >
                ← Voltar
              </button>
            </div>
          )}

          {/* QUESTIONS */}
          {stage === "questions" && (
            <div className="animate-fade-in space-y-10">
              {/* Progress */}
              <div className="flex justify-center gap-3">
                {QUESTIONS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-12 rounded-full transition-all duration-500 ${
                      i < questionIndex
                        ? "bg-gold"
                        : i === questionIndex
                          ? "bg-gold animate-pulse-gold"
                          : "bg-dark-border"
                    }`}
                  />
                ))}
              </div>

              {/* Question */}
              <div className="text-center space-y-3">
                <h2 className="font-display text-3xl md:text-4xl text-cream">
                  {QUESTIONS[questionIndex].text}
                </h2>
                <p className="text-cream/40 italic">
                  {QUESTIONS[questionIndex].subtext}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-4 stagger-children">
                {QUESTIONS[questionIndex].options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(opt.value)}
                    className="w-full p-6 flex items-center justify-between
                             bg-dark-card border border-dark-border rounded-xl
                             hover:border-gold/50 hover:bg-dark-hover
                             active:scale-[0.98] transition-all duration-300"
                  >
                    <span className="text-xl text-cream">{opt.text}</span>
                    <span className="text-3xl">{opt.emoji}</span>
                  </button>
                ))}
              </div>

              <p className="text-center text-cream/30 text-sm">
                Pergunta {questionIndex + 1} de {QUESTIONS.length}
              </p>
            </div>
          )}

          {/* LOADING */}
          {stage === "loading" && (
            <div className="animate-fade-in text-center space-y-8">
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 border-2 border-gold/20 rounded-full"></div>
                <div className="absolute inset-0 border-2 border-transparent border-t-gold rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl">🥃</span>
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-display text-2xl text-cream">
                  Preparando sua experiência
                </p>
                <p className="text-cream/40">
                  Analisando seu perfil de sabores...
                </p>
              </div>
            </div>
          )}

          {/* RESULTS */}
          {stage === "results" && recommendations.length > 0 && (
            <div className="animate-slide-up space-y-8">
              <div className="text-center space-y-2">
                <p className="text-gold text-sm tracking-widest uppercase">
                  Recomendação
                </p>
                <h2 className="font-display text-2xl text-cream">
                  Preparamos algo especial
                </h2>
              </div>

              {/* Main recommendation */}
              <button
                onClick={() => handleSelectDrink(recommendations[0])}
                className="w-full bg-dark-card border border-gold/30 rounded-2xl p-8 text-left
                         hover:border-gold gold-glow-hover transition-all duration-500
                         active:scale-[0.98]"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-cream/50 text-sm">
                        Perfeito para você
                      </p>
                      <h3 className="font-display text-4xl text-gold mt-1">
                        {recommendations[0].recipe.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-light text-gold">
                        {Math.round(recommendations[0].score * 100)}%
                      </p>
                      <p className="text-cream/40 text-xs">match</p>
                    </div>
                  </div>

                  {recommendations[0].recipe.description && (
                    <p className="text-cream/60 italic leading-relaxed">
                      "{recommendations[0].recipe.description}"
                    </p>
                  )}

                  <div className="flex gap-4 text-sm text-cream/40 pt-2">
                    {recommendations[0].recipe.glass && (
                      <span className="flex items-center gap-1">
                        <span>🥃</span> {recommendations[0].recipe.glass}
                      </span>
                    )}
                    {recommendations[0].recipe.technique && (
                      <span className="flex items-center gap-1">
                        <span>✨</span> {recommendations[0].recipe.technique}
                      </span>
                    )}
                  </div>
                </div>
              </button>

              {/* Other recommendations */}
              {recommendations.length > 1 && (
                <div className="space-y-3">
                  <p className="text-center text-cream/40 text-sm">
                    Outras sugestões
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {recommendations.slice(1, 5).map((rec) => (
                      <button
                        key={rec.recipe.id}
                        onClick={() => handleSelectDrink(rec)}
                        className="p-4 bg-dark-card border border-dark-border rounded-xl
                                 hover:border-gold/30 transition-all duration-300 text-left"
                      >
                        <p className="font-display text-lg text-cream truncate">
                          {rec.recipe.name}
                        </p>
                        <p className="text-gold/60 text-sm">
                          {Math.round(rec.score * 100)}%
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleSomethingNew}
                className="w-full text-cream/40 text-sm hover:text-gold transition-colors"
              >
                Tentar novamente
              </button>
            </div>
          )}

          {/* DETAIL */}
          {stage === "detail" && selectedDrink && (
            <div className="animate-fade-in space-y-8">
              <button
                onClick={() => setStage("results")}
                className="text-cream/40 hover:text-gold transition-colors flex items-center gap-2"
              >
                <span>←</span> Voltar
              </button>

              <div className="text-center space-y-2">
                <h2 className="font-display text-5xl text-gold">
                  {selectedDrink.recipe.name}
                </h2>
                {selectedDrink.recipe.description && (
                  <p className="text-cream/60 italic max-w-md mx-auto">
                    "{selectedDrink.recipe.description}"
                  </p>
                )}
              </div>

              {selectedDrink.recipe.spec && (
                <div className="bg-dark-card border border-dark-border rounded-xl p-6 space-y-4">
                  <p className="text-cream/50 text-xs uppercase tracking-widest">
                    Ingredientes
                  </p>
                  <div className="space-y-2">
                    {selectedDrink.recipe.spec.map((s, i) => (
                      <div key={i} className="flex justify-between text-cream">
                        <span className="capitalize">
                          {s.ingredientId.replace(/-/g, " ")}
                        </span>
                        <span className="text-gold">
                          {s.amount}
                          {s.unit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-6 justify-center text-cream/50">
                {selectedDrink.recipe.glass && (
                  <div className="text-center">
                    <p className="text-2xl mb-1">🥃</p>
                    <p className="text-xs uppercase tracking-wider">
                      {selectedDrink.recipe.glass}
                    </p>
                  </div>
                )}
                {selectedDrink.recipe.technique && (
                  <div className="text-center">
                    <p className="text-2xl mb-1">✨</p>
                    <p className="text-xs uppercase tracking-wider">
                      {selectedDrink.recipe.technique}
                    </p>
                  </div>
                )}
                {selectedDrink.recipe.garnish && (
                  <div className="text-center">
                    <p className="text-2xl mb-1">🍊</p>
                    <p className="text-xs uppercase tracking-wider">
                      {selectedDrink.recipe.garnish.split("-")[0]}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={handleOrder}
                className="w-full p-5 text-xl font-medium bg-gold text-dark rounded-xl
                         hover:bg-gold-light transition-all duration-300 gold-glow
                         active:scale-[0.98]"
              >
                Pedir este drink
              </button>
            </div>
          )}

          {/* RATING */}
          {stage === "rating" && (
            <div className="animate-fade-in text-center space-y-10">
              <div className="space-y-4">
                <p className="text-gold text-sm tracking-widest uppercase">
                  Sua opinião
                </p>
                <h2 className="font-display text-3xl text-cream">
                  Como foi a experiência?
                </h2>
              </div>

              <div className="flex justify-center gap-4">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => handleRate(stars)}
                    className="w-16 h-16 rounded-full bg-dark-card border border-dark-border
                             hover:border-gold hover:scale-110 transition-all duration-300
                             flex items-center justify-center text-3xl"
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* THANKS */}
          {stage === "thanks" && (
            <div className="animate-slide-up text-center space-y-8">
              <div className="text-6xl">🥂</div>
              <div className="space-y-4">
                <h2 className="font-display text-4xl text-gold">Obrigado!</h2>
                <p className="text-cream/60">Aproveite seu drink</p>
                <div className="flex justify-center gap-1 text-2xl text-gold">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <span
                      key={i}
                      className={i <= rating ? "text-gold" : "text-dark-border"}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-cream/30 text-sm">Voltando ao início...</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 border-t border-dark-border">
        <p className="text-center text-cream/20 text-xs">
          Powered by Cocktail Barman Middleware
        </p>
      </footer>
    </div>
  );
}
