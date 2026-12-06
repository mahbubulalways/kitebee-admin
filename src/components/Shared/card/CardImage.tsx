import type { ImgHTMLAttributes } from "react";

interface CardImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  aspectRatio?: "square" | "video" | "wide";
}

const ratios = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9]",
};

const CardImage = ({
  aspectRatio = "video",
  className = "",
  ...props
}: CardImageProps) => {
  return (
    <div className={`w-full overflow-hidden ${ratios[aspectRatio]}`}>
      <img className={`h-full w-full object-cover ${className}`} {...props} />
    </div>
  );
};

export default CardImage;
