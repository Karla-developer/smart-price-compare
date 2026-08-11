import { PriceOffer } from "../types";
import ResultCard from "./ResultCard";

interface ResultsGridProps {
  offers: PriceOffer[];
  recommendedStore: string | null;
}

// Resultados por tienda
export default function ResultsGrid({ offers, recommendedStore }: ResultsGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {offers.map((offer) => (
        <ResultCard
          key={offer.store}
          offer={offer}
          isRecommended={offer.store === recommendedStore}
        />
      ))}
    </div>
  );
}
