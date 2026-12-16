import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
// Global styles first (reset -> base/utilities -> library), then the app,
// so component CSS modules can override the global utility classes.
import 'modern-normalize';
import './index.css';
import 'react-loading-skeleton/dist/skeleton.css';
import App from './components/App/App';
import { setupAuth } from './services/authInterceptors';

setupAuth();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
