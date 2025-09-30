import React from "react";
const ExperienceItem = ({
  duration,
  title,
  company,
  companyLink,
  description,
  technologies,
  name,
}) => {
  return (
    <a href={companyLink} target="_blank" rel="noopener noreferrer">
      <div className="experience-item">
        <div className="experience-item-duration">{duration}</div>
        <div className="experience-item-main">
          <div className="experience-item-main-title">
            <span>{title}</span>
            <span>&nbsp;·&nbsp;</span>
            <span>{company}</span>
            <div className="experience-item-main-link">
              <ArrowSvg />
            </div>
          </div>
          <div className="experience-item-main-description">{description}</div>
          <div className="experience-item-main-technologies">
            {technologies.map((tech) => (
              <div key={"experience_" + name + "_tech_" + tech}>{tech}</div>
            ))}
          </div>
        </div>
      </div>
    </a>
  );
};

export default ExperienceItem;

const ArrowSvg = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    width={20}
    height={20}
    className="experience-item-main-link-icon"
  >
    <path
      fillRule="evenodd"
      d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
      clipRule="evenodd"
    ></path>
  </svg>
);
