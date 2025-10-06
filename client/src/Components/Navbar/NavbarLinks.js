import React, { useCallback, useState } from "react";
import navbarItems from "../../Constants/navbarItems";
import useSectionObserver from "../../Modules/useSectionObserver";

const NavbarLinks = ({ setHamburgerOpen }) => {
  const [activeLink, setActiveLink] = useState("");
  const handleClickLink = (e) => {
    const href = e.target.href.split("/");
    const hash = href[href.length - 1];
    setActiveLink(hash.substring(1));
    setHamburgerOpen &&
      setTimeout(() => {
        setHamburgerOpen((prev) => !prev);
      }, 500);
  };
  const handleChangeSection = useCallback(
    (sectionID) => {
      if (
        (!activeLink && sectionID === navbarItems.at(0).name) ||
        sectionID === activeLink
      )
        return;
      setActiveLink(sectionID);
      window.history.replaceState(null, "", `#${sectionID}`);
    },
    [activeLink]
  );

  useSectionObserver(handleChangeSection);

  return (
    <ul className="navbar-links">
      {navbarItems.map((link) => (
        <li key={"navigation_link_" + link.name}>
          <a
            href={`#${link.name}`}
            onClick={handleClickLink}
            className={activeLink === link.name ? "highlighted" : null}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default NavbarLinks;
