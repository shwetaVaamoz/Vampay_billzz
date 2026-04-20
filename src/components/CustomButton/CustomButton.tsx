import React from "react";

interface CustomButtonProps {
  startIcon?: string;
  endIcon?: string;
  label?: string;
  enableHover?: boolean;
  className?: string;
  paraTag1?: string;
  paraTag2?: string;
  withBorder?: boolean;
  onClick?: () => void;
}
const CustomButton: React.FC<CustomButtonProps> = ({
  startIcon,
  endIcon,
  label,
  enableHover = true,
  className,
  withBorder = false,
  onClick,
}) => {
  return (
    <div>
      <button
        onClick={onClick}
        className={`group custom-button ${
          withBorder ? "border border-black" : "border-none"
        } ${
          enableHover ? "hover:bg-primaryHover hover:border-black" : ""
        } transition-all duration-300   ${className}`}
      >
        {startIcon && <img src={startIcon} alt="startIcon" />} {label}
        {endIcon && (
          <img
            src={endIcon}
            alt="endIcon"
            className={`w-6 h-6 transform transition-transform duration-700 ${
              enableHover ? "group-hover:rotate-45" : ""
            }`}
          />
        )}
      </button>
    </div>
  );
};

export default CustomButton;
