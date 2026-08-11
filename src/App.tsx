import { useState } from "react";
import mockData from "./data/mock-data.json";
import { Product, RecommendResponse } from "./types";
import SearchBar from "./components/SearchBar";
import ResultsGrid from "./components/ResultsGrid";
import AIRecommendationCard from "./components/AIRecommendationCard";

const PRODUCTS = mockData as Product[];

type AIStatus = "idle" | "loading" | "success" | "error";

// Busqueda de coincidencias
function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
}

export default function App() {
  const [hasSearched, setHasSearched] = useState(false);
  const [matches, setMatches] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [aiStatus, setAiStatus] = useState<AIStatus>("idle");
  const [recommendation, setRecommendation] = useState<RecommendResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleSearch(query: string) {
    const results = searchProducts(query);
    setMatches(results);
    setHasSearched(true);
    // Si hay resultados, se muestran
    setSelectedProduct(results[0] ?? null);
    // Se limpian las recomendaciones tras clickear en buscar
    setAiStatus("idle");
    setRecommendation(null);
    setErrorMessage(null);
  }

  async function handleAskAI() {
    if (!selectedProduct) return;
    setAiStatus("loading");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: selectedProduct.name,
          offers: selectedProduct.offers,
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Error ${res.status}`);
      }

      const data: RecommendResponse = await res.json();
      setRecommendation(data);
      setAiStatus("success");
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Error desconocido");
      setAiStatus("error");
    }
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-ink-800">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-mint-500">
            Portafolio · Demo
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-1">
            Smart Price Compare
          </h1>
          <p className="text-muted mt-2 max-w-xl">
            Busca un producto, mira los precios simulados de distintas tiendas
            ficticias, y pide a la IA que te diga cuál conviene.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10 flex flex-col gap-8">
        <SearchBar onSearch={handleSearch} isLoading={aiStatus === "loading"} />

        {hasSearched && !selectedProduct && (
          <div className="ticket px-6 py-8 text-center text-muted">
            No encontramos productos que coincidan con tu búsqueda. Prueba con
            "auriculares", "notebook", "cafetera" o "zapatillas".
          </div>
        )}

        {selectedProduct && (
          <>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted font-mono">
                {selectedProduct.category}
              </p>
              <h2 className="font-display text-2xl font-semibold">
                {selectedProduct.name}
              </h2>
              {matches.length > 1 && (
                <p className="text-xs text-muted mt-1">
                  Encontramos {matches.length} productos que coinciden, mostrando el primero.
                </p>
              )}
            </div>

            <AIRecommendationCard
              status={aiStatus}
              recommendation={recommendation}
              errorMessage={errorMessage}
              onAsk={handleAskAI}
            />

            <ResultsGrid
              offers={selectedProduct.offers}
              recommendedStore={recommendation?.recommendedStore ?? null}
            />
          </>
        )}

        {!hasSearched && (
          <div className="ticket px-6 py-10 text-center text-muted">
            Probá buscar: <span className="text-paper">"auriculares"</span>,{" "}
            <span className="text-paper">"notebook"</span>,{" "}
            <span className="text-paper">"cafetera"</span> o{" "}
            <span className="text-paper">"zapatillas"</span>.
          </div>
        )}
      </main>

      <footer className="max-w-5xl mx-auto px-6 pb-10 text-xs text-muted">
        Los precios, tiendas y reputaciones son 100% simulados. Este proyecto
        es una demo de portafolio, no realiza scraping ni consulta precios
        reales.
      </footer>
    </div>
  );
}
