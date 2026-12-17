import { useMemo } from "react";

const rand = (min, max) => min + Math.random() * (max - min);

// Partículas ambientales según el tema del clima
export default function WeatherEffects({ theme }) {
  const rain = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: rand(-2, 102),
        delay: rand(0, 2.5),
        duration: rand(0.7, 1.4),
        opacity: rand(0.25, 0.7),
        len: rand(14, 32),
      })),
    []
  );
  const snow = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: rand(-2, 102),
        delay: rand(0, 6),
        duration: rand(6, 12),
        size: rand(4, 10),
        drift: rand(-40, 40),
      })),
    []
  );
  const embers = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        bottom: rand(0, 40),
        delay: rand(0, 8),
        duration: rand(7, 14),
        size: rand(3, 7),
      })),
    []
  );
  const stars = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        top: rand(0, 70),
        delay: rand(0, 4),
        duration: rand(2, 5),
        size: rand(1.5, 3.5),
      })),
    []
  );
  const clouds = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        top: rand(2, 55),
        delay: rand(-30, 0),
        duration: rand(35, 70),
        scale: rand(0.7, 1.8),
        opacity: rand(0.35, 0.8),
      })),
    []
  );

  const showRain = theme === "rain" || theme === "drizzle" || theme === "storm";
  const showClouds =
    theme === "cloudy" || theme === "partly" || showRain || theme === "storm";

  return (
    <div className="effects" aria-hidden="true">
      {theme === "dark" &&
        stars.map((s) => (
          <span
            key={`st${s.id}`}
            className="fx-star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}

      {theme === "fire" &&
        embers.map((e) => (
          <span
            key={`em${e.id}`}
            className="fx-ember"
            style={{
              left: `${e.left}%`,
              bottom: `${e.bottom}%`,
              width: e.size,
              height: e.size,
              animationDelay: `${e.delay}s`,
              animationDuration: `${e.duration}s`,
            }}
          />
        ))}

      {showClouds &&
        clouds.map((c) => (
          <span
            key={`cl${c.id}`}
            className="fx-cloud"
            style={{
              top: `${c.top}%`,
              opacity: c.opacity,
              transform: `scale(${c.scale})`,
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.duration}s`,
            }}
          />
        ))}

      {theme === "fog" &&
        [0, 1, 2].map((i) => (
          <span
            key={`fg${i}`}
            className="fx-fog"
            style={{
              top: `${15 + i * 28}%`,
              animationDelay: `${i * -12}s`,
              animationDuration: `${38 + i * 10}s`,
            }}
          />
        ))}

      {showRain &&
        rain.map((d) => (
          <span
            key={`rn${d.id}`}
            className="fx-drop"
            style={{
              left: `${d.left}%`,
              height: d.len,
              opacity: d.opacity,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.duration}s`,
            }}
          />
        ))}

      {theme === "snow" &&
        snow.map((s) => (
          <span
            key={`sn${s.id}`}
            className="fx-snow"
            style={{
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              ["--drift"]: `${s.drift}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}

      {theme === "storm" && (
        <>
          <span className="fx-flash fx-flash-1" />
          <span className="fx-flash fx-flash-2" />
        </>
      )}
    </div>
  );
}
