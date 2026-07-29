import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'sonner';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster 
      position="top-right"
      richColors
      toastOptions={{
        style: {
          background: '#FFFFFF',
          color: '#1F2937',
          border: '1px solid rgba(252, 128, 25, 0.1)',
          borderRadius: '12px',
          boxShadow: '0 10px 30px -4px rgba(252, 128, 25, 0.05)',
        },
        className: 'font-sans text-sm',
      }}
    />
  </StrictMode>,
);
