import { useEffect, useRef, useState } from "react";
import { searchCity } from "../lib/api";

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      try {
        const data = await searchCity(q, ctrl.signal);
        setResults(data);
        setOpen(true);
      } catch (err) {
        if (err.name !== "AbortError") setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pick = (city) => {
    onSelect(city);
    setQuery("");
    setResults([]);
    setOpen(false);
  };

  return (
    <div className="searchbox" ref={boxRef}>
      <div className="searchbar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Buscar ciudad… (ej: Buenos Aires)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) pick(results[0]);
          }}
        />
        {loading && <span className="search-spinner" />}
      </div>
      {open && results.length > 0 && (
        <ul className="suggestions">
          {results.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault(); // evita que el input pierda el foco antes de elegir
                  pick(c);
                }}
              >
                <strong>{c.name}</strong>
                <small>
                  {[c.admin1, c.country].filter(Boolean).join(", ")}
                </small>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && !loading && query.trim().length >= 2 && results.length === 0 && (
        <ul className="suggestions">
          <li className="no-results">No se encontró esa ciudad 😕</li>
        </ul>
      )}
    </div>
  );
}
