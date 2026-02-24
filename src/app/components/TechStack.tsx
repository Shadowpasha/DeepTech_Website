'use client';

import Image from 'next/image';
import styled from 'styled-components';
import kicad from '../assets/KiCad-Logo.svg.png';
import onshape from '../assets/Onshape_logo_full (1).png';
import cubeide from '../assets/Cube_IDE.png';
import ros2 from '../assets/ROS2.png';

const Section = styled.section`
  padding: 6rem 2rem;
  background-color: var(--blue-light);
  border-bottom: 1px solid rgba(50, 65, 108, 0.05); /* Barely visible separator */
`;

const Container = styled.div`
  max-width: 1400px; /* Wider container */
  width: 100%;
  margin: 0 auto;
  text-align: center;
`;

const Heading = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 4rem;
`;

const LogoGrid = styled.div`
  display: flex;
  justify-content: space-around; /* Spread out more */
  flex-wrap: wrap;
  gap: 3rem;
  align-items: center;
  width: 100%;
`;

const LogoItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 180px; /* Increased height */
  width: 280px; /* Increased width */
  position: relative;
  filter: grayscale(100%);
  opacity: 0.7;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

  &:hover {
    filter: grayscale(0%);
    opacity: 1;
    transform: scale(1.15);
  }

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    max-width: 240px; /* Limit width on mobile */
    filter: grayscale(0%);
    opacity: 1;
  }
`;

const LogoWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
`;

export default function TechStack() {
  const tools = [
    { name: "Onshape", logo: onshape, width: 250 },
    { name: "KiCad", logo: kicad, width: 140 },
    { name: "STM32 CubeIDE", logo: cubeide, width: 200 },
    { name: "ROS 2", logo: ros2, width: 140 },
  ];

  return (
    <Section id="tech-stack">
      <Container>
        <Heading>Techstack Used</Heading>
        <LogoGrid>
          {tools.map((tool, idx) => (
            <LogoItem key={idx} title={tool.name}>
              <LogoWrapper>
                <Image
                  src={tool.logo}
                  alt={tool.name}
                  style={{ objectFit: "contain", maxHeight: "100%", maxWidth: "100%" }}
                  width={tool.width}
                  height={120}
                />
              </LogoWrapper>
            </LogoItem>
          ))}
        </LogoGrid>
      </Container>
    </Section>
  );
}
