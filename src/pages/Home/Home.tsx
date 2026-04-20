import Hero from "../Hero/Hero";
import BlogPost from "../../components/HomeComponents/BlogPost/BlogPost";
import DownLoadBillsApp from "../../components/HomeComponents/DownLoadBillsApp/DownLoadBillsApp";
import ExperinceUser from "../../components/HomeComponents/ExperinceUser/ExperinceUser";
import homebg2 from "../../assets/homebg2.svg";
import BillsCard from "../../components/HomeComponents/BillsCard/BillsCard";
import TitleHeading from "../../components/TitleHeading/TitleHeading";
import MobileRecharge from "../../components/HomeComponents/MobileRecharge/MobileRecharge";
import FeaturesSection from "../../components/FeaturesSection/FeaturesSection";
import { useTranslation } from "react-i18next";

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full">
      <Hero />
      <BillsCard />
      <div
        className="w-full p-8 flex h-screen bg-no-repeat bg-diagonal bg-cover bg-left-top "
        style={{ backgroundImage: `url(${homebg2})` }}
      >
        <MobileRecharge />
      </div>

      <FeaturesSection />

      <div
        className="w-full   bg-no-repeat bg-diagonal bg-cover bg-left-top "
        style={{ backgroundImage: `url(${homebg2})` }}
      >
        <ExperinceUser />
      </div>

      <DownLoadBillsApp />

      <TitleHeading
        headTag={t("blog.headTag")}
        subHeadTag={t("blog.subHeadTag")}
        isButton={true}
      />

      <BlogPost />
    </div>
  );
};

export default Home;
