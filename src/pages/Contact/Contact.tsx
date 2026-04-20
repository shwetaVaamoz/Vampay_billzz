import ContactUs from "../../components/ContactUs/ContactUs";
import StaticHero from "../../components/StaticHero/StaticHero";

const Contact = () => {
  return (
    <div className="w-full p-8 pt-32 ">
      <div className="w-full  flex items-center justify-between gap-4">
        <StaticHero title1="GET IN TOUCH " title2="WITH US" />
      </div>
      <div className="">
        <ContactUs />
      </div>
    </div>
  );
};

export default Contact;
