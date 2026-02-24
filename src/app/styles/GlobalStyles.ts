'use client';

import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --primary: #32416c;
    --blue-light: #e6effd; /* Unified Light Blue */
    --secondary: #1a2542; /* Darker shade of primary */
    --accent: #00bcd4; /* Cyan/Blue for underwater tech feel */
    --white: #ffffff;
    --gray-light: var(--blue-light); /* Alias for backward compatibility if needed */
    --text-main: #32416c;
    --text-light: #6b7280;
  }

  * {
    box-sizing: border-box;
    padding: 0;
    margin: 0;
  }

  html,
  body {
    max-width: 100vw;
    overflow-x: hidden;
    font-family: 'Inter', sans-serif;
    background-color: var(--blue-light);
    color: var(--text-main);
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`;

export default GlobalStyles;
