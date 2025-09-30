import React, { useState } from "react";

const navLinks = [
  { name: "about", label: "About" },
  { name: "experience", label: "experience" },
  { name: "skills", label: "Skills & Tools" },
  { name: "projects", label: "Projects" },
  { name: "contact", label: "Contact" },
];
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

  return (
    <ul className="navbar-links">
      {navLinks.map((link) => (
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
