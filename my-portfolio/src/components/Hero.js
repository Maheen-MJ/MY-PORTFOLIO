import React from "react";
import { motion } from "framer-motion";
import styled from "styled-components";
import ProfilePic from "../assets/profilepic.jpg"; // Ensure this matches exactly


const HeroSection = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  text-align: center;
  background-color: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};
`;

const ProfileImage = styled.img`
  width: 150px; /* Adjust the size */
  height: 150px;
  border-radius: 50%; /* Makes it a circle */
  object-fit: cover;
  margin-bottom: 20px;
  border: 3px solid #007bff;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  font-weight: bold;
`;

const Subtitle = styled(motion.h2)`
  font-size: 1.5rem;
  margin: 10px 0;
`;

const Hero = () => {
  return (
    <HeroSection>
      <ProfileImage src={ProfilePic} alt="Profile" />
      <Title initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
        Maheen Jilani
      </Title>
      <Subtitle initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
        Frontend Developer | React.js Enthusiast
      </Subtitle>
    </HeroSection>
  );
};

export default Hero;
