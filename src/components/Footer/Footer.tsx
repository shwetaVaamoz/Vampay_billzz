import type { JSX } from "react";
import type React from "react";
import CustomButton from "../CustomButton/CustomButton";
import faceebook from "../../assets/faceebook.svg";
import instagram from "../../assets/instagram.svg";
import linkdin from "../../assets/linkdin.svg";
import dot from "../../assets/dot.svg";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ExternalLink } from "../ExternalLink/ExternalLink";

const Footer: React.FC = (): JSX.Element => {
  const { t } = useTranslation();

  const footerLinks = [
    { linksLabel: t("footer.aboutUs"), linkTo: "/about", img: dot },
    { linksLabel: t("footer.ourServices"), linkTo: "/services", img: dot },
    { linksLabel: t("footer.contactUs"), linkTo: "/contact", img: dot },
  ];

  const footerLinks2 = [
    {
      linksLabel: t("footer.privacyPolicy"),
      linkTo: "/privacy-policy",
      img: dot,
    },
    {
      linksLabel: t("footer.termsCondition"),
      linkTo: "/terms-condition",
      img: dot,
    },
  ];

  return (
    <footer className="relative w-full flex flex-col gap-2 border-2 border-t-2 border-b-2">
      <div className="flex p-4 border-b-2 justify-between items-center gap-4">
        <div className="flex pl-6 items-center gap-2">
          {footerLinks.map((linksItems, index) => (
            <div key={index} className="flex gap-2 p-2 hover:font-medium">
              <img src={linksItems.img} />
              <Link to={linksItems.linkTo}>{linksItems.linksLabel}</Link>
            </div>
          ))}
        </div>

        <div className="flex pr-6 items-center gap-4">
          {footerLinks2.map((linksItems, index) => (
            <div key={index} className="flex gap-2 p-2 hover:font-medium">
              <img src={linksItems.img} />
              <Link to={linksItems.linkTo}>{linksItems.linksLabel}</Link>
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-4">
          <ExternalLink href="https://www.facebook.com/people/Vampay/61550076284633/">
            <CustomButton
              label={t("footer.facebook")}
              startIcon={faceebook}
              className="hover:bg-background"
              enableHover={false}
            />
          </ExternalLink>
          <ExternalLink href="https://www.instagram.com/vampay.in?igshid=OGQ5ZDc2ODk2ZA%3D%3D">
            <CustomButton
              label={t("footer.instagram")}
              startIcon={instagram}
              className="hover:bg-background"
              enableHover={false}
            />
          </ExternalLink>

          <ExternalLink href="https://www.linkedin.com/company/vvampay/?originalSubdomain=in">
            <CustomButton
              label={t("footer.linkdin")}
              startIcon={linkdin}
              className="hover:bg-background"
              enableHover={false}
            />
          </ExternalLink>
        </div>

        <div className="flex pr-6 items-center gap-4">
          <p className="text-16-normal">
            {t("footer.copyright", { year: 2025, brand: "Billzz" })}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
