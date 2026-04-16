import { notFound } from "next/navigation";
import Image from "next/image";
import destinations from "@/data/destinationsData.json";
import type { Destination } from "@/components/DestinationCard";
import { DestinationGallery } from "@/components/DestinationGallery";

const allDestinations = destinations as Destination[];

type Params = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return allDestinations.map((d) => ({ slug: d.slug }));
}

// Map destinations to specific high-quality Unsplash photos
const getHeroImage = (slug: string, theme: string) => {
  const imageMap: Record<string, string> = {
    "majestic-himalayas": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop&q=80",
  // Prefer a local image so the featured card matches the supplied photo exactly
  "desert-dunes-rajasthan": "/desert-dunes-rajasthan.jpg",
    "backwaters-kerala-retreat": "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1600&h=900&fit=crop&q=80",
    "goa-coastal-vibes": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&h=900&fit=crop&q=80",
    "northeast-mist-trails": "https://images.unsplash.com/photo-1511497584788-876760111969?w=1600&h=900&fit=crop&q=80",
    "international-alps-adventure": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&h=900&fit=crop&q=80",
  };
  
  return imageMap[slug] || `https://source.unsplash.com/1600x900/?${encodeURIComponent(theme || "travel")}`;
};

export default function DestinationDetailPage({ params }: Params) {
  const destination = allDestinations.find((d) => d.slug === params.slug);

  if (!destination) {
    return notFound();
  }

  const heroImage = (destination as any).image || getHeroImage(destination.slug, destination.theme || destination.name);

  return (
    <div className="pb-16">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt={destination.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#111827]/80 to-[#020617]/95" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-20 sm:px-6 lg:px-8 lg:pb-20 lg:pt-24">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">
            Sponnect Exploration itinerary
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-50 sm:text-4xl">
            {destination.name}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-200">
            <span className="inline-flex items-center rounded-full bg-black/40 px-3 py-1 ring-1 ring-white/20">
              {destination.location}
            </span>
            <span className="inline-flex items-center rounded-full bg-sky-500/20 px-3 py-1 text-sky-200 ring-1 ring-sky-400/50">
              {destination.duration}
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-slate-200 sm:text-base">
            {destination.description}
          </p>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
                Highlights
              </h2>
              <p className="mt-1 text-base font-semibold text-slate-100">
                What you&apos;ll experience
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {"highlights" in destination &&
                  (destination as any).highlights?.map(
                    (item: string, index: number) => (
                      <li key={index} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-sm text-slate-200 shadow-lg shadow-black/60">
              <p className="font-semibold text-slate-100">Best time to travel</p>
              <p className="mt-1 text-slate-200">
                {"bestTime" in destination
                  ? (destination as any).bestTime
                  : "Seasonal recommendations available on request."}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Every Sponnect Exploration itinerary can be customised for
                private departures, small groups, or special occasions like
                honeymoons and anniversaries.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
              Visual journey
            </h2>
            <DestinationGallery theme={destination.theme || destination.name} />
          </div>
        </div>
      </section>
    </div>
  );
}


