import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Élément racine introuvable.');
const preview = new URLSearchParams(location.search).has('apercu-admin');
function closePreview() {
  location.replace('./admin.html#local');
}
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    {preview && <div style={{ background: '#fff3cd', color: '#533f03', padding: '10px 16px', position: 'relative', zIndex: 110, textAlign: 'center' }}>
      Aperçu local · <button onClick={closePreview} style={{ textDecoration: 'underline' }}>Retour à l’administration</button>
    </div>}
    <App />
  </React.StrictMode>
);
