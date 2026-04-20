import aboutusimg from "../../assets/aboutusimg.svg";
import homebg2 from "../../assets/homebg2.svg";
import AboutUs from "../../components/AboutUs/AboutUs";
import ExperinceUser from "../../components/HomeComponents/ExperinceUser/ExperinceUser";
import StaticHero from "../../components/StaticHero/StaticHero";

const About = () => {
  return (
    <div className="pt-32 p-8">
      <StaticHero
        title1="LET’S TALK"
        title2="ABOUT US!"
        // imageStatic={aboutusimg}
      />
     <div className="pb-10">
     <img src={aboutusimg} />
     </div>
      <div className="p-2">
      <AboutUs />
      </div>
      <div
        className={`w-full  bg-no-repeat ${homebg2} bg-diagonal bg-cover bg-left-top `}
      >
        <ExperinceUser />
      </div>
    </div>
  );
};

export default About;
