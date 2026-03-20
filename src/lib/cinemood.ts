export type MoodboardImage = {
  filePath: string;
  width: number;
  height: number;
  alt: string;
};

export type CineMoodMovie = {
  id: number;
  title: string;
  originalTitle: string;
  overview: string;
  tagline: string;
  releaseDate: string;
  posterPath: string | null;
  backdropPath: string | null;
  stills: MoodboardImage[];
  palette: {
    background: string;
    accent: string;
    shadow: string;
  };
  artDirection: string;
};

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export function getTmdbImage(path: string | null, size = "original") {
  return path ? `${TMDB_IMAGE_BASE}/${size}${path}` : null;
}

export function derivePaletteFromPoster(seed: string | null) {
  const input = seed ?? "cinemood";
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = input.charCodeAt(index) + ((hash << 5) - hash);
  }

  const hue = Math.abs(hash) % 360;
  const accentHue = (hue + 28) % 360;

  return {
    background: `hsl(${hue} 22% 16%)`,
    accent: `hsl(${accentHue} 58% 68%)`,
    shadow: `hsla(${hue} 45% 8% / 0.52)`
  };
}

export function derivePaletteFromRgb(red: number, green: number, blue: number) {
  const [hue, saturation, lightness] = rgbToHsl(red, green, blue);

  return {
    background: `hsl(${Math.round(hue)} ${Math.max(18, Math.round(saturation * 0.58))}% ${Math.max(12, Math.round(lightness * 0.36))}%)`,
    accent: `hsl(${Math.round((hue + 18) % 360)} ${Math.min(78, Math.round(saturation * 0.92 + 14))}% ${Math.min(74, Math.max(58, Math.round(lightness * 1.22 + 12)))}%)`,
    shadow: `hsla(${Math.round(hue)} ${Math.max(24, Math.round(saturation * 0.74))}% 6% / 0.5)`
  };
}

function rgbToHsl(red: number, green: number, blue: number) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let hue = 0;
  const lightness = (max + min) / 2;
  const saturation =
    delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));

  if (delta !== 0) {
    switch (max) {
      case r:
        hue = 60 * (((g - b) / delta) % 6);
        break;
      case g:
        hue = 60 * ((b - r) / delta + 2);
        break;
      default:
        hue = 60 * ((r - g) / delta + 4);
        break;
    }
  }

  if (hue < 0) {
    hue += 360;
  }

  return [hue, saturation * 100, lightness * 100] as const;
}

export function describeArtDirection(overview: string, title: string) {
  const text = `${title} ${overview}`.toLowerCase();

  if (/(space|future|robot|dream|memory|moon|alien|星际|未来|梦|记忆)/.test(text)) {
    return "A dreamy sci-fi moodboard with nocturnal contrast, metallic glows, and reflective negative space.";
  }

  if (/(love|heart|summer|youth|romance|关系|爱情|青春|夏天)/.test(text)) {
    return "Soft romantic framing with tactile warmth, close-up intimacy, and a sun-faded palette that feels tender and lived-in.";
  }

  if (/(crime|murder|war|revenge|police|杀|罪|战争|复仇|警察)/.test(text)) {
    return "A tense cinematic language built on low-key lighting, bruised shadows, and precise compositions that hold back information.";
  }

  return "Curated like an auteur scrapbook: sculpted light, textured shadows, and stillness punctuated by graphic moments of color.";
}

export const fallbackMovie: CineMoodMovie = {
  id: 550,
  title: "Fight Club",
  originalTitle: "Fight Club",
  overview:
    "An insomniac office worker and a soap salesman build an underground world where identity, desire, and collapse blur into each other.",
  tagline: "Mischief. Mayhem. Soap.",
  releaseDate: "1999-10-15",
  posterPath: "/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg",
  backdropPath: "/52AfXWuXCHn3UjD17rBruA9f5qb.jpg",
  stills: [
    {
      filePath: "/rr7E0NoGKxvbkb89eR1GwfoYjpA.jpg",
      width: 1200,
      height: 675,
      alt: "Fight Club still 1"
    },
    {
      filePath: "/fCayJrkfRaCRCTh8GqN30f8oyQF.jpg",
      width: 1000,
      height: 1500,
      alt: "Fight Club still 2"
    },
    {
      filePath: "/811DjJTon9gD6hZ8nCjSitaIXFQ.jpg",
      width: 1200,
      height: 675,
      alt: "Fight Club still 3"
    },
    {
      filePath: "/hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
      width: 1000,
      height: 1500,
      alt: "Fight Club still 4"
    }
  ],
  palette: derivePaletteFromPoster("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"),
  artDirection:
    "An unstable urban palette of nicotine warmth, institutional green, and bruised shadows, arranged like torn pages from a dissociative diary."
};
