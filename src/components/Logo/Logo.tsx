import { Link } from "react-router-dom";
// import billzz from "../../assets/billzz.svg";
import billzz from "../../assets/Billzzlogoicon.svg"

interface LogoProps {
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
}

const Logo = ({
  src = billzz,
  alt = "logo",
  width = "auto",
  height = "auto",
  className = "",
}: LogoProps) => {
  return (
    <Link className="" to={"/"}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
      />
    </Link>
  );
};

export default Logo;
