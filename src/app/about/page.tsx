import Image from "next/image";

export const dynamic = "force-static";

const team = [
  {
    name: "Aarav Mehta",
    role: "Founder & Lead Curator",
    bio: "Designs slow itineraries that balance storytelling, landscapes, and local culture.",
    keyword: "travel,guide,portrait",
  },
  {
    name: "Sara Thomas",
    role: "Experience Designer",
    bio: "Crafts immersive on-ground experiences with local partners and hosts.",
    keyword: "woman,traveler,outdoor",
  },
  {
    name: "Kabir Rao",
    role: "Community & Operations",
    bio: "Keeps every journey seamless—logistics, safety, and small thoughtful details.",
    keyword: "person,smiling,portrait",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">
            About Sponnect Exploration
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
            Travel that connects you to places, people, and yourself.
          </h1>
          <p className="mt-4 text-sm text-slate-300 sm:text-base">
            Sponnect Exploration was born out of a simple thought: most trips
            rush you through checklists; we wanted journeys that let you pause,
            listen, and belong. We design handcrafted itineraries that prioritise
            depth over distance, and stories over selfies.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-xs text-slate-200 shadow-lg shadow-black/60">
              <p className="font-semibold text-slate-100">Mission</p>
              <p className="mt-2">
                To create slow, immersive journeys that foster genuine
                connections—with locals, landscapes, and fellow travellers.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-xs text-slate-200 shadow-lg shadow-black/60">
              <p className="font-semibold text-slate-100">Vision</p>
              <p className="mt-2">
                A travel culture where itineraries are mindful, communities
                benefit, and every trip leaves you a little more grounded.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-xs text-slate-200 shadow-lg shadow-black/60">
              <p className="font-semibold text-slate-100">Values</p>
              <ul className="mt-2 space-y-1">
                <li>Slow & thoughtful</li>
                <li>Locally rooted</li>
                <li>Community-first</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="relative h-72 overflow-hidden rounded-3xl border border-white/10 bg-[#2a2c31] shadow-lg shadow-black/60 sm:h-80">
          <Image
            // Fixed Unsplash shot: group of travellers at a viewpoint
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
            alt="Travellers exploring a mountain viewpoint"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-[#1f2126]/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-200">
            <p className="font-semibold text-slate-50">
              Small groups. Big stories.
            </p>
            <p className="mt-1 text-[11px] text-slate-200/90">
              Every Sponnect group is intentionally small, so you always have
              space to discover, ask, and simply be.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">
          The team
        </h2>
        <p className="mt-1 text-lg font-semibold text-slate-50">
          Humans behind the journeys
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-center shadow-lg shadow-black/60"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full border border-sky-400/70 bg-[#1f2126]">
                <Image
                  src={`https://source.unsplash.com/featured/?${encodeURIComponent(
                    member.keyword
                  )}`}
                  alt={member.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-sm font-semibold text-slate-100">
                {member.name}
              </p>
              <p className="text-xs text-sky-300">{member.role}</p>
              <p className="mt-2 text-xs text-slate-300">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


