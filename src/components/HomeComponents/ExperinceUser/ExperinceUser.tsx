import { useTranslation } from "react-i18next";
import Testimonial from "../../Testimonial/Testimonial";

const ExperinceUser = () => {
  const { t } = useTranslation();
  return (
    <div className="w-full flex flex-col gap-8 p-8">
      <div className="flex flex-col items-center text-center">
        <p className="text-64-semibold">{t("experience.head1")} </p>
        <p className="text-64-semibold">{t("experience.head2")}</p>
        <p className="text-64-normal">{t("experience.head3")}</p>
      </div>
      <div className="w-full items-center justify-between    flex gap-8">
        <Testimonial />
      </div>
    </div>
  );
};

export default ExperinceUser;
