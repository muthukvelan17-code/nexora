import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Toaster } from "react-hot-toast";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
          <Toaster position="top-right" />
  </React.StrictMode>
);
// existing reportWebVitals call (if present)
reportWebVitals();
// Register Service Worker
if ('serviceWorkerRegistration' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorkerRegistration
      .register('/service-worker.js')
      .then(() => console.log("✅ Service Worker registered"))
      .catch((err) => console.log("❌ SW registration failed:", err));
  });
}
