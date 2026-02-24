'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import logo from '../assets/Deeptech_ logos (7).png';

const NavContainer = styled.nav`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 4rem;
  width: 100%;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.95); /* White Glass */
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  @media (max-width: 968px) {
    padding: 1rem 2rem;
  }

  @media (max-width: 480px) {
    padding: 1rem 1.5rem;
  }
`;

const Hamburger = styled.div`
  display: none;
  flex-direction: column;
  cursor: pointer;
  gap: 6px;

  span {
    width: 30px;
    height: 3px;
    background-color: var(--primary); /* Dark Blue */
    border-radius: 2px;
    transition: all 0.3s ease;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;

interface NavLinksProps {
  isOpen: boolean;
}

const NavLinks = styled.div<NavLinksProps>`
  display: flex;
  gap: 2.5rem;
  align-items: center;

  @media (max-width: 768px) {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: rgba(255, 255, 255, 0.98); /* White background for mobile menu */
    flex-direction: column;
    padding: 2rem 0;
    gap: 2rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    transform: ${({ isOpen }) => (isOpen ? 'translateY(0)' : 'translateY(-20px)')};
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    pointer-events: ${({ isOpen }) => (isOpen ? 'auto' : 'none')};
    transition: all 0.3s ease-in-out;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
  }

  a {
    font-weight: 500;
    font-size: 1.1rem;
    color: var(--primary); /* Dark Blue text */
    position: relative;
    padding: 0.5rem 0;
    transition: color 0.2s ease;

    &:hover {
      color: var(--accent);
    }

    &::after {
      content: '';
      position: absolute;
      width: 0;
      height: 2px;
      bottom: 0;
      left: 0;
      background-color: var(--accent);
      transition: width 0.3s ease;
    }

    &:hover::after {
      width: 100%;
    }
  }
`;

const LogoContainer = styled.div`
  flex-shrink: 0;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <NavContainer>
      <LogoContainer>
        <Link href="/">
          <Image
            src={logo}
            alt="DeepTech Logo"
            width={100}
            height={100}
            className="object-contain" // Keep utility for image object-fit
            priority
          />
        </Link>
      </LogoContainer>

      <Hamburger onClick={() => setIsOpen(!isOpen)}>
        <span />
        <span />
        <span />
      </Hamburger>

      <NavLinks isOpen={isOpen}>
        <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link href="#about" onClick={() => setIsOpen(false)}>About</Link>
        <Link href="#departments" onClick={() => setIsOpen(false)}>Departments</Link>
        <Link href="#tech-stack" onClick={() => setIsOpen(false)}>Tech Stack</Link>
      </NavLinks>
    </NavContainer>
  );
}
