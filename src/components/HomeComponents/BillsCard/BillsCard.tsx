import type React from "react";
import onetapaway from "../../../assets/onetapaway.svg";
import ImageCompo from "../../TagComponents/ImageCompo";
import { useTranslation } from "react-i18next";

interface BillsCardProps {
  title?: string;
  subTitle?: string;
  image?: string;
  percentage?: string;
  text?: string;
}
const BillsCard: React.FC<BillsCardProps> = ({
  title,
  subTitle,
  image = onetapaway,
  percentage = "98",

}) => {
  const { t } = useTranslation();
  return (
    <div className=" p-8 flex flex-col w-full ">
      {/* <TitleHeading headTag="dfghjkl" /> */}
      <div className="flex flex-col w-full p-8">
        <p className="font-semibold text-[64px]">{title ?? t("bills.title")}</p>
        <p className="font-normal text-[64px]">
          {subTitle ?? t("bills.subTitle")}
        </p>
      </div>

      <div className="flex gap-6 p-8 w-full">
        <div className="">
          <ImageCompo imgSrc={image} />
        </div>
        <div className=" pb-4 flex items-center ">
          <div className="w-[500px] h-[446px] bg-white rounded-[32px] shadow-md relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(186,255,175,1)_0%,rgba(255,255,255,1)_80%)] z-0"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center">
              <p className="text-[80px] font-extrabold leading-none">
                {percentage}%
              </p>
              <p className="mt-3 text-xs tracking-wider text-center">
                {t("bills.textLine1")}
              </p>
              <p className="text-xs tracking-wider text-center">
                {" "}
                {t("bills.textLine2")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillsCard;
