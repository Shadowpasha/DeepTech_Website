'use client';

import styled from 'styled-components';
import Image from 'next/image';
import mateLogo from '../assets/MATE_ROV_Logo-01-1.png';
import sauvcLogo from '../assets/sauvc.png';

const Section = styled.section`
  padding: 6rem 2rem;
  background: var(--blue-light);
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
`;

const Heading = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 4rem;
  text-align: center;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;

  @media (min-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const CompetitionCard = styled.div`
  background: var(--white);
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
`;

const CardHeader = styled.div<{ $type: 'rov' | 'auv' }>`
  background-color: var(--primary);
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  color: var(--white);
`;

const LogoContainer = styled.div`
  background: white;
  padding: 10px;
  border-radius: 10px;
  width: 100%;
  max-width: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100px;
`;

const CardTitle = styled.h3`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  text-align: center;
`;

const CardSubtitle = styled.span`
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  opacity: 0.9;
  font-weight: 600;
`;

const CardBody = styled.div`
  padding: 2.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Description = styled.p`
  font-size: 1.05rem;
  line-height: 1.6;
  color: #4b5563;
`;

const Highlight = styled.div`
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid #f3f4f6;
  font-size: 0.95rem;
  color: var(--primary);
  font-weight: 500;
`;

export default function Competitions() {
    return (
        <Section id="competitions">
            <Container>
                <Heading>Competitions That We Participate In</Heading>
                <Grid>
                    <CompetitionCard>
                        <CardHeader $type="rov">
                            <LogoContainer>
                                <Image
                                    src={mateLogo}
                                    alt="MATE ROV Logo"
                                    style={{ objectFit: 'contain', maxWidth: '100%', maxHeight: '100%' }}
                                />
                            </LogoContainer>
                            <div>
                                <CardSubtitle>International Challenge</CardSubtitle>
                                <CardTitle>MATE ROV Competition</CardTitle>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Description>
                                The MATE ROV Competition is an international underwater robotics challenge that engages students from K-12, community colleges, and universities globally.
                            </Description>
                            <Highlight>
                                Note: Despite multiple regionals, no team in Malaysia currently joins this competition. We aim to change that.
                            </Highlight>
                        </CardBody>
                    </CompetitionCard>

                    <CompetitionCard>
                        <CardHeader $type="auv">
                            <LogoContainer>
                                <Image
                                    src={sauvcLogo}
                                    alt="SAUVC Logo"
                                    style={{ objectFit: 'contain', maxWidth: '100%', maxHeight: '100%' }}
                                />
                            </LogoContainer>
                            <div>
                                <CardSubtitle>Autonomous Focus</CardSubtitle>
                                <CardTitle>SAUVC</CardTitle>
                            </div>
                        </CardHeader>
                        <CardBody>
                            <Description>
                                The Singapore Autonomous Underwater Vehicle Challenge (SAUVC) is a prestigious international robotics competition focused on AUVs. Teams must design vehicles that operate fully autonomously.
                            </Description>
                            <Highlight>
                                Challenge: Unlike ROVs, vehicles here must be designed for full autonomy without remote control.
                            </Highlight>
                        </CardBody>
                    </CompetitionCard>
                </Grid>
            </Container>
        </Section>
    );
}
