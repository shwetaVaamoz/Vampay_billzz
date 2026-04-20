import FeatureImages from "../FeatureImages/FeatureImages";
import OnlinePaymentImage from "../HomeComponents/OnlinePaymentImage/OnlinePaymentImage";
import ImageCompo from "../TagComponents/ImageCompo";

interface CustomFeaturesCardProps {
  subheading?: string;
  subPara?: string;
  image1?: string;
  image2?: string;
  imagePar?: string;
  imgReverse?: boolean;
  ShowFeatureImages?: boolean;
}
const CustomFeaturesCard: React.FC<CustomFeaturesCardProps> = ({
  subheading,
  subPara,
  // image1,
  image2,
  imgReverse = false,
  ShowFeatureImages = false,
}) => {
  return (
    <div
      className={`w-full flex flex-col gap-4 p-8  ${
        imgReverse ? "flex-col-reverse" : ""
      }`}
    >
      <div className="flex flex-col gap-8 w-full items-center justify-between p-2">
        <div className="flex  flex-col gap-4 rounded-[60px] bg-[#F6F6F6] items-center text-start justify-between p-6  ">
          {ShowFeatureImages ? <FeatureImages /> : <OnlinePaymentImage />}
          <div className="flex w-full flex-col  text-start gap-4 p-6 ">
            <p className="font-semibold text-[24px]">{subheading}</p>
            <p className="font-normal text-[18px]">{subPara}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 w-full p-6">
        <ImageCompo imgSrc={image2} />
      </div>
    </div>
  );
};

export default CustomFeaturesCard;
