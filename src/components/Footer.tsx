export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#181a20]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-slate-100">
            Sponnect Exploration
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Handcrafted journeys across mountains, coasts, deserts, and cities.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sponnect Exploration. All rights reserved.</p>
          <span className="hidden h-3 w-px bg-slate-700 sm:inline-block" />
          <div className="flex gap-3">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              Facebook
            </a>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-400"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}


