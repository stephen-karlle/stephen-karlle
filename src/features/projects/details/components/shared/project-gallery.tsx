import { useState } from "react";

import { ImageLightbox } from "../modals/image-lightbox";

import { ImageThumbnails } from "./image-thumbnails";

type ProjectGalleryProps = {
  name: string;
  images: string[];
};

export function ProjectGallery({ name, images }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <>
      <div className="w-full flex flex-col gap-2">
        <button
          type="button"
          aria-label={`Open ${name} picture ${selectedIndex + 1} of ${images.length}`}
          className="mb-4 aspect-video rounded-2xl bg-secondary w-full cursor-zoom-in overflow-hidden p-2"
          onClick={() => setIsLightboxOpen(true)}
        >
          <img src={images[selectedIndex]} alt="" className="h-full w-full rounded-[20px] object-cover" />
        </button>

        {images.length > 1 && (
          <ImageThumbnails
            images={images}
            selectedIndex={selectedIndex}
            onSelect={setSelectedIndex}
            selectedClassName="border-brand-400 opacity-100"
            restingClassName="border-line opacity-40 hover:opacity-60"
          />
        )}
      </div>

      {isLightboxOpen && (
        <ImageLightbox images={images} startIndex={selectedIndex} onClose={() => setIsLightboxOpen(false)} />
      )}
    </>
  );
}
