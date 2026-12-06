"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { HERO_TRACKS, type HeroTrack } from "@/data/hero";
import { whatsappLink } from "@/lib/site";
import { track as trackEvent } from "@/lib/analytics";

const ROTATE_MS = 8000;

const TRUST_ITEMS = ["TAAP Registered", "LCCI Affiliated", "End-to-End Support"];

function TrackBackground({
  t,
  active,
  reduceMotion,
}: {
  t: HeroTrack;
  active: boolean;
  reduceMotion: boolean;
}) {
  const { videoDesktop, videoMobile, posterDesktop, posterMobile } = t.media;
  const showVideo = active && !reduceMotion && (videoDesktop || videoMobile);

  return (
    <div
      aria-hidden
      className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
        active ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Placeholder / fallback layer */}
      <div className={`absolute inset-0 bg-gradient-to-br ${t.gradient}`} />
      <div className={`absolute top-1/4 right-1/5 w-[32rem] h-[32rem] ${t.glow} rounded-full blur-3xl`} />

      {/* Posters double as the video's loading frame (video is transparent until it plays) */}
      {posterMobile && (
        <Image
          src={posterMobile}
          alt=""
          fill
          priority={t.id === "umrah"}
          sizes="100vw"
          className="object-cover md:hidden"
        />
      )}
      {posterDesktop && (
        <Image
          src={posterDesktop}
          alt=""
          fill
          priority={t.id === "umrah"}
          sizes="100vw"
          className={`object-cover ${posterMobile ? "hidden md:block" : ""}`}
        />
      )}

      {showVideo && (
        <video
          key={t.id}
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          {videoMobile && <source src={videoMobile} type="video/mp4" media="(max-width: 767px)" />}
          {videoDesktop && <source src={videoDesktop} type="video/mp4" />}
        </video>
      )}
    </div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = HERO_TRACKS[index];

  useEffect(() => {
    if (!autoplay || paused || reduceMotion) return;
    timer.current = setTimeout(() => setIndex((i) => (i + 1) % HERO_TRACKS.length), ROTATE_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [index, autoplay, paused, reduceMotion]);

  const select = useCallback((i: number) => {
    setIndex(i);
    setAutoplay(false); // once someone chooses, stop rotating under them
    trackEvent("hero_tab", { track: HERO_TRACKS[i].id });
  }, []);

  const hrefFor = (href: string) => (href === "whatsapp" ? whatsappLink(current.whatsappText) : href);
  const isExternal = (href: string) => href === "whatsapp";

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col overflow-hidden bg-[#0d1120]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <h1 className="sr-only">
        Goldviz Travels &amp; Tours: Umrah, Honeymoon and Holiday Packages, Visa
        Consultancy and Air Tickets from Pakistan
      </h1>

      {/* Backgrounds */}
      {HERO_TRACKS.map((t, i) => (
        <TrackBackground key={t.id} t={t} active={i === index} reduceMotion={reduceMotion} />
      ))}

      {/* Legibility scrim (stronger on the left where text sits) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/10" />
      <div className="absolute inset-0 bg-black/25 md:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Copy */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 lg:pt-40">
          <div className="max-w-2xl min-h-[420px] sm:min-h-[400px]">
            {/* initial={false}: the first slide is visible in the server HTML (no fade-in), which keeps LCP fast. */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <p className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-[#e8c84a] text-xs font-[family-name:var(--font-body)] font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-7">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#e8c84a]" />
                  {current.eyebrow}
                </p>

                <h2 className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.05] mb-6">
                  {current.title}
                  <br />
                  <span className="text-[#e8c84a]">{current.highlight}</span>
                </h2>

                <p className="font-[family-name:var(--font-body)] text-white/80 text-lg sm:text-xl leading-relaxed mb-9 max-w-xl">
                  {current.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href={current.primary.href}
                    className="group inline-flex items-center justify-center gap-2 bg-[#c9a227] hover:bg-[#e8c84a] text-[#1a1a2e] font-[family-name:var(--font-body)] font-bold text-base px-8 py-4 rounded-full transition-all duration-200 shadow-lg shadow-black/20 hover:-translate-y-0.5"
                  >
                    {current.primary.label}
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <a
                    href={hrefFor(current.secondary.href)}
                    target={isExternal(current.secondary.href) ? "_blank" : undefined}
                    rel={isExternal(current.secondary.href) ? "noopener noreferrer" : undefined}
                    data-track={`hero_${current.id}`}
                    className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white bg-white/5 backdrop-blur-sm text-white font-[family-name:var(--font-body)] font-bold text-base px-8 py-4 rounded-full transition-all duration-200"
                  >
                    {isExternal(current.secondary.href) && <FaWhatsapp size={18} />}
                    {current.secondary.label}
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Trust row (static) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {TRUST_ITEMS.map((item) => (
                <span key={item} className="flex items-center gap-2 text-white/70 font-[family-name:var(--font-body)] text-sm">
                  <CheckCircle2 size={16} className="text-[#8fc24a] shrink-0" />
                  {item}
                </span>
              ))}
              <span className="inline-flex items-center gap-1.5 bg-[#E8003D] text-white font-[family-name:var(--font-body)] font-bold text-xs px-3 py-1.5 rounded-full">
                <Image src="/fjMiniLogo.webp" alt="" width={16} height={16} className="w-4 h-4 object-contain brightness-0 invert" />
                Authorized FlyJinnah Agent
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Track selector */}
      <div className="relative z-10 border-t border-white/15 bg-black/25 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div role="tablist" aria-label="Choose your journey" className="grid grid-cols-3">
            {HERO_TRACKS.map((t, i) => {
              const active = i === index;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => select(i)}
                  className={`relative text-left px-2 sm:px-5 py-4 sm:py-5 transition-colors ${
                    active ? "text-white" : "text-white/55 hover:text-white/85"
                  }`}
                >
                  {/* progress bar */}
                  <span className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 overflow-hidden">
                    {active && (
                      <span
                        key={`${t.id}-${autoplay && !paused && !reduceMotion}`}
                        className="block h-full bg-[#c9a227] origin-left"
                        style={
                          autoplay && !reduceMotion
                            ? {
                                animation: `hero-progress ${ROTATE_MS}ms linear forwards`,
                                animationPlayState: paused ? "paused" : "running",
                              }
                            : undefined
                        }
                      />
                    )}
                  </span>
                  <span className="block font-[family-name:var(--font-heading)] font-bold text-sm sm:text-lg leading-tight">
                    <span className="sm:hidden">{t.tabShort}</span>
                    <span className="hidden sm:inline">{t.tab}</span>
                  </span>
                  <span className="hidden sm:block font-[family-name:var(--font-body)] text-xs text-white/50 mt-1">
                    {t.tabHint}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
