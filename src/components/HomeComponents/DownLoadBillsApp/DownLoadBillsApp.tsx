import appdownloadphone from "../../../assets/appdownloadphone.svg";
import floatingicons1 from "../../../assets/floatingicons1.svg";
import floatingicons2 from "../../../assets/floatingicons2.svg";
import floatingicons3 from "../../../assets/floatingicons3.svg";
import floatingicons4 from "../../../assets/floatingicons4.svg";
import appstore1 from "../../../assets/appstore1.svg";
import playstore1 from "../../../assets/playstore1.svg";
import ImageCompo from "../../TagComponents/ImageCompo";
import { useTranslation } from "react-i18next";

const DownLoadBillsApp = () => {
  const { t } = useTranslation();
  const leftIcons = [floatingicons1, floatingicons3];
  const rightIcons = [floatingicons2, floatingicons4];

  return (
    <div className="flex flex-col items-center  pt-32 gap-8">
      <div className="flex items-center gap-6">
        <div className="flex flex-col gap-4">
          {leftIcons.map((icon, index) => (
            <div
              key={index}
              className="transition-all duration-500 ease-linear hover:-translate-y-2 hover:scale-[1.05] hover:animate-pulse-[-180deg]"
            >
              <ImageCompo imgSrc={icon} />
            </div>
          ))}
        </div>
        <div className="flex flex-col  items-center leading-[70px]">
          <ImageCompo
            imgSrc={appdownloadphone}
            className="shadow-md bg-background"
          />
          <p className="font-semibold text-[64px]">{t("downloadApp.line1")}</p>
          <p className="font-semibold text-[64px]">{t("downloadApp.line2")}</p>
          <p className="font-normal text-[64px]">{t("downloadApp.line3")}</p>
        </div>

        <div className="flex flex-col gap-4">
          {rightIcons.map((icon, index) => (
            <div
              key={index}
              className="transition-all duration-500 ease-linear hover:-translate-y-2 hover:scale-[1.05] hover:animate-pulse-[-180deg]"
            >
              <ImageCompo imgSrc={icon} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex p-3 items-center gap-6">
        <div className=" flex gap-2 items-center shadow-md border border-[#B6B6B6] rounded-full bg-[#F4F4F4]">
          <button className="flex gap-2 items-center p-4">
            <ImageCompo imgSrc={appstore1} imgHeight={20} />
            <span className="">
              <p className="font-medium text-[12px]">
                {t("downloadApp.appStoreLine1")}
              </p>
              <p className="text-16 font-medium">
                {t("downloadApp.appStoreLine2")}
              </p>
            </span>
          </button>
        </div>
        <div className=" flex gap-2 items-center shadow-md border border-[#B6B6B6] rounded-full bg-[#F4F4F4]">
          <button className="flex gap-2 items-center p-4">
            <ImageCompo imgSrc={playstore1} imgHeight={20} />
            <span>
              <p className="font-medium text-[12px]">
                {t("downloadApp.googlePlayLine1")}
              </p>
              <p className="text-16 font-medium">
                {t("downloadApp.googlePlayLine2")}
              </p>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DownLoadBillsApp;
