import Image from "next/image";
import type { ImageAsset } from "@/types/content";
import { cn } from "@/lib/utils";

export function PhotoCredit({ photo, className }: { photo: ImageAsset; className?: string }) {
  if (!photo.credit) return null;
  return (
    <span className={className}>
      Photo: {photo.creditHref ? <a href={photo.creditHref} className="underline decoration-current/30 underline-offset-2 hover:decoration-current" rel="noopener">{photo.credit}</a> : photo.credit}
      {photo.license && `, ${photo.license}`}
    </span>
  );
}

/** Editorial figure: photograph, caption and credit. */
export function Photo({ photo, sizes, className, imageClassName, preload, showCaption = true, fill }: {
  photo: ImageAsset; sizes: string; className?: string; imageClassName?: string; preload?: boolean; showCaption?: boolean; fill?: boolean;
}) {
  return (
    <figure className={cn("group/photo", className)}>
      <div className={cn("overflow-hidden bg-stone", fill && "relative", imageClassName)}>
        <Image src={photo.src} alt={photo.alt} sizes={sizes} preload={preload} {...(fill ? { fill: true } : { width: photo.width, height: photo.height })}
          className={cn("size-full object-cover transition-transform duration-[1.2s] ease-out-soft group-hover/photo:scale-[1.025]")} />
      </div>
      {showCaption && (
        <figcaption className="mt-3 text-[0.8125rem] leading-relaxed opacity-75">
          {photo.caption} <PhotoCredit photo={photo} />
        </figcaption>
      )}
    </figure>
  );
}
