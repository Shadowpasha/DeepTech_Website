'use client';

import styled from 'styled-components';

const FooterWrapper = styled.footer`
  width: 100%;
  padding: 3rem 0;
  text-align: center;
  margin-top: auto;
  background-color: var(--primary);
  color: var(--white);
`;

const Copyright = styled.p`
  font-size: 0.95rem;
  opacity: 0.9;
  font-weight: 300;
  letter-spacing: 0.02em;
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <Copyright>
        &copy; {new Date().getFullYear()} DeepTech Club. All rights reserved.
      </Copyright>
    </FooterWrapper>
  );
}
