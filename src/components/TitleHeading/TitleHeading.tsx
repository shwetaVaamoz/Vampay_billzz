import CustomButton from "../CustomButton/CustomButton";
import arrow from "../../assets/arrow.svg";

interface TitleHeadingProps {
  headTag?: string;
  subHeadTag?: string;
  isButton?: boolean;
  headTagClassName?: string;
  subHeadTagClassName?: string;
  buttonLable?: string;
  buttonIcon?: string;
  buttonClassName?: string;
  containerClassName?: string;
}

const TitleHeading: React.FC<TitleHeadingProps> = ({
  headTag,
  subHeadTag,
  isButton = false,
  headTagClassName = "font-semibold text-[64px]",
  subHeadTagClassName = "font-normal text-[64px]",
  buttonLable = "Discover More",
  buttonIcon = arrow,
  buttonClassName,
  containerClassName = "p-8 flex items-center justify-between",
}) => {
  return (
    <div className="p-8">
      <div className={containerClassName}>
        <div className="flex  flex-col">
          {headTag && <p className={headTagClassName}>{headTag}</p>}
          {subHeadTag && <p className={subHeadTagClassName}>{subHeadTag}</p>}
        </div>
        <div className="">
          {isButton && (
            <CustomButton
              label={buttonLable}
              endIcon={buttonIcon}
              className={buttonClassName}
              withBorder
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default TitleHeading;
