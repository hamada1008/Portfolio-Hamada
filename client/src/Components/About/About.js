import React from "react";
import resumeHref from "../../Constants/resume";
import Typewriter from "typewriter-effect";
import "../../Style/about.scss";

const yearsOfExperience = Math.floor(new Date().getFullYear() - 2022);

const About = () => {
  return (
    <section id="about">
      <div className="about-section">
        <div className="greetings">
          <p>
            Hi there <span className="wave">👋</span> , I'm
          </p>
          <h1>OUSSAMA HAMADA</h1>
          <h4>Full Stack Developer / Engineer</h4>
        </div>
        <div className="more-details">
          <span className="my-type">
            I'm a&nbsp;
            <span className="my-type-span">
              <Typewriter
                options={{
                  strings: [
                    "Full Stack JavaScript",
                    "Front-end w/ React",
                    "Back-end w/ Node",
                  ],
                  delay: 50,
                  autoStart: true,
                  loop: true,
                  deleteSpeed: 20,
                  pauseFor: 3000,
                  wrapperClassName: "my-type-span",
                }}
              />
            </span>
            <span>
              &nbsp;Web Developer with over {yearsOfExperience} years of
              experience.
            </span>
          </span>
          <p className="about-para" id="about-para-1">
            I design and build applications that balance functionality,
            performance, and user experience. From intuitive{" "}
            <span>front-end</span> interfaces to scalable <span>back-end</span>{" "}
            systems, my goal is to create solutions that are not only{" "}
            <span>reliable</span> but also <span>enjoyable</span> to use.
          </p>
          <p className="about-para" id="about-para-2">
            I specialize in crafting responsive, modern applications using
            technologies like <span>React</span>, <span>Node.js</span>, and{" "}
            <span>SQL/NoSQL</span> databases. By combining clean code practices
            with efficient architecture, I ensure projects are maintainable,
            secure, and ready to grow with evolving business needs.
          </p>
          <p className="about-para" id="about-para-3">
            Beyond technical execution, I focus on <span>collaboration</span>{" "}
            and <span>problem-solving</span>. I work closely with teams and
            stakeholders to translate complex requirements into clear, practical{" "}
            <span>solutions</span> that deliver measurable value.
          </p>
          <div className="resume-details" id="about-para-4">
            <p>
              You can read more about me in{" "}
              <a href={resumeHref} target="_blank" rel="noopener noreferrer">
                My Resume.PDF
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
