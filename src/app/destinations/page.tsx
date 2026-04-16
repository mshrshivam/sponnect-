import destinations from "@/data/destinationsData.json";
import { DestinationCard, type Destination } from "@/components/DestinationCard";

export const dynamic = "force-static";

export default function DestinationsPage() {
  const all = destinations as Destination[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
            Destinations
          </h1>
          <p className="mt-1 text-2xl font-semibold text-slate-50 sm:text-3xl">
            Curated journeys with Sponnect Exploration
          </p>
          <p className="mt-3 max-w-2xl text-sm text-slate-300">
            Browse our current collection of slow-travel experiences across
            mountains, coasts, deserts, and cities. Every itinerary is designed
            with balance, local stories, and meaningful pauses.
          </p>
        </div>
        <p className="text-xs text-slate-400">
          Showing <span className="font-semibold text-sky-300">{all.length}</span>{" "}
          curated routes
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {all.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </div>
  );
}


