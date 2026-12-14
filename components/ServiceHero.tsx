"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ServiceHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  /** 16:9 header image (docs/asset-prompts.md S1–S6). Gradient until set. */
  image?: string | null;
  /**
   * "cover": image fills the header behind the text (default).
   * "right": on large screens the image sits in the right half and the text
   * keeps the left half, for photos whose subject isn't on the right.
   */
  imageLayout?: "cover" | "right";
  /** Tailwind object-position classes for the cover image, e.g. to keep the subject in frame on phones. */
  imagePosition?: string;
}

export default function ServiceHero({
  eyebrow,
  title,
  highlight,
  subtitle,
  breadcrumbs,
  image,
  imageLayout = "cover",
  imagePosition = "object-center",
}: ServiceHeroProps) {
  const split = image && imageLayout === "right";

  // Same height on every page (the tallest title's height at each screen size), so
  // headers don't jump between pages. min-height, so a longer title can still grow.
  // Content is centred vertically in the extra space.
  return (
    <section className="relative flex flex-col justify-center min-h-[540px] sm:min-h-[480px] lg:min-h-[632px] bg-gradient-to-br from-[#1a1a2e] via-[#1a1a2e] to-[#0d2016] pt-32 lg:pt-40 pb-20 lg:pb-24 overflow-hidden">
      {image && !split && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className={`object-cover ${imagePosition}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/90 via-[#1a1a2e]/60 to-[#1a1a2e]/20" />
        </>
      )}
      {split && (
        <div className="absolute inset-0 lg:left-1/2">
          <Image src={image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[90%_50%] lg:object-center" />
          {/* phones/tablets: image sits behind the text, so darken it */}
          <div className="absolute inset-0 bg-[#1a1a2e]/75 lg:hidden" />
          {/* desktop: soft fade into the navy text side */}
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#1a1a2e] to-transparent hidden lg:block" />
        </div>
      )}

      {/* Decorative accents */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-20 w-72 h-72 bg-[#c9a227]/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-96 h-96 bg-[#6b9e2b]/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={split ? "lg:max-w-[46%]" : undefined}>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mb-6 flex items-center gap-1.5 text-xs font-[family-name:var(--font-body)] text-white/50"
          >
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={12} className="text-white/30" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#c9a227] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white/80">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
          className="text-[#c9a227] font-[family-name:var(--font-body)] font-bold uppercase tracking-widest text-xs mb-4"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="font-[family-name:var(--font-heading)] text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight max-w-3xl"
        >
          {title}
          {highlight && (
            <>
              {" "}
              <span className="text-[#c9a227]">{highlight}</span>
            </>
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="font-[family-name:var(--font-body)] text-white/70 text-base sm:text-lg max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
        </div>
      </div>
    </section>
  );
}
