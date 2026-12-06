import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface ZoomableImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  imgClassName?: string;
  "data-testid"?: string;
}

const ZoomableImage = ({ src, alt, caption, className, imgClassName, "data-testid": testId }: ZoomableImageProps) => (
  <figure className={cn("space-y-2", className)} data-testid={testId}>
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="block w-full cursor-zoom-in rounded-md border bg-background p-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Enlarge figure: ${alt}`}
        >
          <img src={src} alt={alt} className={cn("h-auto w-full rounded-sm", imgClassName)} />
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[95vh] max-w-[min(95vw,80rem)] overflow-auto p-2 sm:p-4">
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img src={src} alt={alt} className="h-auto w-full" />
      </DialogContent>
    </Dialog>
    {caption ? <figcaption className="text-xs text-muted-foreground">{caption}</figcaption> : null}
  </figure>
);

export default ZoomableImage;
