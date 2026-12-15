// Used only by scripts/prerender.mjs at build time; the browser never loads it.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export const render = () => renderToString(<App />);
