import { Link, useLocation } from "react-router-dom";

interface NavLinksItem {
  path: string;
  label: string;
}

interface NavLinkProps {
  links: NavLinksItem[];
}

const NavLinks: React.FC<NavLinkProps> = ({ links }) => {
  const location = useLocation();

  return (
    <nav className="flex w-full gap-14">
      {links.map((link) => {
        const isActive = location.pathname === link.path;

        return (
          <Link
            key={link.label}
            to={link.path}
            className={`flex w-full flex-col items-start ${
              isActive
                ? "text-black font-medium"
                : "text-gray-600 hover:text-black hover:font-medium"
            }`}
          >
            <div className="hover-slide relative inline-block">
              <p className="text-original nav-truncate">{link.label}</p>
              <p className="text-hover nav-truncate">{link.label}</p>
            </div>

            <span
              className={`underline-slide mt-1 block ${
                isActive ? "active" : ""
              }`}
            />
          </Link>
        );
      })}
    </nav>
  );
};

export default NavLinks;
