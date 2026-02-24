'use client';

import Image from 'next/image';
import styled from 'styled-components';
import mechanicalImg from '../assets/Mechanical.jpg';
import electronicsImg from '../assets/Electronics (1).jpg';
import programmingImg from '../assets/Programming.jpg';

const Section = styled.section`
  padding: 6rem 2rem;
  background-color: var(--blue-light);
  border-bottom: 1px solid rgba(50, 65, 108, 0.05); /* Barely visible separator */
`;

const Container = styled.div`
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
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
  gap: 2.5rem;
  width: 100%;

  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const Card = styled.div`
  background: var(--white);
  border-radius: 1.5rem;
  overflow: hidden; /* For image clipping */
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.03);
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
    border-color: rgba(50, 65, 108, 0.1);
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 220px;
  position: relative;
  background-color: #ffffffff;
`;

const CardContent = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  flex: 1;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  margin-bottom: 1.5rem;
  text-align: center;
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const ListItem = styled.li`
  font-size: 0.95rem;
  color: #6b7280;
  line-height: 1.5;
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: '•';
    color: var(--accent);
    font-weight: bold;
    position: absolute;
    left: 0;
    font-size: 1.25rem;
    line-height: 1;
    top: 2px;
  }
`;

export default function Departments() {
  const departments = [
    {
      title: "Mechanical",
      image: mechanicalImg,
      items: [
        "Design ROV frames in CAD",
        "Develop waterproof housings",
        "Analyze buoyancy & stability",
        "3D print and machine parts",
        "Assemble & test underwater"
      ]
    },
    {
      title: "Electronics",
      image: electronicsImg,
      items: [
        "Design PCBs for STM32",
        "Waterproof Electronics",
        "Wiring & Connectors",
        "Integrate Sensors",
        "Print Custom PCBs"
      ]
    },
    {
      title: "Programming",
      image: programmingImg,
      items: [
        "Code Microcontrollers (STM32)",
        "Master ROS2 and Linux",
        "Develop Autonomous AI",
        "Write Control Loops",
        "Process Sensor Data"
      ]
    }
  ];

  return (
    <Section id="departments">
      <Container>
        <Heading>Our Departments</Heading>
        <Grid>
          {departments.map((dept, index) => (
            <Card key={index}>
              <ImageWrapper>
                <Image
                  src={dept.image}
                  alt={dept.title}
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </ImageWrapper>
              <CardContent>
                <CardTitle>{dept.title}</CardTitle>
                <List>
                  {dept.items.map((item, i) => (
                    <ListItem key={i}>{item}</ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
