import type React from "react";

interface ImageCompoProps {
  imgSrc?: string;
  imgHeight?: string | number;
  imgWidth?: string | number;
  imgAlt?: string;
  className?: string;
}

const ImageCompo: React.FC<ImageCompoProps> = ({
  imgSrc,
  imgHeight,
  imgWidth,
  imgAlt,
  className,
}) => {
  return (
    <div>
      <img
        src={imgSrc}
        height={imgHeight}
        width={imgWidth}
        alt={imgAlt}
        className={className}
      />
    </div>
  );
};

export default ImageCompo;
