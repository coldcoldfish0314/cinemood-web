"use client";

import type { CSSProperties, FormEvent } from "react";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Camera, Clapperboard, Film, Search, Sparkles } from "lucide-react";

import { CineMoodMovie, fallbackMovie, getTmdbImage } from "@/lib/cinemood";

type SearchState = {
  movie: CineMoodMovie;
  query: string;
  submittedQuery: string;
  loading: boolean;
  error: string | null;
};

const curatedStillsLayout = [
  {
    frame: "md:col-span-5 md:row-span-3 md:-translate-x-6 md:translate-y-10",
    imageHeight: "min-h-[340px]",
    rotate: 2.4,
    depth: "perspective(1800px) rotateZ(2.4deg) rotateX(2deg) rotateY(-3deg)",
    zIndex: 20
  },
  {
    frame: "md:col-span-3 md:row-span-4 md:-translate-x-10 md:-translate-y-3",
    imageHeight: "min-h-[420px]",
    rotate: -2.2,
    depth: "perspective(1800px) rotateZ(-2.2deg) rotateX(-1deg) rotateY(3deg)",
    zIndex: 30
  },
  {
    frame: "md:col-span-4 md:row-span-2 md:translate-x-5 md:-translate-y-6",
    imageHeight: "min-h-[250px]",
    rotate: 1.6,
    depth: "perspective(1800px) rotateZ(1.6deg) rotateX(1deg) rotateY(2.4deg)",
    zIndex: 10
  },
  {
    frame: "md:col-span-6 md:row-span-3 md:translate-x-12 md:-translate-y-12",
    imageHeight: "min-h-[320px]",
    rotate: -2.8,
    depth: "perspective(1800px) rotateZ(-2.8deg) rotateX(-2deg) rotateY(-2deg)",
    zIndex: 40
  }
] as const;

