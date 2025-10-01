import React from "react";
import ScrollAnimation from "react-animate-on-scroll";
import SectionHeader from "../../Modules/SectionHeader";
import "../../Style/skills.scss";

const currentSkills = [
  "HTML",
  "CSS",
  "SASS",
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "React Query",
  "Redux",
  "Bootstrap",
  "Material UI",
  "Tailwind CSS",
  "NodeJs",
  "Express",
  "Passport",
  "Socket IO",
  "MongoDB",
  "Mongoose",
  "PostgresSQL",
  "Sequelize",
  "Prisma",
  "RESTApi",
  "Jest",
  "Mocha",
  "Git",
  "Docker",
  "AWS EC2",
];
const Skills = () => {
  return (
    <ScrollAnimation
      animateIn="fadeInLeft"
      animateOnce={true}
      delay={1.5}
      offset={50}
    >
      <section id="skills">
        <h1 className="section-header">
          {`My Skills && Tools`.split("").map((el, index) => (
            <SectionHeader key={index} el={el} />
          ))}
        </h1>
        <div className="skills-container">
          {currentSkills.map((el, index) => (
            <p key={index} className="skillImg">
              {el}
            </p>
          ))}
        </div>
      </section>
    </ScrollAnimation>
  );
};

export default Skills;
