import Image from "next/image";

export function PlaceholderImage({
  src,
  alt,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`media-placeholder ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 900px) 100vw, 50vw" />
    </div>
  );
}
