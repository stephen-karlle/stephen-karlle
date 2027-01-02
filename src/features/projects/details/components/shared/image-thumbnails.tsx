import { cn } from "@/lib/utils";

type ImageThumbnailsProps = {
  images: string[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  selectedClassName: string;
  restingClassName: string;
  className?: string;
};

export function ImageThumbnails({
  images,
  selectedIndex,
  onSelect,
  selectedClassName,
  restingClassName,
  className,
}: ImageThumbnailsProps) {
  return (
    <div className={cn("flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none", className)}>
      {images.map((image, index) => (
        <button
          key={image}
          type="button"
          aria-label={`Picture ${index + 1}`}
          aria-pressed={index === selectedIndex}
          onClick={() => onSelect(index)}
          className={cn(
            "w-20 h-12 rounded-lg overflow-hidden border flex-shrink-0 transition-all",
            index === selectedIndex ? selectedClassName : restingClassName,
          )}
        >
          <img src={image} alt="" className="w-full h-full object-cover" />
        </button>
      ))}
    </div>
  );
}
