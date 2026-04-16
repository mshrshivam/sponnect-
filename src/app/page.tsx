import Link from "next/link";
import Image from "next/image";
import destinations from "@/data/destinationsData.json";
import { DestinationCard, type Destination } from "@/components/DestinationCard";

const featured = (destinations as Destination[]).slice(0, 3);

export default function Home() {
  const heroImage =
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1950&q=80";

  return (
    <div className="pb-16">
      <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.7)]">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Cinematic mountain travel scene"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-[#111827]/80 to-[#020617]/95" />
        </div>
        <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-5 px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sky-300/90">
            Sponnect Exploration
          </p>
          <h1 className="text-3xl font-semibold text-slate-50 sm:text-4xl lg:text-5xl">
            Find Your Next Journey
          </h1>
          <p className="max-w-2xl text-sm text-slate-300 sm:text-base">
            Explore breathtaking destinations around the world with cinematic vistas,
            lush valleys, and golden-hour horizons curated just for you.
          </p>
          <Link
            href="/destinations"
            className="inline-flex items-center rounded-full bg-[#3b82f6] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-sky-500/40 transition hover:-translate-y-0.5 hover:bg-[#2563eb]"
          >
            View Itinerary
          </Link>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-700">
              Featured journeys
            </h2>
            <p className="mt-1 text-lg font-semibold text-slate-900 sm:text-xl">
              Handpicked routes for your next escape
            </p>
          </div>
          <Link
            href="/destinations"
            className="text-xs font-semibold text-sky-700 hover:text-sky-900"
          >
            View all destinations →
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>
    </div>
  );
}
