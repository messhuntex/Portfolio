import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted typographic ensemble — 5 disciplined voices (latin + greek math symbols)
import '@fontsource/syne/latin-700';
import '@fontsource/syne/latin-800';
import '@fontsource/big-shoulders-display/latin-800';
import '@fontsource/big-shoulders-display/latin-900';
import '@fontsource/instrument-serif/latin-400';
import '@fontsource/instrument-serif/latin-400-italic';
import '@fontsource/inter/latin-400';
import '@fontsource/inter/latin-500';
import '@fontsource/inter/latin-600';
import '@fontsource/jetbrains-mono/latin-400';
import '@fontsource/jetbrains-mono/latin-ext-400';
import '@fontsource/jetbrains-mono/greek-400';
import '@fontsource/jetbrains-mono/latin-500';

import './styles/tokens.css';
import './styles/global.css';
import './styles/sections.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
