import React, { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { GlobalStyles } from "./styles";

const ToggleButton = styled.button`
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 10px;
  background: ${({ theme }) => theme.toggleBackground};
  color: ${({ theme }) => theme.toggleText};
  border: none;
  cursor: pointer;
  font-size: 1rem;
  border-radius: 5px;
  transition: all 0.3s;

  &:hover {
    opacity: 0.8;
  }
`;

const lightTheme = {
  body: "#f9f9f9",
  text: "#333",
  toggleBackground: "#007bff",
  toggleText: "#fff",
};

const darkTheme = {
  body: "#1a1a1a",
  text: "#f9f9f9",
  toggleBackground: "#f9f9f9",
  toggleText: "#333",
};

const DarkModeToggle = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeProvider theme={isDarkMode ? darkTheme : lightTheme}>
      <GlobalStyles />
      <ToggleButton onClick={toggleTheme}>
        {isDarkMode ? "Light Mode" : "Dark Mode"}
      </ToggleButton>
      {children}
    </ThemeProvider>
  );
};

export default DarkModeToggle;
