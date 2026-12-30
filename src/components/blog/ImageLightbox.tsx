import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@/components/ui/dialog";

interface ImageLightboxProps {
  src: string;
  alt: string;
}

export function ImageLightbox({ src, alt }: ImageLightboxProps) {
  return (
    <Dialog>
      <DialogTrigger className="w-full my-6 cursor-zoom-in" aria-label={`Enlarge ${alt || "image"}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" className="rounded-lg w-full" />
      </DialogTrigger>
      <DialogContent
        className="max-w-[96vw] w-fit border-none bg-transparent shadow-none text-white p-10"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{alt || "Article image"}</DialogTitle>
        <img src={src} alt={alt} className="max-h-[80svh] max-w-[85vw] object-contain rounded-lg" />
      </DialogContent>
    </Dialog>
  );
}
