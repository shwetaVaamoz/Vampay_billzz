import type React from "react";
import "../../featureImages.css";
import gridbg from ".././../assets/gridbg.svg";
import FASTag from ".././../assets/fastag.svg";
import Rent from ".././../assets/rent.svg";
import Mobile from ".././../assets/Mobile.svg";
import DTH from ".././../assets/DTH.svg";
import Gas from ".././../assets/Gas.svg";
import Card from ".././../assets/Card.svg";
import Water from ".././../assets/Water.svg";
import Electric from ".././../assets/Electric.svg";
import ImageCompo from "../TagComponents/ImageCompo";
import { useState } from "react";


interface imagesInfo {}
const FeatureImages: React.FC<imagesInfo> = () => {
  const [hovered, setHovered] = useState(true);
  const ImagesInfo = [
    {
      label: "FASTag",
      imgLink: FASTag,
      position: "top-10 left-10",
      hoverPosition: "top-5 left-5",
    },
    {
      label: "Rent",
      imgLink: Rent,
      position: "bottom-10 left-10",
      hoverPosition: "bottom-5 left-5",
    },
    {
      label: "Mobile",
      imgLink: Mobile,
      position: "top-1/2 left-1/4 -translate-y-1/2",
      hoverPosition: "top-1/2 left-14 -translate-y-1/2",
    },
    {
      label: "DTH",
      imgLink: DTH,
      position: "inset-x-0 top-12",
      hoverPosition: "inset-x-0 top-6",
    },
    {
      label: "Gas",
      imgLink: Gas,
      position: "inset-x-0 bottom-10",
      hoverPosition: "inset-x-0 bottom-5",
    },
    {
      label: "Card",
      imgLink: Card,
      position: "top-1/2 right-1/4 -translate-y-1/2",
      hoverPosition: "top-1/2 right-14 -translate-y-1/2",
    },
    {
      label: "Water",
      imgLink: Water,
      position: "right-10 top-10",
      hoverPosition: "right-5 top-5",
    },
    {
      label: "Electric",
      imgLink: Electric,
      position: "right-10 bottom-10",
      hoverPosition: "right-5 bottom-5",
    },
  ];
  return (
    <div
      className="relative flex gap-4 justify-center bg-white rounded-[60px] items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ImageCompo imgSrc={gridbg} imgAlt="gridbg" />

      <p
        className={`
    absolute text-24-normal z-50
    top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
    transition-all duration-500 
    ${hovered ? "opacity-100 scale-100" : "opacity-0 scale-95"}
  `}
      >
        One Stop Solutions
      </p>

      <div className="flex flex-col gap-0">
        {ImagesInfo.map((item, index) => (
          <div
            key={index}
            className={`absolute flex flex-col items-center transition-all duration-500 ease-in-out ${
              hovered && item.position ? item.hoverPosition : item.position
            }`}
          >
            <ImageCompo
              imgSrc={item.imgLink}
              imgAlt={`${item.label}`}
              className="h-16 w-16"
            />

            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureImages;
