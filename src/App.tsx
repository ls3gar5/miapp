import React, { useEffect } from 'react';
import { GTMProvider, useGTMContext } from './contexts/GTMContext';
import './App.css';

const AppContent: React.FC = () => {
  const { trackEvent, trackPageView } = useGTMContext();
  
  useEffect(() => {
    // Trackear la página inicial
    trackPageView('/', 'Página Principal');
  }, [trackPageView]);

  const handleButtonClick = () => {
    trackEvent('button_click', {
      button_name: 'ejemplo_boton',
      location: 'homepage'
    });
  };

  const handlePurchase = () => {
    trackEvent('purchase', {
      transaction_id: 'T12345',
      value: 25.25,
      currency: 'EUR',
      items: [
        {
          item_id: 'SKU123',
          item_name: 'Producto Ejemplo',
          category: 'Categoria1',
          quantity: 1,
          price: 25.25
        }
      ]
    });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>React + TypeScript + GTM</h1>
        <p>Aplicación configurada con Content Security Policy</p>
        
        <div style={{ margin: '20px 0' }}>
          <button onClick={handleButtonClick} style={{ margin: '10px' }}>
            Trackear Evento
          </button>
          <button onClick={handlePurchase} style={{ margin: '10px' }}>
            Trackear Compra
          </button>
        </div>
      </header>
    </div>
  );
};

const App: React.FC = () => {
  const sha256gtm = "sha256-+Zt0j6nQ7l8U6Y5k5jvV0X1f5y4H3xZ1Z2+3y4H3xZ1=";
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const gtm = `'${sha256gtm}'`;
  return (
    <GTMProvider gtmId="GTM-XXXXXXX">
      <AppContent />
    </GTMProvider>
  );
};

export default App;
