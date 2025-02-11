import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const ContactSection = styled.section`
  padding: 80px 10%;
  text-align: center;
  background-color: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 20px;
`;

const ContactInfo = styled.div`
  font-size: 1.2rem;
  margin-bottom: 20px;
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
`;

const SocialIcon = styled.a`
  font-size: 2rem;
  color: #007bff;
  transition: color 0.3s;

  &:hover {
    color: #0056b3;
  }
`;

const Contact = () => {
  return (
    <ContactSection>
      <Title initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        Contact Me
      </Title>
      <ContactInfo>
        <p>Email: <a href="mailto:imaheenjilani@gmail.com">imaheenjilani@gmail.com</a></p>
        <p>Phone: 0312-1262157</p>
      </ContactInfo>

      <SocialLinks>
        <SocialIcon href="https://github.com/Maheen-MJ" target="_blank">
          <FaGithub />
        </SocialIcon>
        <SocialIcon href="https://www.linkedin.com/in/maheen-jilani-452805297" target="_blank">
         <FaLinkedin />
        </SocialIcon>
      </SocialLinks>
    </ContactSection>
  );
};

export default Contact;
