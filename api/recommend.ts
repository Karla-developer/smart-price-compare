import type { VercelRequest, VercelResponse } from "@vercel/node";
import Anthropic from "@anthropic-ai/sdk";

interface PriceOffer {
  store: string;
  price: number;
  currency: string;
  shipping: string;
  reputation: number;
  url: string;
}

interface RecommendRequestBody {
  productName: string;
  offers: PriceOffer[];
}

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Método no permitido, usá POST." });
    return;
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(500).json({
      error:
        "Falta ANTHROPIC_API_KEY en las variables de entorno del servidor.",
    });
    return;
  }

  const body = req.body as RecommendRequestBody;

  if (!body?.productName || !Array.isArray(body.offers) || body.offers.length === 0) {
    res.status(400).json({ error: "Faltan productName u offers en el body." });
    return;
  }

  try {
    // Generación del prompt
    const offersList = body.offers
      .map(
        (o, i) =>
          `${i + 1}. Tienda: ${o.store} | Precio: ${o.price} ${o.currency} | Envío: ${o.shipping} | Reputación: ${o.reputation}/5`
      )
      .join("\n");

    const prompt = `Eres un asistente de compras. Un usuario está comparando precios para el producto "${body.productName}" en distintas tiendas ficticias:

${offersList}

Recomienda la mejor opción considerando el precio, pero también el costo/tiempo de envío y la reputación de la tienda (no elijas automáticamente la más barata si otra tiene un mejor balance). Responde ÚNICAMENTE con un objeto JSON válido, sin texto adicional ni markdown, con este formato exacto:
{"recommendedStore": "<nombre exacto de la tienda elegida, igual a como aparece arriba>", "reason": "<explicación breve de 2 a 3 líneas de por qué, mencionando precio y al menos una variable extra>"}`;

    const message = await client.messages.create({
      // Modelo de IA utilizado
      model: "claude-sonnet-5",
      max_tokens: 300,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    const rawText = textBlock && "text" in textBlock ? textBlock.text : "";

    // Se limpian los fences de markdown antes de parsear
    const cleaned = rawText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    if (!parsed.recommendedStore || !parsed.reason) {
      throw new Error("La respuesta de la IA no tiene el formato esperado.");
    }

    res.status(200).json({
      recommendedStore: parsed.recommendedStore,
      reason: parsed.reason,
    });
  } catch (err) {
    console.error("Error llamando a la API de Anthropic:", err);
    res.status(502).json({
      error:
        "No se pudo generar la recomendación en estos momentos. Intenta de nuevo en unos segundos.",
    });
  }
}
