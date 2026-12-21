import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;
const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
const isHomeRoute = normalizedPath === '/' || normalizedPath === '/index.html';
const hasPrerenderedMarkup =
  rootEl.hasAttribute('data-prerendered') && rootEl.childNodes.length > 0;
const hasStaticDropdown = rootEl.hasAttribute('data-static-dropdown');

if (!import.meta.env.DEV && isHomeRoute && hasPrerenderedMarkup && !hasStaticDropdown) {
  hydrateRoot(rootEl, <App />);
} else {
  if (hasPrerenderedMarkup) {
    rootEl.innerHTML = '';
  }
  createRoot(rootEl).render(<App />);
}
