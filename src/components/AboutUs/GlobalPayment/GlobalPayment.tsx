import type React from "react";
import star from "../../../assets/star.svg";

interface GlobalPaymentProps {
  ptag1?: string;
  ptag2?: string;
  paraTag?: string;
  listItems?: string[];
  isLast?: boolean;
}
const GlobalPayment: React.FC<GlobalPaymentProps> = ({
  ptag1,
  ptag2,
  paraTag,
  listItems = [],
  isLast = false,
}) => {
  return (
    <div className={`flex ${!isLast ? "border-b-2" : ""}  p-8 gap-4`}>
      <div className="flex w-full flex-col">
        {ptag1 && <p className="text-40-semibold">{ptag1}</p>}
        {ptag2 && <p className="text-40-semibold">{ptag2}</p>}
      </div>
      <div className="flex w-full gap-4 flex-col">
        <div className="text-18-normal">{paraTag && <p>{paraTag}</p>}</div>
        {listItems?.length > 0 && (
          <ul className=" space-y-2">
            {listItems.map((item, index) => (
              <li key={index} className="text-[16px] text-gray-800">
                <div className="flex gap-2">
                  <img src={star} />
                  <p>{item}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default GlobalPayment;
