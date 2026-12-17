// Mapeo de códigos WMO de Open-Meteo → tema visual + Pokémon + frases
// Solo se usan Pokémon de la primera generación (los 151 originales)

const ART = (dex) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${dex}.png`;
const PIXEL = (dex) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${dex}.png`;

export const spriteArt = ART;
export const spritePixel = PIXEL;

const THEMES = {
  fire: {
    key: "fire",
    name: "Despejado",
    pokemon: "Charmander",
    dex: 4,
    type: "Fuego",
    typeClass: "type-fire",
    messages: [
      "¡Charmander está asando marshmallows con la cola! El sol está a puro fuego 🔥",
      "¡Qué día espectacular! Charmander dice que hasta su llama se siente feliz ✨",
      "A Charmander le encantan estos días. ¡Ojo con las insolaciones, entrenador!",
    ],
  },
  dark: {
    key: "dark",
    name: "Noche despejada",
    pokemon: "Clefairy",
    dex: 35,
    type: "Hada",
    typeClass: "type-fairy",
    messages: [
      "Clefairy salió a bailar bajo la luz de la luna. Noche despejada y mágica 🌙",
      "Las noches despejadas son las favoritas de Clefairy: se dice que absorbe luz lunar.",
      "Cielo estrellado sin una nube. Clefairy te invita a mirar las estrellas.",
    ],
  },
  partly: {
    key: "partly",
    name: "Parcialmente nublado",
    pokemon: "Pidgey",
    dex: 16,
    type: "Volador",
    typeClass: "type-flying",
    messages: [
      "Pidgey revolotea entre nubes y rayos de sol. ¡Día agradable para volar! 🍃",
      "Nubes y sol turnándose. Pidgey dice que es perfecto para entrenar al aire libre.",
    ],
  },
  cloudy: {
    key: "cloudy",
    name: "Nublado",
    pokemon: "Gengar",
    dex: 94,
    type: "Fantasma / Veneno",
    typeClass: "type-ghost",
    messages: [
      "Gengar sale a escondidas con el cielo gris. No te asustes… mucho 👻",
      "Cielo cubierto. Gengar dice que su sombra favorite es la de las nubes.",
      "Día gris, pero tranquilo. Gengar aprovecha para jugar bromas.",
    ],
  },
  fog: {
    key: "fog",
    name: "Niebla",
    pokemon: "Gastly",
    dex: 92,
    type: "Fantasma / Veneno",
    typeClass: "type-ghost",
    messages: [
      "Gastly se camufla perfecto en esta niebla… ¿o son sus gases? 💨",
      "Visibilidad reducida. Gastly recomienda ir despacio (y no seguir voces extrañas).",
    ],
  },
  drizzle: {
    key: "drizzle",
    name: "Llovizna",
    pokemon: "Squirtle",
    dex: 7,
    type: "Agua",
    typeClass: "type-water",
    messages: [
      "Squirtle disfruta la llovizna con su caparazón. Un chaparrón chiquito 🌦️",
      "Llovizna ligera. Squirtle dice que su chaqueta es el caparazón.",
    ],
  },
  rain: {
    key: "rain",
    name: "Lluvia",
    pokemon: "Psyduck",
    dex: 54,
    type: "Agua",
    typeClass: "type-water",
    messages: [
      "Psyduck está agarrándose la cabeza por el aguacero… o por su dolor de cabeza habitual 🌧️",
      "¡Está lloviendo en serio! Psyduck sugiere paraguas y chocolate caliente.",
      "Lluvia a full. Psyduck no se inmuta: es tipo agua, obviamente.",
    ],
  },
  snow: {
    key: "snow",
    name: "Nieve",
    pokemon: "Articuno",
    dex: 144,
    type: "Hielo / Volador",
    typeClass: "type-ice",
    messages: [
      "Articuno desciende con la nevada ❄️ ¡Abrígate, entrenador!",
      "Copos por todas partes. Dicen que donde vuela Articuno, la nieve lo sigue.",
      "Nieve fresca. Articuno congela el aire a su paso… ¡quedate calentito!",
    ],
  },
  storm: {
    key: "storm",
    name: "Tormenta eléctrica",
    pokemon: "Pikachu",
    dex: 25,
    type: "Eléctrico",
    typeClass: "type-electric",
    messages: [
      "¡PIKA PIKA! Pikachu está recargándose con cada rayo ⚡ ¡Quedate adentro!",
      "Tormenta eléctrica. Pikachu dice que los rayos son… deliciosos.",
      "Truenos a lo lejos. Pikachu te recomienda no subirse a árboles ⚡",
    ],
  },
};

export function weatherTheme(code, isDay = 1) {
  if (code === 0) return isDay ? THEMES.fire : THEMES.dark;
  if (code === 1 || code === 2) return THEMES.partly;
  if (code === 3) return THEMES.cloudy;
  if (code === 45 || code === 48) return THEMES.fog;
  if (code >= 51 && code <= 57) return THEMES.drizzle;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return THEMES.rain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return THEMES.snow;
  if (code >= 95) return THEMES.storm;
  return THEMES.partly;
}

export const CONDITION_EMOJI = {
  fire: "☀️",
  dark: "🌙",
  partly: "⛅",
  cloudy: "☁️",
  fog: "🌫️",
  drizzle: "🌦️",
  rain: "🌧️",
  snow: "❄️",
  storm: "⛈️",
};

export function pickMessage(theme) {
  const list = theme.messages;
  return list[Math.floor(Math.random() * list.length)];
}
