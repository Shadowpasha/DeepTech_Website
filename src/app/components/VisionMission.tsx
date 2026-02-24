'use client';

import styled from 'styled-components';

const Section = styled.section`
  padding: 6rem 2rem;
  background-color: var(--primary); /* Dark Blue Background */
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Block = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 2.5rem;
  border-radius: 1.5rem;
  background: rgba(255, 255, 255, 0.05); /* Glassy effect on dark */
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: var(--accent); /* Cyan accent */
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.3);
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.08);
    
    &::before {
      transform: scaleX(1);
    }
  }
`;

const Title = styled.h3`
  font-size: 2rem;
  font-weight: 700;
  color: var(--white); /* White text */
  display: flex;
  align-items: center;
  gap: 1rem;

  &::before {
    content: '';
    display: block;
    width: 6px;
    height: 32px;
    background-color: var(--accent);
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    justify-content: center;
    
    &::before {
      display: none; /* Hide side bar on mobile for cleaner center look, or keep it */
    }
  }
`;

const Text = styled.p`
  font-size: 1.125rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.85); /* Off-white text */

  @media (max-width: 768px) {
    text-align: center;
  }
`;

export default function VisionMission() {
  return (
    <Section>
      <Container>
        <Block>
          <Title>Vision</Title>
          <Text>
            To establish Universiti Teknologi Malaysia (UTM) as the national forefront in marine robotics, driving the evolution of autonomous underwater vehicle (AUV) technologies and cultivating innovative engineering minds to address global challenges in underwater exploration.
          </Text>
        </Block>
        <Block>
          <Title>Mission</Title>
          <Text>
            Our mission is to empower Universiti Teknologi Malaysia students to excel in marine robotics and autonomous systems through competitive distinction, fostering innovation, cultivating future leaders, and strengthening university-industry collaborations.
          </Text>
        </Block>
      </Container>
    </Section>
  );
}
