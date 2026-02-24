'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styled from 'styled-components';
import mechImg from '../assets/carousel1.jpeg';
import elecImg from '../assets/carousel2.jpeg';
import progImg from '../assets/carousel3.jpeg';

const CarouselContainer = styled.div`
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 20px 25px -5px rgba(50, 65, 108, 0.15);

  @media (max-width: 768px) {
    height: 250px;
  }
`;

const Slide = styled.div<{ $active: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => (props.$active ? 1 : 0)};
  transition: opacity 0.8s ease-in-out;
`;

const Indicators = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
  z-index: 10;
`;

const Dot = styled.button<{ $active: boolean }>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${props => (props.$active ? 'var(--accent)' : 'rgba(255, 255, 255, 0.5)')};
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--accent);
    transform: scale(1.2);
  }
`;

export default function Carousel() {
    const images = [mechImg, elecImg, progImg];
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 4000); // Change every 4 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <CarouselContainer>
            {images.map((img, index) => (
                <Slide key={index} $active={index === currentIndex}>
                    <Image
                        src={img}
                        alt={`Club Activity ${index + 1}`}
                        fill
                        style={{ objectFit: 'cover' }}
                        priority={index === 0}
                    />
                </Slide>
            ))}
            <Indicators>
                {images.map((_, index) => (
                    <Dot
                        key={index}
                        $active={index === currentIndex}
                        onClick={() => setCurrentIndex(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </Indicators>
        </CarouselContainer>
    );
}
