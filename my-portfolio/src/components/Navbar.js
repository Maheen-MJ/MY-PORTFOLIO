import React, { useState } from "react";
import styled from "styled-components";
import { FaBars, FaTimes } from "react-icons/fa"; // Import icons for the menu toggle

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center; /* This ensures the logo and menu are aligned */
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;
`;

const Logo = styled.h1`
  font-size: 1.8rem;
  font-weight: bold;
  cursor: pointer;
  color: white;
  margin-left: 20px; /* Add some left margin */
  display: flex;
  align-items: center; /* Ensure vertical alignment */
`;

const Menu = styled.ul`
  display: flex;
  list-style: none;
  gap: 20px;

  @media (max-width: 768px) {
    position: absolute;
    top: 60px;
    right: 0;
    background: white;
    width: 100%;
    flex-direction: column;
    text-align: center;
    padding: 20px 0;
    box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.2);
    transform: ${({ menuOpen }) => (menuOpen ? "translateY(0)" : "translateY(-200%)")};
    transition: transform 0.3s ease-in-out;
  }
`;

const MenuItem = styled.li`
  margin: 0 15px;

  @media (max-width: 768px) {
    margin: 15px 0;
  }
`;

const MenuLink = styled.a`
  text-decoration: none;
  color: white;
  font-size: 1.2rem;
  font-weight: 500;
  padding: 10px 15px;
  transition: all 0.3s ease;
  border-radius: 5px;

  &:hover {
    background: white;
    color: #007bff;
  }

  @media (max-width: 768px) {
    color: #007bff;

    &:hover {
      background: #007bff;
      color: white;
    }
  }
`;

const MobileMenu = styled.div`
  display: none;
  font-size: 1.8rem;
  cursor: pointer;
  color: white;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Nav>
      <Logo>Portfolio</Logo>
      <MobileMenu onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </MobileMenu>
      <Menu menuOpen={menuOpen}>
        <MenuItem>
          <MenuLink href="#hero">Home</MenuLink>
        </MenuItem>
        <MenuItem>
          <MenuLink href="#about">About</MenuLink>
        </MenuItem>
        <MenuItem>
          <MenuLink href="#projects">Projects</MenuLink>
        </MenuItem>
        <MenuItem>
          <MenuLink href="#contact">Contact</MenuLink>
        </MenuItem>
      </Menu>
    </Nav>
  );
};

export default Navbar;
