'use client';

import styled from 'styled-components';

const Section = styled.section`
  padding: 6rem 2rem;
  max-w-width: 100%;
  display: flex;
  justify-content: center;
  background: var(--blue-light);
  border-bottom: 1px solid rgba(50, 65, 108, 0.05); /* Barely visible separator */
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
  align-items: center;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const TextContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Heading = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 0.5rem;
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 4px;
    background: var(--accent);
    border-radius: 2px;
  }
`;

const Paragraph = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: #3b4555; /* Darker than gray-500, hint of blue-gray */
`;

import Carousel from './Carousel';

const ImagePlaceholder = styled.div`
  background: linear-gradient(135deg, #e0eaff 0%, #f3f4f6 100%);
  border: 2px dashed #cbd5e1;
  border-radius: 1.5rem;
  height: 400px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  font-size: 1.25rem;
  font-weight: 600;
  box-shadow: 0 20px 25px -5px rgba(50, 65, 108, 0.1);
`;

export default function About() {
  return (
    <Section id="about">
      <Container>
        <TextContent>
          <Heading>Who We Are</Heading>
          <Paragraph>
            DeepTech is a student-led organization dedicated to the research and development of Remotely Operated Vehicles (ROVs) and Autonomous Underwater Vehicles (AUVs).
          </Paragraph>
          <Paragraph>
            We bridge the gap between theoretical knowledge and practical application, fostering innovation in marine robotics through hands-on projects and collaborative learning.
          </Paragraph>
        </TextContent>
        <Carousel />
      </Container>
    </Section>
  );
}
