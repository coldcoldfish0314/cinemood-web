import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

import {
  CineMoodMovie,
  derivePaletteFromPoster,
  derivePaletteFromRgb,
  describeArtDirection
} from "@/lib/cinemood";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

type TmdbMovieResult = {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
};

type TmdbMovieDetail = TmdbMovieResult & {
  tagline: string;
};

type TmdbImage = {
  file_path: string;
  width: number;
  height: number;
};

async function fetchJson<T>(url: string) {
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_API_READ_TOKEN ?? ""}`,
      accept: "application/json"
    },
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error(`TMDB request failed with ${response.status}`);
  }

  return (await response.json()) as T;
}

async function extractPalette(posterPath: string | null) {
  if (!posterPath) {
    return derivePaletteFromPoster(null);
  }

  try {
    const response = await fetch(`${TMDB_IMAGE_BASE}/w780${posterPath}`, {
      next: { revalidate: 60 }
    });

    if (!response.ok) {
      throw new Error(`Poster fetch failed with ${response.status}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    const stats = await sharp(buffer).resize(96, 96, { fit: "cover" }).stats();
    const dominant = stats.dominant;

    return derivePaletteFromRgb(dominant.r, dominant.g, dominant.b);
  } catch {
    return derivePaletteFromPoster(posterPath);
  }
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("query")?.trim();

  if (!query) {
    return NextResponse.json({ error: "Missing query." }, { status: 400 });
  }

  if (!process.env.TMDB_API_READ_TOKEN) {
    return NextResponse.json({ error: "Missing TMDB_API_READ_TOKEN." }, { status: 500 });
  }

  try {
    const search = await fetchJson<{ results: TmdbMovieResult[] }>(
      `${TMDB_BASE}/search/movie?query=${encodeURIComponent(query)}&language=zh-CN&include_adult=false`
    );

    const movie = search.results[0];

    if (!movie) {
      return NextResponse.json({ error: "No movie found." }, { status: 404 });
    }

    const detail = await fetchJson<TmdbMovieDetail>(`${TMDB_BASE}/movie/${movie.id}?language=zh-CN`);

    const images = await fetchJson<{ backdrops: TmdbImage[] }>(
      `${TMDB_BASE}/movie/${movie.id}/images`
    );

    const stills = images.backdrops
      .filter((image) => image.width >= 1000)
      .slice(0, 4)
      .map((image, index) => ({
        filePath: image.file_path,
        width: image.width,
        height: image.height,
        alt: `${movie.title} still ${index + 1}`
      }));

    const curatedStills =
      stills.length > 0
        ? stills
        : movie.backdrop_path
          ? [
              {
                filePath: movie.backdrop_path,
                width: 1600,
                height: 900,
                alt: `${movie.title} backdrop still`
              }
            ]
          : [];

    const payload: CineMoodMovie = {
      id: movie.id,
      title: detail.title,
      originalTitle: detail.original_title,
      overview: detail.overview,
      tagline: detail.tagline ?? "",
      releaseDate: detail.release_date,
      posterPath: detail.poster_path,
      backdropPath: detail.backdrop_path,
      stills: curatedStills,
      palette: await extractPalette(detail.poster_path),
      artDirection: describeArtDirection(detail.overview, detail.title)
    };

    return NextResponse.json(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown TMDB error.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
