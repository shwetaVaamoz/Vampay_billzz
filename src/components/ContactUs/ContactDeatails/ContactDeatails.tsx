 import call from "../../../assets/call.svg";
import email from "../../../assets/email.svg";
import location from "../../../assets/location.svg";
import HappyUsers from "../../HappyUsers/HappyUsers";
import ContactForm from "../ContactForm/ContactForm";

const ContactDeatails = () => {
  const ContactDeatail = [
    {
      img: call,
      label: "Phone Number",
      details1: "+91  70450 46191 ",
      // details2: "000-6666-2222 ",
    },
    {
      img: email,
      label: "Email Address",
      details1: "supports@vampay.in  ",
      // details2: "testpro@gmail.com / free123@gmail.com",
    },
    {
      img: location,
      label: "Our Location",
      details1: "Unit No. 213, Kamla spaces, Santacruz West Mumbai",
      details2: " Maharashtra 400054, IN",
    },
  ];
  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="w-full flex  items-center justify-between gap-4 ">
        {ContactDeatail.map((item, index) => (
          <div
            key={index}
            className=" flex justify-between items-center flex-col gap-2"
          >
            <img src={item.img} height={50} width={50} alt={`${item.label}`} />
            <label className="text-24-semibold">{item.label}</label>
            <span className="flex flex-col items-center">
              <p className=" ">{item.details1}</p>
              <p className="">{item.details2}</p>
            </span>
          </div>
        ))}
      </div>
      <div className="p-8 flex flex-col items-center gap-4">
        <div className="flex pt-8 items-center">
          <HappyUsers />
          <p className="text-16-semibold">Support Team</p>
        </div>
        <div className="flex flex-col items-center ">
          <p className="text-64-semibold">IT IS TIME TO ESCAPE </p>
          <p className="text-64-semibold">THE ORDINARY LET’S </p>
          <p className="text-64-normal">WORK</p>
        </div>
      </div>
      <div className="w-full">
        <ContactForm />
      </div>
    </div>
  );
};

export default ContactDeatails;
