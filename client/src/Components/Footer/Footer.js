import React from "react";
import ScrollAnimation from "react-animate-on-scroll";

import "../../Style/footer.scss";
import contact from "../../Constants/contact";

const Footer = () => {
  return (
    <ScrollAnimation
      animateIn="fadeInUp"
      animateOnce={true}
      delay={1.5}
      offset={10}
    >
      <footer>
        <p>© 2021 | Designed & coded by Oussama Hamada</p>
        <div className="web-links">
          <a target="_blank" rel="noopener noreferrer" href={contact.github}>
            <i className="fab fa-github"></i>
          </a>
          <a target="_blank" rel="noopener noreferrer" href={contact.linkedIn}>
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </footer>
    </ScrollAnimation>
  );
};

export default Footer;
