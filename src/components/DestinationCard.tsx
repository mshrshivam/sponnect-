import Link from "next/link";
import Image from "next/image";

export type Destination = {
  id: string;
  slug: string;
  name: string;
  location: string;
  duration: string;
  tagline: string;
  shortDescription: string;
  description?: string;
  theme: string;
  image?: string; // Optional local image path like /destinations/<id>.jpg
  photos?: string[]; // Added photos field
};

type Props = {
  destination: Destination;
};

export function DestinationCard({ destination }: Props) {
  const imageUrl =
    destination.image || // Prefer local image if configured
    destination.photos?.[0] || // Otherwise use first remote photo if available
    `https://source.unsplash.com/800x600/?${encodeURIComponent(
      destination.theme || "travel"
    )}`;

  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-[#2a2c31] shadow-[0_18px_45px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-sky-400/50 hover:shadow-[0_22px_60px_rgba(0,0,0,0.9)]"
    >
      <div className="relative h-52 w-full overflow-hidden">
        <Image
          src={imageUrl}
          alt={destination.name}
          fill
          sizes="(min-width: 1024px) 320px, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-slate-100 shadow-sm shadow-black/70 backdrop-blur">
          {destination.location}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-100">
            {destination.name}
          </h3>
          <span className="rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-medium text-sky-300">
            {destination.duration}
          </span>
        </div>
        <p className="text-xs font-medium text-sky-300/90">
          {destination.tagline}
        </p>
        <p className="mt-1 line-clamp-3 text-xs text-slate-300">
          {destination.shortDescription}
        </p>
        <span className="mt-3 inline-flex items-center text-xs font-semibold text-sky-300 group-hover:text-sky-100">
          View itinerary
          <span className="ml-1 transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}


