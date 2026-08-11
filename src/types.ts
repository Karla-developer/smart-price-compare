// Tipos compartidos entre el frontend y la función serverless.

export interface PriceOffer {
  store: string;
  price: number;
  currency: string;
  shipping: string;
  reputation: number;
  url: string; // LINK FALSO
}

export interface Product {
  id: string;
  name: string;
  category: string;
  offers: PriceOffer[];
}

export interface RecommendRequest {
  productName: string;
  offers: PriceOffer[];
}

export interface RecommendResponse {
  recommendedStore: string;
  reason: string;
}
