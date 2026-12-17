import { spritePixel, weatherTheme, CONDITION_EMOJI } from "../lib/pokemonWeather";
import { nextHours, hourLabel } from "../lib/api";

export default function HourlyStrip({ data }) {
  const hours = nextHours(data, 12);
  return (
    <section className="hourly card">
      <h2>⏳ Próximas horas</h2>
      <div className="hourly-scroll">
        {hours.map((h) => {
          const t = weatherTheme(h.code, h.isDay);
          return (
            <HourCard key={h.time} hour={h} theme={t} />
          );
        })}
      </div>
    </section>
  );
}

function HourCard({ hour, theme }) {
  return (
    <div className="hour-card">
      <span className="hour-time">{hourLabel(hour.time)}</span>
      <img
        className="hour-sprite"
        src={spritePixel(theme.dex)}
        alt={theme.pokemon}
        title={`${theme.pokemon} — ${theme.name}`}
      />
      <span className="hour-emoji">{CONDITION_EMOJI[theme.key]}</span>
      <span className="hour-temp">{Math.round(hour.temp)}°</span>
      <span className="hour-pop">💧{hour.pop}%</span>
    </div>
  );
}
