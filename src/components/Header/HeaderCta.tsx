import CustomButton from "../CustomButton/CustomButton";
import languagesquare from "../../assets/languagesquare.svg";
import chevrondown from "../../assets/chevron-down.svg";
import arrow from "../../assets/arrow.svg";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { languagesNav } from "../../constants/localize";
import i18n from "../../i18n";

const HeaderCta = () => {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  return (
    <div className="flex gap-4 ">
      <div
        className="relative sm:flex sm:flex-col"
        onMouseEnter={() => setOpenDropdown("language")}
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <CustomButton
          startIcon={languagesquare}
          label="EN"
          endIcon={chevrondown}
          enableHover={false}
        />
        <AnimatePresence>
          {openDropdown === "language" && (
            <motion.div
              className="absolute bg-white px-2 py-2 mt-16 w-40 bg-bg-surface border rounded-xl shadow-lg z-50"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              {languagesNav.map((lang) => (
                <button
                  key={lang.code}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-2xl"
                  onClick={() => {
                    i18n.changeLanguage(lang.code);
                    setOpenDropdown(null);
                    localStorage.setItem("lang", lang.code);
                  }}
                >
                  {lang.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <CustomButton label="Login" endIcon={arrow} enableHover />
    </div>
  );
};

export default HeaderCta;