export function CineMoodPage() {
  const [state, setState] = useState<SearchState>({
    movie: fallbackMovie,
    query: "",
    submittedQuery: fallbackMovie.title,
    loading: false,
    error: null
  });

  const posterUrl = getTmdbImage(state.movie.posterPath, "w780");
  const hasNoStills = state.movie.stills.length === 0;
  const releaseYear = state.movie.releaseDate ? state.movie.releaseDate.split("-")[0] : "Unknown";
  const curatorLine = state.movie.tagline || "这是一场视觉与灵魂的私奔。";

  const stills = useMemo(() => {
    const fromMovie = state.movie.stills.length > 0 ? state.movie.stills : fallbackMovie.stills;
    return fromMovie.slice(0, 4);
  }, [state.movie.stills]);

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const keyword = state.query.trim();

    if (!keyword) {
      setState((current) => ({
        ...current,
        error: "请输入电影名，例如 In the Mood for Love 或 花样年华。"
      }));
      return;
    }

    setState((current) => ({
      ...current,
      loading: true,
      error: null,
      submittedQuery: keyword
    }));

    try {
      const response = await fetch(`/api/tmdb/search?query=${encodeURIComponent(keyword)}`);
      const data = (await response.json()) as CineMoodMovie | { error: string };

      if (!response.ok || "error" in data) {
        throw new Error("error" in data ? data.error : "Search failed.");
      }

      setState((current) => ({
        ...current,
        movie: data,
        loading: false
      }));
    } catch (error) {
      setState((current) => ({
        ...current,
        loading: false,
        error: error instanceof Error ? error.message : "搜索失败，请稍后重试。"
      }));
    }
  }

  return (
    <main
      className="cinemood-shell relative min-h-screen overflow-hidden bg-[rgb(var(--paper-rgb))] text-[rgb(var(--ink-rgb))]"
      style={
        {
          "--cinemood-bg": state.movie.palette.background,
          "--cinemood-accent": state.movie.palette.accent,
          "--cinemood-shadow": state.movie.palette.shadow
        } as CSSProperties
      }
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.14),transparent_28%),linear-gradient(180deg,rgba(5,5,6,0.14),rgba(5,5,6,0.72))]" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-grain opacity-70" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-10 px-5 py-8 md:px-10 lg:px-16">
        <motion.header
          className="mx-auto flex w-full max-w-3xl flex-col gap-6 border-b border-white/10 pb-8 text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto max-w-2xl">
            <p className="font-sans text-xs uppercase tracking-[0.4em] text-white/55">CineMood Archive</p>
            <h1 className="mt-3 font-serif text-5xl leading-[0.9] tracking-[-0.04em] md:text-7xl">
              以电影海报的情绪，展开一页电影档案式视觉剪贴簿
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-serif text-lg leading-8 text-white/72">
              搜索任意电影标题，抽取海报与剧照，生成一块带有动态底色、轻微错位旋转和幕后注解的迷影 moodboard。
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="mx-auto w-full max-w-2xl rounded-[28px] border border-white/12 bg-white/8 p-3 shadow-curator backdrop-blur-xl"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="group flex flex-1 items-center gap-3 rounded-[22px] border border-white/10 bg-black/20 px-4 py-3">
                <Search className="h-4 w-4 text-white/55" />
                <input
                  value={state.query}
                  onChange={(event) =>
                    setState((current) => ({
                      ...current,
                      query: event.target.value,
                      error: null
                    }))
                  }
                  placeholder="输入电影名 / Search a film title"
                  className="w-full bg-transparent font-serif text-base text-white outline-none placeholder:text-white/35"
                />
              </label>

              <button
                type="submit"
                disabled={state.loading}
                className="inline-flex items-center justify-center gap-2 rounded-[22px] bg-[var(--cinemood-accent)] px-5 py-3 font-sans text-sm uppercase tracking-[0.24em] text-black transition hover:scale-[1.01] disabled:cursor-wait disabled:opacity-70"
              >
                <Sparkles className="h-4 w-4" />
                {state.loading ? "Searching" : "Curate"}
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm text-white/55">
              <span className="inline-flex items-center gap-2">
                <Clapperboard className="h-4 w-4" />
                当前参考: {state.submittedQuery}
              </span>
              {state.error ? <span className="text-amber-200">{state.error}</span> : null}
            </div>
          </form>
        </motion.header>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <motion.div
            key={state.movie.id}
            className="cinemood-gallery grid auto-rows-[110px] grid-cols-1 gap-5 md:grid-cols-12 md:grid-rows-[repeat(8,minmax(62px,auto))]"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
          >
            <motion.article
              className="cinemood-gallery-card group relative overflow-hidden rounded-frame border border-white/10 bg-white/10 p-3 shadow-2xl md:col-span-4 md:row-span-6 md:translate-y-3"
              style={{
                zIndex: 50,
                transform: "perspective(1800px) rotateZ(-1.8deg) rotateX(1.6deg) rotateY(-3deg)"
              }}
              variants={{
                hidden: { opacity: 0, y: 24, rotate: -2 },
                visible: { opacity: 1, y: 0, rotate: -2 }
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="cinemood-image-frame relative min-h-[540px] overflow-hidden rounded-[24px] bg-black/30">
                {state.loading ? (
                  <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.04)_40%,rgba(0,0,0,0.2))]" />
                ) : null}
                {posterUrl ? (
                  <motion.img
                    key={posterUrl}
                    src={posterUrl}
                    alt={`${state.movie.title} poster`}
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[linear-gradient(145deg,#3a342f,#181515_58%,#625346)]" />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-6">
                  <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-white/55">
                    Main Poster
                  </p>
                  <h2 className="mt-2 font-serif text-3xl tracking-[-0.04em] md:text-4xl">
                    {state.movie.title}
                  </h2>
                  <p className="mt-2 font-serif text-sm text-white/70">{state.movie.originalTitle}</p>
                </div>
              </div>
            </motion.article>

            {stills.map((still, index) => (
              <motion.article
                key={still.filePath}
                className={`cinemood-gallery-card group relative overflow-hidden rounded-frame border border-white/10 bg-white/10 p-3 shadow-2xl ${
                  curatedStillsLayout[index]?.frame ?? "md:col-span-4 md:row-span-2"
                }`}
                style={{
                  zIndex: curatedStillsLayout[index]?.zIndex ?? 10,
                  transform:
                    curatedStillsLayout[index]?.depth ??
                    "perspective(1800px) rotateZ(1deg) rotateX(1deg) rotateY(-1deg)"
                }}
                variants={{
                  hidden: { opacity: 0, y: 28, rotate: curatedStillsLayout[index]?.rotate ?? 1 },
                  visible: { opacity: 1, y: 0, rotate: curatedStillsLayout[index]?.rotate ?? 1 }
                }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className={`cinemood-image-frame relative overflow-hidden rounded-[24px] bg-black/25 ${
                    curatedStillsLayout[index]?.imageHeight ?? "min-h-[280px]"
                  }`}
                >
                  {state.loading ? (
                    <div className="absolute inset-0 animate-pulse bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03)_42%,rgba(0,0,0,0.22))]" />
                  ) : null}
                  <motion.img
                    key={`${state.movie.id}-${still.filePath}`}
                    src={getTmdbImage(still.filePath, "w1280") ?? ""}
                    alt={still.alt}
                    className="h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.85, delay: index * 0.06, ease: "easeOut" }}
                  />
                </div>
              </motion.article>
            ))}

            <motion.article
              className="relative rounded-[28px] border border-white/10 bg-white/6 p-6 shadow-curator backdrop-blur-md md:col-span-8 md:row-span-2 md:-mt-10 md:self-end md:translate-x-6"
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: { opacity: 1, y: 0 }
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex flex-wrap items-baseline gap-3">
                <h2 className="font-serif text-2xl tracking-[-0.04em] md:text-3xl">
                  {state.movie.title}
                </h2>
                <span className="font-sans text-sm font-light uppercase tracking-[0.24em] text-white/45">
                  {releaseYear}
                </span>
              </div>
              <p className="mt-3 font-serif text-sm italic leading-7 text-white/62">“{curatorLine}”</p>
            </motion.article>
          </motion.div>

          <motion.aside
            className="flex flex-col gap-5 self-start rounded-[32px] border border-white/10 bg-black/20 p-6 shadow-curator backdrop-blur-xl"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.35em] text-white/50">
                  Behind the Scenes
                </p>
                <h3 className="mt-2 font-serif text-3xl tracking-[-0.04em]">{state.movie.title}</h3>
              </div>
              <Camera className="h-5 w-5 text-[var(--cinemood-accent)]" />
            </div>

            <dl className="grid gap-4">
              <div>
                <dt className="font-sans text-[11px] uppercase tracking-[0.26em] text-white/42">Overview</dt>
                <dd className="mt-2 font-serif text-base leading-8 text-white/78">{state.movie.overview}</dd>
              </div>

              <div>
                <dt className="font-sans text-[11px] uppercase tracking-[0.26em] text-white/42">Art Direction</dt>
                <dd className="mt-2 font-serif text-base leading-8 text-white/72">
                  {state.movie.artDirection}
                </dd>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-sm text-white/60">
                <div>
                  <dt className="font-sans uppercase tracking-[0.2em] text-white/38">Release</dt>
                  <dd className="mt-2 font-serif text-base text-white/80">
                    {state.movie.releaseDate || "Unknown"}
                  </dd>
                </div>
                <div>
                  <dt className="font-sans uppercase tracking-[0.2em] text-white/38">Palette</dt>
                  <dd className="mt-2 flex items-center gap-2">
                    <span
                      className="h-4 w-4 rounded-full border border-white/15"
                      style={{ backgroundColor: state.movie.palette.accent }}
                    />
                    <span className="font-serif text-base text-white/80">Poster-led wash</span>
                  </dd>
                </div>
              </div>
            </dl>

            {hasNoStills ? (
              <div className="rounded-[24px] border border-dashed border-white/12 bg-white/5 p-4 text-white/62">
                <div className="flex items-center gap-3">
                  <Film className="h-4 w-4 text-[var(--cinemood-accent)]" />
                  <p className="m-0 font-sans text-[11px] uppercase tracking-[0.24em]">
                    Limited Gallery
                  </p>
                </div>
                <p className="mt-3 font-serif text-sm leading-7">
                  这部电影在 TMDB 上可用的高清剧照较少，目前先使用海报与后备图像保持版面结构。
                </p>
              </div>
            ) : null}
          </motion.aside>
        </section>
      </div>
    </main>
  );
}
