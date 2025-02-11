import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const AboutSection = styled.section`
  padding: 80px 10%;
  text-align: center;
  background-color: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 20px;
`;

const Text = styled(motion.p)`
  font-size: 1.2rem;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
`;

const SkillsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 30px;
`;

const Skill = styled(motion.div)`
  background: #007bff;
  color: white;
  padding: 10px 15px;
  margin: 10px;
  border-radius: 5px;
  font-size: 1rem;
`;

const About = () => {
  return (
    <AboutSection>
      <Title initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        About Me
      </Title>
      <Text initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
        I'm a passionate Frontend Developer with expertise in React.js, HTML, CSS, and JavaScript.
        I enjoy building interactive and visually appealing web applications. Currently, I'm 
        working on my career guide project and constantly learning new technologies.
      </Text>

      <SkillsContainer>
        {["HTML", "CSS", "JavaScript", "React.js", "Typewriting", "Content Writing", "MS Word", "Excel", "PowerPoint"]
          .map((skill, index) => (
            <Skill 
              key={index} 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {skill}
            </Skill>
          ))}
      </SkillsContainer>
    </AboutSection>
  );
};

export default About;
