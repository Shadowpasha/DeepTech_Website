'use client';

import styled, { keyframes } from 'styled-components';

const gradientAnimation = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const HeroSection = styled.section`
  position: relative;
  width: 100%;
  min-height: 85vh; /* Slightly taller */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  overflow: hidden;
  background: linear-gradient(-45deg, #ffffff, #f0f4ff, #e6ecff, #ffffff);
  background-size: 400% 400%;
  animation: ${gradientAnimation} 15s ease infinite;
`;

const BgPattern = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.03; /* Very subtle */
  pointer-events: none;
  background-image: url('/assets/Deeptech_ logos (7).png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  filter: grayscale(100%);
`;

const ContentWrapper = styled.div`
  z-index: 10;
  max-width: 900px;
  padding: 0 2rem;
`;

const Title = styled.h1`
  font-size: 4.5rem; /* Large and bold */
  font-weight: 800;
  color: var(--primary);
  margin-bottom: 1.5rem;
  line-height: 1.1;
  letter-spacing: -0.02em;
  
  /* Text gradient clip */
  background: linear-gradient(135deg, var(--primary) 0%, #4a5d8f 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  color: #6b7280;
  margin-bottom: 3rem;
  font-weight: 300;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: 768px) {
    font-size: 1.25rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;

  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
    gap: 1rem;
    margin: 0 auto; /* Center the group itself */
  }
`;

const PrimaryButton = styled.a`
  padding: 1rem 2.5rem;
  background-color: var(--primary);
  color: var(--white);
  border-radius: 9999px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px 0 rgba(50, 65, 108, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px 0 rgba(50, 65, 108, 0.4);
    background-color: #2a365b; /* Slightly darker */
  }
`;

const SecondaryButton = styled.a`
  padding: 1rem 2.5rem;
  background-color: transparent;
  color: var(--primary);
  border: 2px solid var(--primary);
  border-radius: 9999px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba(50, 65, 108, 0.05);
    transform: translateY(-2px);
  }
`;

export default function Hero() {
  return (
    <HeroSection>
      <BgPattern />

      <ContentWrapper>
        <Title>
          Exploring the Depths
        </Title>
        <Subtitle>
          A Student Club Focused on ROVs and AUVs. Innovation meets water.
        </Subtitle>
        <ButtonGroup>
          <PrimaryButton href="#about">
            Discover More
          </PrimaryButton>
          <SecondaryButton href="#departments">
            Our Teams
          </SecondaryButton>
        </ButtonGroup>
      </ContentWrapper>
    </HeroSection>
  );
}
