import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/focus.css';
import App from './App';
import { initMobileBridge } from './utils/mobileBridge';

void initMobileBridge();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
