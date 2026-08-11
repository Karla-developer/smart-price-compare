import { RecommendResponse } from "../types";

type Status = "idle" | "loading" | "success" | "error";

interface AIRecommendationCardProps {
  status: Status;
  recommendation: RecommendResponse | null;
  errorMessage: string | null;
  onAsk: () => void;
}

// Página principal
export default function AIRecommendationCard({
  status,
  recommendation,
  errorMessage,
  onAsk,
}: AIRecommendationCardProps) {
  if (status === "idle") {
    return (
      <button
        onClick={onAsk}
        className="w-full sm:w-auto self-start rounded-md border border-amber-400/60 bg-amber-400/10 hover:bg-amber-400/20 text-amber-400 font-display font-semibold px-6 py-3 transition flex items-center gap-2"
      >
        <span aria-hidden>🤖</span> Preguntar a la IA cuál conviene
      </button>
    );
  }

  if (status === "loading") {
    return (
      <div className="w-full rounded-md border border-dashed border-ink-700 bg-ink-900 px-6 py-5 flex items-center gap-3 text-muted">
        <span className="h-4 w-4 rounded-full border-2 border-mint-500 border-t-transparent animate-spin" />
        Analizando precios, envío y reputación de cada tienda...
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="w-full rounded-md border border-red-500/40 bg-red-500/10 px-6 py-4 flex items-center justify-between gap-4">
        <p className="text-sm text-red-300">
          No pudimos obtener la recomendación de la IA. {errorMessage}
        </p>
        <button
          onClick={onAsk}
          className="shrink-0 text-sm font-semibold text-red-200 underline underline-offset-2 hover:text-red-100"
        >
          Reintentar
        </button>
      </div>
    );
  }

  // status === "success"
  return (
    <div className="relative w-full rounded-lg border-2 border-mint-500 bg-ink-900 px-6 py-5 overflow-hidden">
      <div className="absolute -right-8 -top-8 h-24 w-24 rotate-12 rounded-full border-4 border-mint-500/30" />
      <div className="flex items-start gap-4">
        <span className="shrink-0 rounded-full bg-mint-500 text-ink-950 font-display font-bold text-xs px-3 py-1.5 uppercase tracking-wide">
          Recomendación IA
        </span>
      </div>
      <p className="mt-3 font-display text-xl font-semibold text-mint-400">
        {recommendation?.recommendedStore}
      </p>
      <p className="mt-1 text-paper/90 leading-relaxed max-w-2xl">
        {recommendation?.reason}
      </p>
    </div>
  );
}
