import StaticHero from "../../components/StaticHero/StaticHero";
import exclusiveservicimg from "../../assets/exclusiveservicimg.svg";
import GetBestServices from "../../components/ GetBestServices/ GetBestServices";
const Services = () => {
  return (
    <div className="w-full p-8 pt-32  ">
      <div className="w-full  flex items-center justify-between gap-4">
        <StaticHero
          title1="EXCLUSIVE"
          title2="SERVICES"
          imageStatic={exclusiveservicimg}
        />
      </div>
      <div className="w-full p-8 bg-no-repeat bg-diagonal bg-cover bg-left-top ">
        <GetBestServices />
      </div>
    </div>
  );
};

export default Services;
