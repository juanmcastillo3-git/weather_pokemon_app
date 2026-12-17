import { spritePixel, weatherTheme, CONDITION_EMOJI } from "../lib/pokemonWeather";
import { dayLabel } from "../lib/api";

export default function DailyCards({ data }) {
  const d = data.daily;
  if (!d?.time) return null;

  return (
    <section className="daily card">
      <h2>📅 Próximos 7 días</h2>
      <div className="daily-grid">
        {d.time.map((t, i) => {
          const theme = weatherTheme(d.weather_code[i], 1);
          return (
            <DayCard
              key={t}
              date={t}
              index={i}
              max={d.temperature_2m_max[i]}
              min={d.temperature_2m_min[i]}
              pop={d.precipitation_probability_max?.[i] ?? 0}
              theme={theme}
            />
          );
        })}
      </div>
    </section>
  );
}

function DayCard({ date, index, max, min, pop, theme }) {
  const label = index === 0 ? "Hoy" : dayLabel(date);
  return (
    <div className="day-card">
      <span className="day-name">{label}</span>
      <img
        className="day-sprite"
        src={spritePixel(theme.dex)}
        alt={theme.pokemon}
        title={`${theme.pokemon} — ${theme.name}`}
      />
      <span className="day-emoji">{CONDITION_EMOJI[theme.key]}</span>
      <span className="day-temps">
        <b>{Math.round(max)}°</b> / {Math.round(min)}°
      </span>
      <span className="day-pop">💧{pop}%</span>
    </div>
  );
}
