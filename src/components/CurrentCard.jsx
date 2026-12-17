import { useState } from "react";
import { spriteArt, spritePixel, pickMessage } from "../lib/pokemonWeather";
import { windDirLabel } from "../lib/api";

export default function CurrentCard({ theme, current }) {
  const [broken, setBroken] = useState(false);
  const message = pickMessage(theme);

  const stats = [
    { label: "Sensación térmica", value: `${Math.round(current.apparent_temperature)}°`, icon: "🌡️" },
    { label: "Humedad", value: `${current.relative_humidity_2m}%`, icon: "💧" },
    { label: "Viento", value: `${Math.round(current.wind_speed_10m)} km/h ${windDirLabel(current.wind_direction_10m)}`, icon: "💨" },
    { label: "Precipitación", value: `${current.precipitation} mm`, icon: "☔" },
  ];

  return (
    <section className="current-card card">
      <div className="current-main">
        <div className="pokemon-side">
          <div className={`type-badge ${theme.typeClass}`}>{theme.type}</div>
          <div className="sprite-wrap">
            {!broken ? (
              <img
                className="pokemon-sprite"
                src={spriteArt(theme.dex)}
                alt={theme.pokemon}
                onError={() => setBroken(true)}
              />
            ) : (
              <img
                className="pokemon-sprite pixel"
                src={spritePixel(theme.dex)}
                alt={theme.pokemon}
              />
            )}
          </div>
          <span className="pokemon-name">#{String(theme.dex).padStart(3, "0")} {theme.pokemon}</span>
        </div>

        <div className="weather-side">
          <div className="speech-bubble">{message}</div>
          <div className="temp-row">
            <span className="big-temp">{Math.round(current.temperature_2m)}°</span>
            <div className="condition-info">
              <span className="condition-name">{theme.name}</span>
              <span className="city-hint">Clima actual</span>
            </div>
          </div>
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-icon">{s.icon}</span>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sun-times">
        <span>🌅 Amanece {current.sunrise?.slice(11, 16)}</span>
        <span>🌇 Atardece {current.sunset?.slice(11, 16)}</span>
      </div>
    </section>
  );
}
