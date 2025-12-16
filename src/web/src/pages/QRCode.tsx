import { QRCodeSVG } from "qrcode.react";
import BarNav from "../components/BarNav";

export default function QRCodePage() {
  const barId = localStorage.getItem("barId") || "";
  const barName = localStorage.getItem("barName") || "Bar";

  const handleLogout = () => {
    localStorage.removeItem("barId");
    localStorage.removeItem("barName");
    window.location.href = "/stock";
  };

  // This URL will be the customer tab view
  const baseUrl = window.location.origin;
  const tabUrl = `${baseUrl}/mytab?bar=${barId}&name=${encodeURIComponent(barName)}`;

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
    <div className="min-h-screen bg-dark flex flex-col">
      {/* Header */}
      <BarNav barId={barId} barName={barName} onLogout={handleLogout} />

      {/* QR Code */}
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="text-center space-y-8">
          <div>
            <h2 className="font-display text-3xl text-cream mb-2">
              Escaneie para ver sua comanda
            </h2>
            <p className="text-cream/50">Aponte a câmera do celular</p>
          </div>

          <div className="bg-white p-8 rounded-2xl inline-block">
            <QRCodeSVG
              value={tabUrl}
              size={280}
              level="H"
              includeMargin={false}
            />
          </div>

          <div className="space-y-2">
            <p className="text-cream/30 text-sm">Ou acesse:</p>
            <code className="text-gold text-sm bg-dark-card px-4 py-2 rounded-lg block">
              {tabUrl}
            </code>
          </div>
        </div>
      </main>

      {/* Print hint */}
      <footer className="p-4 border-t border-dark-border text-center">
        <button
          onClick={() => window.print()}
          className="text-cream/50 hover:text-gold"
        >
          🖨️ Imprimir QR Code
        </button>
      </footer>

      {/* Print styles */}
      <style>{`
        @media print {
          header, footer { display: none !important; }
          body { background: white !important; }
          main { padding: 0 !important; }
          .text-cream, .text-cream\\/50 { color: black !important; }
        }
      `}</style>
    </div>
  );
}
