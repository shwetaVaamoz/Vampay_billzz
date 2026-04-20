import HappyUsers from "../HappyUsers/HappyUsers";
import GlobalPayment from "./GlobalPayment/GlobalPayment";
import TitleHeading from "../TitleHeading/TitleHeading";

const AboutUs = () => {
   
  const paymentSections = [
    {
      ptag1: "Global",
      ptag2: "Payment",
      paraTag:
        "Make payments across regions with ease and reliability. Access multiple currencies, convert instantly, and handle international transactions without delays, ensuring a seamless global payment experience every time.",
      listItems: [
        "Multi-currency Support",
        "Currency Conversion",
        "International Transfers",
      ],
    },
    {
      ptag1: "Online",
      ptag2: "Payment",
      paraTag:
        "Complete your payments online in just a few simple steps. Experience fast processing, secure transactions, and a smooth interface designed to make everyday bill payments quick and hassle free.",
      listItems: [
        "Fast Processing",
        "Secure Transactions",
        "Easy Payments",
      ],
    },
    {
      ptag1: "24/7 Support",
      ptag2: "Team",
      paraTag:
        "Get assistance whenever you need it with our dedicated support team. We ensure quick responses, reliable help, and continuous support so your payment experience remains smooth and worry free at all times.",
      listItems: [
        "Dedicated Support",
        "Quick Resolution",
        "Always Available",
      ],
    },
  ];

  return (
    <div className="">
      <div className="p-8 w-full border-t-2 border-b-2  flex items-center justify-between gap-4">
        <div className="w-full ">
          <p className="text-24-semibold">Our Mission</p>
          {/* <p className="text-18-normal ">
            Would you like to explore any of these features in more detail, or
            do you have other ideas in mind? I can help you brainstor
          </p> */}
          <p className="text-18-normal ">
            Simplifying everyday payments for everyone, everywhere making bill payments faster, smarter, and stress free.
          </p>
        </div>
        <div className="w-full border-r-2 border-l-2 flex flex-col  items-center">
          <HappyUsers />
          <p className="font-semibold text-[32px]">80,000</p>
          <p className="text-18-normal">Our Happy Customers</p>
        </div>
        <div className="w-full ">
          <p className="font-semibold text-[24px]">Our Vision</p>
          <p className="font-normal text-[18px]">
          To build a future where payments are simple and seamless, accessible to everyone everywhere making everyday transactions effortless.
          </p>
        </div>
      </div>
      <TitleHeading
        headTag="OUR AWESOME"
        subHeadTag="FEATURES"
        isButton={true}
      />

      <div className="flex flex-col">
        {paymentSections.map((section, index) => (
          <GlobalPayment
            key={index}
            {...section}
            isLast={index === paymentSections.length - 1}
          />
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
