import Logo from "../Logo/Logo";
import billzzlogo from "../../assets/billzzlogo.svg";
import { type JSX } from "react";
import HeaderCta from "./HeaderCta";
import NavLinks from "../NavLinks/NavLinks";
import { useTranslation } from "react-i18next";

const Header: React.FC = (): JSX.Element => {
  const { t } = useTranslation();

  const navbarLinks = [
    { id: 1, label: t("navbar.home"), path: "/" },
    { id: 2, label: t("navbar.about"), path: "/about" },
    { id: 3, label: t("navbar.services"), path: "/services" },
    { id: 4, label: t("navbar.blog"), path: "/blog" },
    { id: 5, label: t("navbar.contact"), path: "/contact" },
  ];

  return (
    <header className="relative w-full p-2 px-16">
      <div className="flex  justify-between  items-center">
         
          <Logo src={billzzlogo} height={110} width={110} alt="billzzlogo" />
     
        <div className="navbar-links ">
          <NavLinks links={navbarLinks} />
        </div>
        <HeaderCta />
      </div>

      {/* <button
        className="lg:hidden bg-black z-10 top-0 right-0"
        onClick={() => setIsMobileOpenMenu(!IsMobileOpenMenu)}
      >
        ☰
      </button>
      {IsMobileOpenMenu && (
        <div className="flex justify-between items-center">
          <Logo src={BillsLogo} height={110} width={110} alt="billsLogo" />
          <div className="flex flex-col bg-red-500 lg:hidden justify-between  items-center">
            <div className=" sm:flex sm:flex-col  ">
              <NavLinks links={navbarLinks} />
            </div>
            <HeaderCta />
          </div>
        </div>
      )} */}
    </header>
  );
};

export default Header;
