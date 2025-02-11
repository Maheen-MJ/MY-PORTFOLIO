import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";

const ProjectsSection = styled.section`
  padding: 80px 10%;
  text-align: center;
  background-color: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 20px;
`;

const ProjectsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
`;

const ProjectCard = styled(motion.div)`
  background: #007bff;
  color: white;
  padding: 20px;
  width: 300px;
  border-radius: 10px;
  text-align: left;
  transition: transform 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 10px;
`;

const ProjectDescription = styled.p`
  font-size: 1rem;
  line-height: 1.4;
`;

const ProjectLink = styled.a`
  display: block;
  margin-top: 10px;
  color: #f9f9f9;
  text-decoration: underline;
  font-size: 1rem;

  &:hover {
    color: #cce6ff;
  }
`;

const projects = [
  {
    title: "Programming Fundamentals Project",
    description: "A Java-based project built during my university course.",
  },
  {
    title: "OOP Project",
    description: "An Object-Oriented Programming project which is based on pillars of OOP.",
  },
  {
    title: "Data Structures & Algorithms Project",
    description: "Implemented data structures concepts in my university project.",
  },
  {
    title: "DBMS Project",
    description: "A database management project using MySQL embedded with Java (Netbeans).",
  },
  {
    title: "WEb Engineering Project",
    description: "In this course I implement the frontend concepts like HTML/CSS, Javascript, React.JS, Next.JS .",
  },
  {
    title: "Final Year Project",
    description: "I am currently working on my final year project, which is a Career Guide Website for BSCS students (our scope is small for now).",
    link: "https://github.com/Maheen-MJ", // Only this project has a GitHub link
  },
];

const Projects = () => {
  return (
    <ProjectsSection>
      <Title initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        Projects
      </Title>
      <ProjectsContainer>
        {projects.map((project, index) => (
          <ProjectCard 
            key={index} 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <ProjectTitle>{project.title}</ProjectTitle>
            <ProjectDescription>{project.description}</ProjectDescription>

            {/* Conditionally render GitHub link ONLY for "Final Year Project" */}
            {project.link && (
              <ProjectLink href={project.link} target="_blank">
                View on GitHub
              </ProjectLink>
            )}
          </ProjectCard>
        ))}
      </ProjectsContainer>
    </ProjectsSection>
  );
};

export default Projects;
