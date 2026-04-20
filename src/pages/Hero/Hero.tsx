import React from "react";
import "../../index.css";
import HappyUsers from "../../components/HappyUsers/HappyUsers";
import { useTranslation } from "react-i18next";

const Hero: React.FC = () => {
  const { t } = useTranslation();
  return (
    <section className="relative z-10 top-44 p-4 flex flex-col items-center justify-start h-screen w-full gap-4 overflow-hidden">
      <div className="p-2 rounded-full flex items-center border-2 border-[#f6f6f6] bg-white/30 backdrop-blur-md transition-transform duration-300 shadow-lg">
        <HappyUsers ptag={t("hero.happyUsers")} />
      </div>
      <div className="p-6 absolute w-full top-20 left-1/2 -translate-x-1/2 text-center">
        <h1 className="text-textPrimary leading-none font-semibold text-[60px] sm:text-8xl md:text-[120px]">
          {t("hero.line1")}
        </h1>

        <p className="text-[60px] sm:text-8xl md:text-[120px] leading-none font-medium border-black mt-4  text-textPrimary ">
          {t("hero.line2")}
        </p>
        <h1 className="text-textPrimary leading-none font-semibold text-[60px] sm:text-8xl md:text-[120px]">
          {t("hero.line3")}
        </h1>
      </div>
    </section>
  );
};

export default Hero;
