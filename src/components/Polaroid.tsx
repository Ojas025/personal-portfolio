import Image from "next/image";

export default function Polaroid({ src, alt }: { src: string; alt: string }) {
  return (
    <figure className="polaroid">
      <div className="polaroid__image">
        <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 20rem, 0px" className="object-contain object-bottom" priority />
      </div>
    </figure>
  );
}
