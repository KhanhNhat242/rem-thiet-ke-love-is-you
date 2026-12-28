import { site } from "@/data/site";

export function StoreMap({ className = "" }: { className?: string }) {
  return (
    <div className={`card relative ${className}`}>
      <iframe
        src={site.links.mapsEmbed}
        title={`Bản đồ đến ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
      />
    </div>
  );
}
