import type { GalleryAlbum } from "@/lib/types";
import { Photo } from "@/components/ui/Photo";
import { SectionHeading } from "@/components/ui/SectionHeading";

const fallbackItems = Array.from({ length: 15 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `gallery-${num}`,
    title: `Campus moment ${num}`,
    photo: `Campus moment ${num}`,
    src: `/images/gallery/${num}.jpg` as string | null,
  };
});

export function BeyondClassroom({ albums = [] }: { albums?: GalleryAlbum[] }) {
  const adminPhotos = albums
    .flatMap((a) =>
      a.images.map((img) => ({
        id: img.id,
        title: img.caption || a.title,
        photo: img.caption || a.title,
        src: img.src,
      })),
    )
    .slice(0, 20);

  const items = adminPhotos.length > 0 ? adminPhotos : fallbackItems;
  const track = [...items, ...items];

  return (
    <section className="overflow-hidden py-24 md:py-32" aria-labelledby="beyond-heading">
      <div className="container">
        <SectionHeading eyebrow="Beyond the classroom" title="On the field, on the stage, in the community." lede="Every student has a place to discover a talent, take a risk and learn to lead." />
      </div>
      <div className="group relative w-full overflow-hidden">
        <div className="animate-marquee flex w-max gap-4 px-2">
          {track.map((item, i) => (
            <div key={`${item.id}-${i}`} className="relative h-[240px] w-[300px] shrink-0 overflow-hidden sm:h-[270px] sm:w-[340px]">
              <Photo
                label={item.photo}
                src={item.src}
                className="h-full w-full"
                caption={false}
                sizes="340px"
                imgClassName="transition-transform duration-700 ease-out hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
