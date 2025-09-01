import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useGTM } from '../hooks/useGTM';

interface GTMContextType {
  trackEvent: (eventName: string, parameters?: Record<string, any>) => void;
  trackPageView: (pagePath: string, pageTitle?: string) => void;
  trackPurchase: (transactionData: any) => void;
  pushToDataLayer: (data: any) => void;
}

const GTMContext = createContext<GTMContextType | undefined>(undefined);

interface GTMProviderProps {
  children: ReactNode;
  gtmId: string;
}

export const GTMProvider: React.FC<GTMProviderProps> = ({ children, gtmId }) => {
  const gtmMethods = useGTM();

  useEffect(() => {
    // Inicializar dataLayer si no existe
    if (typeof window !== 'undefined' && !window.dataLayer) {
      window.dataLayer = [];
    }

    // Configuración inicial de GTM
    gtmMethods.pushToDataLayer({
      'gtm.start': new Date().getTime(),
      event: 'gtm.js'
    });
  }, [gtmMethods]);

  return (
    <GTMContext.Provider value={gtmMethods}>
      {children}
    </GTMContext.Provider>
  );
};

export const useGTMContext = () => {
  const context = useContext(GTMContext);
  if (context === undefined) {
    throw new Error('useGTMContext debe ser usado dentro de un GTMProvider');
  }
  return context;
};