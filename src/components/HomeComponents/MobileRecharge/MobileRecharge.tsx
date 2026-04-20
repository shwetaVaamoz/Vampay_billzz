import { useEffect, useState } from "react";

import MobileRechargeImg from "../../../assets/MobileRecharge.svg";
import ElectricityBill from "../../../assets/ElectricityBill.svg";
import CreditCardBill from "../../../assets/CreditCardBill.svg";
import FASTagRecharge from "../../../assets/FASTagRecharge.svg";
import ImageCompo from "../../TagComponents/ImageCompo";
import { useTranslation } from "react-i18next";

const MobileRecharge = () => {
  const { t } = useTranslation();

  const Ptag = [
    t("servicesList.mobile"),
    t("servicesList.electricity"),
    t("servicesList.creditcard"),
    t("servicesList.fastag"),
  ];

  const ImgLinks = [
    MobileRechargeImg,
    ElectricityBill,
    CreditCardBill,
    FASTagRecharge,
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % Ptag.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full flex justify-between items-center p-4">
      <div className="flex flex-col space-y-2 text-48-grey p-4">
        {Ptag.map((item, index) => (
          <p
            key={index}
            className={`transition-all duration-500 ${
              index === activeIndex
                ? "text-48-black animate-hoverLoop"
                : "text-48-grey"
            }`}
          >
            {item}
          </p>
        ))}
      </div>

      <div>
        <ImageCompo
          imgSrc={ImgLinks[activeIndex]}
          imgAlt="service"
          className=" transition-all duration-500"
        />
      </div>
    </div>
  );
};

export default MobileRecharge;
