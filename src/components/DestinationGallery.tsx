import Image from "next/image";

type Props = {
  theme: string;
};

export function DestinationGallery({ theme }: Props) {
  const images = [
    "beach.jpg",
    "mountains.jpg",
    "desert.jpg",
    "waterfall.jpg",
  ].map((src, i) => ({
    id: i + 1,
    src: `/destinations/${src}`, // Use photos from the public/destinations folder
  }));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((img, index) => (
        <div
          key={img.id}
          className={`group relative overflow-hidden rounded-2xl border border-white/5 bg-[#2a2c31] shadow-[0_18px_45px_rgba(0,0,0,0.7)] ${index === 0 ? "sm:col-span-2 sm:h-64" : "h-40"}`}
        >
          <Image
            src={img.src}
            alt="Destination view"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
        </div>
      ))}
    </div>
  );
}


