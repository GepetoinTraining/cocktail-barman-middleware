export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-8">
      <div className="max-w-xl text-center space-y-6">
        <div className="text-8xl">🎙️</div>
        <h1 className="font-display text-5xl text-gold">Voice & NLP</h1>
        <p className="text-xl text-cream/60">Em Breve • Coming Soon</p>

        <p className="text-cream/50">
          Diga <span className="text-gold">"Quero algo refrescante"</span> e
          receba a recomendação perfeita.
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8 text-left">
          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            <div className="text-2xl mb-2">🗣️</div>
            <h3 className="text-cream font-medium">Pedidos por Voz</h3>
          </div>
          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            <div className="text-2xl mb-2">🌍</div>
            <h3 className="text-cream font-medium">Multi-idioma</h3>
          </div>
        </div>

        <span className="inline-block mt-8 px-4 py-2 bg-gold/10 border border-gold/30 rounded-full text-gold text-sm">
          Previsão: Q1 2025
        </span>
      </div>
    </div>
  );
}
