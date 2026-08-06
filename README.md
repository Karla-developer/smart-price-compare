# Smart Price Compare 🛒

Proyecto de portafolio full-stack: un comparador de precios entre tiendas
ficticias, con un botón para pedirle a **Claude (API de Anthropic)** que
recomiende la mejor opción considerando precio, envío y reputación de la
tienda.

> ⚠️ **Los precios, tiendas y reputaciones son 100% simulados** (datos mock
> en `src/data/mock-data.json`). Este proyecto **no hace scraping real** a
> ningún sitio; es una práctica full-stack.

## ¿Qué hace?

1. El usuario escribe el nombre de un producto en el buscador (ej.
   "auriculares", "notebook", "cafetera", "zapatillas").
2. La app filtra el catálogo mock y muestra una grilla con las ofertas de
   3 a 5 tiendas ficticias (precio, envío, reputación).
3. Al tocar **"Preguntar a la IA cuál conviene"**, el frontend envía esas
   ofertas a una función serverless (`/api/recommend`), que arma un prompt
   y llama a la API de Anthropic pidiendo:
   - la tienda recomendada (no necesariamente la más barata: se pondera
     también envío y reputación), y
   - una explicación breve de 2-3 líneas.
4. La recomendación se muestra en una tarjeta destacada arriba de los
   resultados, y la oferta elegida se resalta en la grilla.

## Stack

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS
- **Backend:** Vercel Serverless Function (`api/recommend.ts`), Node.js +
  `@anthropic-ai/sdk`. No hay servidor Express separado: al desplegar en
  Vercel, todo lo que está en la carpeta `/api` se convierte automáticamente
  en un endpoint (`/api/recommend`), tanto en local (`vercel dev`) como en
  producción. Esto permite tener frontend y backend en un solo proyecto y
  desplegarlo con un solo `vercel deploy`, sin Docker ni servidores
  separados.
- **Datos:** `src/data/mock-data.json`, sin base de datos.
- Sin autenticación de usuarios.

## Estructura del proyecto

```
smart-price-compare/
├── api/
│   └── recommend.ts        # Función serverless: llama a la API de Anthropic
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── ResultCard.tsx
│   │   ├── ResultsGrid.tsx
│   │   └── AIRecommendationCard.tsx
│   ├── data/
│   │   └── mock-data.json  # Catálogo mock (4 productos, varias tiendas c/u)
│   ├── App.tsx
│   ├── main.tsx
│   ├── types.ts
│   └── index.css
├── .env.example
├── vercel.json
├── package.json
└── README.md
```

## Cómo correrlo localmente

### 1. Clonar e instalar dependencias

```bash
git clone <tu-repo> smart-price-compare
cd smart-price-compare
npm install
```

### 2. Configurar la API key

```bash
cp .env.example .env
```

Edita `.env` y pega tu clave de Anthropic (se consigue en
https://console.anthropic.com/settings/keys):

```
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Levantar frontend + backend juntos

Como el backend son funciones serverless de Vercel (carpeta `/api`), la
forma más simple de correr **todo junto** en local es con la CLI de Vercel:

```bash
npm install -g vercel   # si no la tenés instalada
vercel dev
```

Esto levanta el frontend (Vite) y las funciones de `/api` en el mismo
puerto (por defecto `http://localhost:3000`), tal como se van a comportar
en producción.

> Alternativa sin instalar la CLI global: `npx vercel dev`.

Si solo quieres trabajar en la UI sin tocar el backend, también puedes correr
únicamente Vite:

```bash
npm run dev
```

pero en ese caso las llamadas a `/api/recommend` van a fallar (no hay nadie
sirviendo esa ruta), ya que Vite solo sirve el frontend.

### 4. Build de producción (opcional, para probar el bundle)

```bash
npm run build
npm run preview
```

## Cómo desplegarlo en Vercel

1. Sube el proyecto a un repo de GitHub/GitLab/Bitbucket.
2. Entra a https://vercel.com/new e importa el repo.
3. Vercel detecta automáticamente que es un proyecto Vite (build command
   `npm run build`, output `dist`) y que `/api` contiene funciones
   serverless — no hace falta configurar nada manualmente.
4. En **Settings → Environment Variables**, agrega:
   - `ANTHROPIC_API_KEY` = tu clave real de Anthropic
5. Listo: el frontend queda en `https://tu-proyecto.vercel.app` y
   el endpoint en `https://tu-proyecto.vercel.app/api/recommend`.


## Notas / decisiones de diseño

- El "match" de búsqueda es simple (`includes` sobre el nombre del
  producto), pensado para una demo, no para búsqueda difusa o full-text.
- Si el texto buscado matchea más de un producto, se toma el primero y se
  avisa en pantalla cuántos matches hubo (para mantener el ejemplo simple).
- La función serverless valida que exista `ANTHROPIC_API_KEY` y que el body
  tenga `productName` + `offers`, y devuelve errores claros en JSON.
- El prompt le pide a Claude que responda **solo JSON** (`recommendedStore`
  y `reason`) para poder parsear la respuesta de forma confiable; igual se
  limpian posibles bloques de markdown (```json) antes de parsear, por las
  dudas.
- El modelo usado por defecto es `claude-sonnet-5` (ver
  `api/recommend.ts`); podés cambiarlo por otro modelo disponible en tu
  cuenta de Anthropic.

## Recordatorio importante

Este proyecto es una **demo de portafolio**. Los precios y tiendas son
inventados (`ByteBazaar`, `MegaCompra`, `ClickYa`, etc.) y no representan
comercios reales ni precios de mercado actuales. No se realiza ningún tipo
de scraping.
