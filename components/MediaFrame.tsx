import Image from "next/image";

interface MediaFrameProps {
  src: string | null;
  alt: string;
  /** Tailwind aspect class, e.g. "aspect-[4/5]" */
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Placeholder gradient while the real asset is pending */
  placeholder?: string;
  children?: React.ReactNode;
}

// Image slot that degrades to a branded gradient until the asset exists.
export default function MediaFrame({
  src,
  alt,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority,
  className = "",
  placeholder = "from-[#1a1a2e] via-[#2a2440] to-[#3d3320]",
  children,
}: MediaFrameProps) {
  return (
    <div className={`relative overflow-hidden ${aspect} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div aria-hidden className={`absolute inset-0 bg-gradient-to-br ${placeholder}`}>
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-[#c9a227]/20 blur-2xl" />
          <div className="absolute bottom-0 left-0 w-40 h-40 rounded-full bg-white/5 blur-2xl" />
        </div>
      )}
      {children}
    </div>
  );
}
