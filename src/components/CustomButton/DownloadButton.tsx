import type React from "react";
import ImageCompo from "../TagComponents/ImageCompo";
interface DownloadButtonProps {
  paraTag1?: string;
  paraTag2?: string;
  img?: string;
}

const DownloadButton: React.FC<DownloadButtonProps> = ({
  paraTag1,
  paraTag2,
  img,
}) => {
  return (
    <div>
      <button>
        <div className="flex flex-col  ">
          {paraTag1 && <p>{paraTag1}</p>}
          {paraTag2 && <p>{paraTag2}</p>}
          {img && <ImageCompo imgSrc={img} />}
        </div>
      </button>
    </div>
  );
};

export default DownloadButton;
