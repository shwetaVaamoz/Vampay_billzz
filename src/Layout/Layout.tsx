import { type JSX, type ReactNode } from "react";
import Header from "../components/Header/Header";

import Footer from "../components/Footer/Footer";

const Layout: React.FC<{ children: ReactNode }> = ({
  children,
}): JSX.Element => {
  return (
    <div className="">
      <div className="absolute w-full ">
        <Header />
      </div>
      {children}
      <div className="absolute w-full ">
        <Footer />
      </div>
    </div>
  );
};
export default Layout;
