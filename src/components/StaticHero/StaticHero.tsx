import type React from "react";

interface StaticHeroProps {
  title1?: string;
  title2?: string;
  imageStatic?: string;
  imageHeight?: string | number;
  imageWidth?: string | number;
  imageAlt?: string;
  className?: string;
}

const StaticHero: React.FC<StaticHeroProps> = ({
  title1,
  title2,
  imageStatic,
  imageHeight,
  imageWidth,
  imageAlt,
  className,
}) => {
  return (
    <div className={`p-8 ${className}`}>
      <p className="text-98-semibold ">{title1}</p>
      <p className="text-98-normal">{title2}</p>
      {imageStatic && (
        <img
          src={imageStatic}
          height={imageHeight}
          width={imageWidth}
          alt={`${imageAlt}`}
          className="object-contain"
        />
      )}
    </div>
  );
};

export default StaticHero;
