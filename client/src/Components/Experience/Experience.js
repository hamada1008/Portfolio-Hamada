import React from "react";
import "../../Style/experience.sass";
import ScrollAnimation from "react-animate-on-scroll";
import SectionHeader from "../../Modules/SectionHeader";
import experiences from "../../Constants/experiences";
import ExperienceItem from "./ExperienceItem";

const Experience = () => {
  return (
    <ScrollAnimation
      animateIn="fadeInLeft"
      animateOnce={true}
      delay={1.5}
      offset={50}
    >
      <section id="experience">
        <h1 className="section-header">
          {`Professional Experience`.split("").map((el, index) => (
            <SectionHeader key={index} el={el} />
          ))}
        </h1>
        <div className="experience-container">
          {experiences.map((exp) => (
            <ExperienceItem key={"experience_" + exp.name} {...exp} />
          ))}
        </div>
      </section>
    </ScrollAnimation>
  );
};

export default Experience;
