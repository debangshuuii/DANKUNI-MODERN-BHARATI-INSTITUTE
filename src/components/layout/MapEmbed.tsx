import { MapPin } from "lucide-react";
import { school } from "@/config/school";
import { T } from "@/components/ui/Text";

export function MapEmbed({ className = "", address }: { className?: string; address: string }) {
  const url = school.contact.mapEmbedUrl;
  if (url) {
    return (
      <div className={`relative overflow-hidden bg-brand-deep ${className}`}>
        <iframe
          src={url}
          title={`Map showing the location of ${school.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-brand-soft/30 ${className}`}>
      <svg className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
        <defs>
          <pattern id="mapgrid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="rgb(var(--accent) / 0.35)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#mapgrid)" />
      </svg>
      <div className="relative max-w-xs px-6 text-center">
        <MapPin className="mx-auto h-8 w-8 text-accent" aria-hidden="true" />
        <p className="mt-3 text-sm"><T>{address}</T></p>
        <p className="mt-2 text-xs opacity-70">Interactive map appears once a Google Maps embed URL is added in the school configuration.</p>
      </div>
    </div>
  );
}
