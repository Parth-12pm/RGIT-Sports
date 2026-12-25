import Image from "next/image";

/** Fits a photo of any size or shape into the arch: the whole picture is shown (never cropped), sitting a little below the arch top, and a blurred copy of it fills any spare space. */
export function Portrait({ src, alt }: { src: string; alt: string }) {
  return (
    <span className="absolute inset-0 block overflow-hidden">
      <Image src={src} alt="" fill sizes="64px" aria-hidden className="scale-125 object-cover opacity-80 blur-xl" />
      <span className="absolute inset-x-0 bottom-0 top-[9%] block">
        <Image src={src} alt={alt} fill sizes="(max-width: 640px) 50vw, 224px" className="object-contain object-bottom" />
      </span>
    </span>
  );
}
