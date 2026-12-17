const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function searchCity(name, signal) {
  const url = `${GEO_URL}?name=${encodeURIComponent(name)}&count=6&language=es&format=json`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Error buscando la ciudad");
  const data = await res.json();
  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

export async function getForecast(lat, lon, signal) {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m",
    hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
    timezone: "auto",
    forecast_days: "7",
  });
  const res = await fetch(`${FORECAST_URL}?${params}`, { signal });
  if (!res.ok) throw new Error("Error obteniendo el pronóstico");
  return res.json();
}

// Devuelve las próximas N horas a partir del momento actual del lugar
export function nextHours(data, count = 12) {
  const { hourly, current } = data;
  if (!hourly?.time) return [];
  const currentTime = current.time.slice(0, 13); // "YYYY-MM-DDTHH"
  let start = hourly.time.findIndex((t) => t.slice(0, 13) >= currentTime);
  if (start < 0) start = 0;
  return hourly.time
    .slice(start, start + count)
    .map((t, i) => ({
      time: t,
      temp: hourly.temperature_2m[start + i],
      code: hourly.weather_code[start + i],
      pop: hourly.precipitation_probability?.[start + i] ?? 0,
      isDay: hourly.is_day?.[start + i] ?? 1,
    }));
}

export function hourLabel(isoTime) {
  return isoTime.slice(11, 16);
}

const DAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

export function dayLabel(isoDate) {
  const d = new Date(isoDate + "T12:00:00");
  return DAYS[d.getDay()];
}

export function windDirLabel(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SO", "O", "NO"];
  return dirs[Math.round(deg / 45) % 8];
}
