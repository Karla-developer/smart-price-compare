import { FormEvent, useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

// Buscador, el usuario ingresa un artículo por el cual desea consultar
export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim().length === 0) return;
    onSearch(query.trim());
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted font-mono text-sm">
          $
        </span>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej: auriculares bluetooth, notebook, cafetera..."
          className="w-full rounded-md bg-ink-900 border border-ink-700 pl-9 pr-4 py-3 text-paper placeholder:text-muted/70 font-body focus:outline-none focus:ring-2 focus:ring-mint-500 focus:border-mint-500 transition"
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-md bg-mint-500 hover:bg-mint-400 disabled:opacity-50 disabled:cursor-not-allowed text-ink-950 font-display font-semibold px-6 py-3 transition"
      >
        Buscar
      </button>
    </form>
  );
}
