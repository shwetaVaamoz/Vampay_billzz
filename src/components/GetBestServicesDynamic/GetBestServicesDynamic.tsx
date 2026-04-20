import type React from "react";
import MobileRecharge from "../../assets/MobileRecharge.svg";
import ElectricityBill from "../../assets/ElectricityBill.svg";
import CreditCardBill from "../../assets/CreditCardBill.svg";
import FASTagRecharge from "../../assets/FASTagRecharge.svg";
import star from "../../assets/star.svg";
import ImageCompo from "../TagComponents/ImageCompo";

const GetBestServicesDynamic: React.FC = ({}) => {
  // const GetBestServicesData = [
  //   {
  //     headingTag: "MOBILE RECHARGE",
  //     headingPara:
  //       "Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the a type specimen book It has survived. Simply dummy text of the printing and typesetting industry.",
  //     images: MobileRecharge,
  //     lists: [
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //     ],
  //   },
  //   {
  //     headingTag: "ELECTRICITY BILL",
  //     headingPara:
  //       "Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the a type specimen book It has survived. Simply dummy text of the printing and typesetting industry.",
  //     images: ElectricityBill,
  //     lists: [
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //     ],
  //   },
  //   {
  //     headingTag: "CREDIT CARD BILL",
  //     headingPara:
  //       "Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the a type specimen book It has survived. Simply dummy text of the printing and typesetting industry.",
  //     images: CreditCardBill,
  //     lists: [
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //     ],
  //   },
  //   {
  //     headingTag: "FASTag RECHARGE",
  //     headingPara:
  //       "Simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the a type specimen book It has survived. Simply dummy text of the printing and typesetting industry.",
  //     images: FASTagRecharge,
  //     lists: [
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //       { custoservices1: "Customer Satisfaction", iconImg: star },
  //     ],
  //   },
  // ];
 
  const GetBestServicesData = [
    {
      headingTag: "MOBILE RECHARGE",
      headingPara:
        "Recharge your mobile instantly with a fast and seamless experience. Browse plans, select the best option, and complete your recharge in just a few simple steps without any delays or confusion.",
      images: MobileRecharge,
      lists: [
        { custoservices1: "Instant Recharge", iconImg: star },
        { custoservices1: "Best Plan Options", iconImg: star },
        { custoservices1: "Secure Payments", iconImg: star },
        { custoservices1: "Quick Processing", iconImg: star },
        { custoservices1: "Easy Experience", iconImg: star },
        { custoservices1: "Reliable Service", iconImg: star },
      ],
    },
    {
      headingTag: "ELECTRICITY BILL",
      headingPara:
        "Pay your electricity bills quickly with a smooth and reliable process. View bill details, confirm amounts, and complete payments without hassle, ensuring your utilities are always managed on time.",
      images: ElectricityBill,
      lists: [
        { custoservices1: "Quick Bill Payments", iconImg: star },
        { custoservices1: "Accurate Details", iconImg: star },
        { custoservices1: "Secure Transactions", iconImg: star },
        { custoservices1: "Fast Confirmation", iconImg: star },
        { custoservices1: "Easy Tracking", iconImg: star },
        { custoservices1: "Reliable Service", iconImg: star },
      ],
    },
    {
      headingTag: "CREDIT CARD BILL",
      headingPara:
        "Manage your credit card payments with ease and convenience. Check outstanding amounts, select your bank, and complete payments securely without delays, keeping your finances organized and stress free.",
      images: CreditCardBill,
      lists: [
        { custoservices1: "Easy Bill Payment", iconImg: star },
        { custoservices1: "Bank Integration", iconImg: star },
        { custoservices1: "Secure Processing", iconImg: star },
        { custoservices1: "Fast Transactions", iconImg: star },
        { custoservices1: "Simple Interface", iconImg: star },
        { custoservices1: "Reliable Service", iconImg: star },
      ],
    },
    {
      headingTag: "FASTag RECHARGE",
      headingPara:
        "Recharge your FASTag instantly and avoid interruptions during travel. Find your provider, enter details, and complete the process smoothly, ensuring your journeys remain seamless and stress free.",
      images: FASTagRecharge,
      lists: [
        { custoservices1: "Instant Recharge", iconImg: star },
        { custoservices1: "Easy Provider Selection", iconImg: star },
        { custoservices1: "Secure Payments", iconImg: star },
        { custoservices1: "Fast Processing", iconImg: star },
        { custoservices1: "Smooth Experience", iconImg: star },
        { custoservices1: "Reliable Service", iconImg: star },
      ],
    },
  ];
 
  return (
    <div className="p-8 ">
      <div className="flex flex-col items-center gap-8 p-2 ">
        {GetBestServicesData.map((item, index) => (
          <div key={index} className="border-b-2 pb-8">
            <p className="text-40-semibold">{item.headingTag}</p>
            <p className="text-18-normal ">{item.headingPara}</p>
            <ImageCompo imgSrc={item.images} />

            <ul className="w-full gap-2 flex flex-wrap mt-4  ">
              {item.lists.map((listItem, idx) => (
                <li
                  key={idx}
                  className="flex items-center p-2 gap-2 text-16-normal"
                >
                  <ImageCompo imgSrc={listItem.iconImg} className="" />
                  {listItem.custoservices1}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetBestServicesDynamic;
