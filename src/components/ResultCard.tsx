import { PriceOffer } from "../types";

interface ResultCardProps {
  offer: PriceOffer;
  isRecommended: boolean;
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

// Muestra las ofertas
export default function ResultCard({ offer, isRecommended }: ResultCardProps) {
  return (
    <div
      className={`ticket p-5 flex flex-col gap-3 ${
        isRecommended ? "border-mint-500 ring-1 ring-mint-500/40" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-muted font-mono">
          {offer.store}
        </span>
        {isRecommended && (
          <span className="text-[10px] uppercase tracking-wider bg-mint-500 text-ink-950 font-semibold px-2 py-0.5 rounded-full">
            Elegida
          </span>
        )}
      </div>

      <div className="font-mono text-2xl font-bold text-paper">
        {formatPrice(offer.price, offer.currency)}
      </div>

      <div className="border-t border-dashed border-ink-700 pt-3 flex flex-col gap-1.5 text-sm">
        <div className="flex justify-between text-muted">
          <span>Envío</span>
          <span className="text-paper/90">{offer.shipping}</span>
        </div>
        <div className="flex justify-between text-muted">
          <span>Reputación</span>
          <span className="text-amber-400">
            {"★".repeat(Math.round(offer.reputation))}
            <span className="text-ink-700">
              {"★".repeat(5 - Math.round(offer.reputation))}
            </span>{" "}
            <span className="text-muted">({offer.reputation.toFixed(1)})</span>
          </span>
        </div>
      </div>

      <a
        href={offer.url}
        target="_blank"
        rel="noreferrer"
        className="mt-1 text-center text-sm font-medium text-mint-400 hover:text-mint-300 transition"
      >
        Ver en {offer.store} →
      </a>
    </div>
  );
}
