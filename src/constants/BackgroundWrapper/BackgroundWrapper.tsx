import { useLocation } from "react-router-dom";
import { useMemo } from "react";
import type { ReactNode } from "react";

const routeBgClassMap: Record<string, string> = {
  "/": "bg-homeBg",
  "*": "bg-bannerBg", // default for all other routes
};

interface BackgroundWrapperProps {
  children: ReactNode;
}

export default function BackgroundWrapper({
  children,
}: BackgroundWrapperProps) {
  const location = useLocation();

  const bgClass = useMemo(
    () => routeBgClassMap[location.pathname] || routeBgClassMap["*"],
    [location.pathname]
  );

  return (
    <div className={`min-h-screen w-full bg-no-repeat  bg-top ${bgClass}`}>
      {children}
    </div>
  );
}
