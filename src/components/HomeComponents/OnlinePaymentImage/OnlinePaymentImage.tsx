import ImageCompo from "../../TagComponents/ImageCompo";
import gridbg from "../../../assets/gridbg.svg";
import mockuupexpanded from "../../../assets/mockuupexpanded.svg";

const OnlinePaymentImage: React.FC = () => {
  return (
    <div className="relative w-full flex justify-center items-center bg-white rounded-[60px] group overflow-hidden">
      <ImageCompo
        imgSrc={gridbg}
        imgAlt="gridbg"
        className="w-full h-full object-cover rounded-3xl"
      />

      <div
        className="
        absolute w-full rtl:right-10 top-48 left-10 -translate-y-1/4
        transition-transform duration-700 ease-out
        group-hover:-translate-y-2/3    
        "
      >
        <ImageCompo
          imgSrc={mockuupexpanded}
          imgAlt="top-image"
          className="object-contain"
        />
      </div>
    </div>
  );
};

export default OnlinePaymentImage;
