import { useTranslation } from "react-i18next";

import featuresimg1 from "../../assets/featuresimg1.svg";
import featuresimg2 from "../../assets/featuresimg2.svg";
import TitleHeading from "../TitleHeading/TitleHeading";
import CustomFeaturesCard from "../CustomFeaturesCard/CustomFeaturesCard";

const FeaturesSection = () => {
  const { t } = useTranslation();

  return (
    <div className=" flex flex-col">
      <TitleHeading
        headTag={t("features.headTag")}
        subHeadTag={t("features.subHeadTag")}
      />

      <div className="flex gap-4 p-8">
        <CustomFeaturesCard
          subheading={t("features.cards.multipleOptions.subheading")}
          subPara={t("features.cards.multipleOptions.subPara")}
          image2={featuresimg2}
          ShowFeatureImages
        />
        <CustomFeaturesCard
          subheading={t("features.cards.onlinePayment.subheading")}
          subPara={t("features.cards.onlinePayment.subPara")}
          image2={featuresimg1}
          imgReverse={true}
        />
      </div>
    </div>
  );
};

export default FeaturesSection;
