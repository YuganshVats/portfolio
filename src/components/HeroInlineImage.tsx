type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  rotation: number;
  radius: number;
  className: string;
  slotRef?: (element: HTMLSpanElement | null) => void;
  imgRef?: (element: HTMLImageElement | null) => void;
  traveling?: boolean;
};

export function HeroInlineImage({
  src,
  alt,
  width,
  height,
  rotation,
  radius,
  className,
  slotRef,
  imgRef,
  traveling = false,
}: Props) {
  return (
    <span
      ref={slotRef}
      className={`relative inline-block align-middle ${className}`}
      style={{ transform: traveling ? undefined : `rotate(${rotation}deg)` }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        data-rotation={traveling ? String(rotation) : undefined}
        data-radius={traveling ? String(radius) : undefined}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ borderRadius: radius, transform: traveling ? `rotate(${rotation}deg)` : undefined }}
        draggable={false}
      />
    </span>
  );
}
