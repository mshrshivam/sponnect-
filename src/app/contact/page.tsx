import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-static";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">
            Contact
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-slate-50 sm:text-3xl">
            Let&apos;s co-create your next journey.
          </h1>
          <p className="mt-4 text-sm text-slate-300 sm:text-base">
            Share a rough sketch—dates, regions, or simply how you want to feel
            on this trip. Our team will respond with a tailored Sponnect
            Exploration itinerary within 24–48 hours.
          </p>

          <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#2a2c31] p-4 text-sm text-slate-200 shadow-lg shadow-black/60">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                Email
              </p>
              <p className="mt-1 text-slate-100">sponnetexplorations@gmail.com</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                Phone / WhatsApp
              </p>
              <p className="mt-1 text-slate-100">7678590604</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-300">
                Social
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Find us on Instagram, Facebook, and YouTube for stories from the
                road.
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}


