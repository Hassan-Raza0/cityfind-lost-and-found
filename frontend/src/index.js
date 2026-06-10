import React from 'react';
import ReactDOM from 'react-dom/client';

/* ── Bundled fonts (no CDN needed) ─────────────────────── */
/* Inter — body, UI, labels */
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';

/* Poppins — headings only */
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode><App /></React.StrictMode>);
