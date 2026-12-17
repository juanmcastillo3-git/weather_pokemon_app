import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherEffects from "./components/WeatherEffects";
import CurrentCard from "./components/CurrentCard";
import HourlyStrip from "./components/HourlyStrip";
import DailyCards from "./components/DailyCards";
import { getForecast } from "./lib/api";
import { weatherTheme } from "./lib/pokemonWeather";

const DEFAULT_CITY = {
  name: "Buenos Aires",
  admin1: "Ciudad Autónoma de Buenos Aires",
  country: "Argentina",
  latitude: -34.60735,
  longitude: -58.43717,
};

export default function App() {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);
    getForecast(city.latitude, city.longitude, ctrl.signal)
      .then((res) => {
        if (!alive) return;
        setData(res);
        setLoading(false);
      })
      .catch((err) => {
        if (!alive || err.name === "AbortError") return;
        setError(err.message || "Algo salió mal");
        setLoading(false);
      });
    return () => {
      alive = false;
      ctrl.abort();
    };
  }, [city]);

  const theme = weatherTheme(
    data?.current?.weather_code ?? 1,
    data?.current?.is_day ?? 1
  );

  return (
    <div className={`app theme-${theme.key}`}>
      <WeatherEffects theme={theme.key} />

      <header className="header">
        <div className="logo">
          <span className="pokeball" />
          <h1>PokéClima</h1>
        </div>
        <p className="tagline">El clima al estilo Pokémon — solo los 151 originales</p>
        <SearchBar onSelect={setCity} />
      </header>

      <main className="content">
        {loading && <PokeLoader />}
        {error && (
          <div className="error card">
            <p>⚠️ {error}</p>
            <button onClick={() => setCity({ ...city })}>Reintentar</button>
          </div>
        )}
        {!loading && !error && data?.current && (
          <>
            <h2 className="city-title">
              📍 {city.name}
              <small>
                {[city.admin1, city.country].filter(Boolean).join(", ")}
              </small>
            </h2>
            <CurrentCard theme={theme} current={data.current} />
            <HourlyStrip data={data} />
            <DailyCards data={data} />
          </>
        )}
      </main>

      <footer className="footer">
        Datos de{" "}
        <a href="https://open-meteo.com" target="_blank" rel="noreferrer">
          Open-Meteo
        </a>{" "}
        · Sprites de{" "}
        <a href="https://pokeapi.co" target="_blank" rel="noreferrer">
          PokéAPI
        </a>{" "}
        · Hecho con ⚡ por un entrenador clima-maniático
      </footer>
    </div>
  );
}

function PokeLoader() {
  return (
    <div className="loader">
      <div className="pokeball spinning" />
      <p>Buscando el clima… ¡Pika pika!</p>
    </div>
  );
}
