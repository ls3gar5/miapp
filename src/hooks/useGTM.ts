
import { useCallback } from 'react';

// Extender la interfaz Window para incluir dataLayer
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export interface GTMEvent {
  event: string;
  [key: string]: any;
}

export const useGTM = () => {
  const pushToDataLayer = useCallback((data: GTMEvent) => {
    console.log(`GTM ${data.event}`);
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push(data);
    } else {
      console.warn('GTM dataLayer no está disponible');
    }
  }, []);

  const trackEvent = useCallback((
    eventName: string,
    parameters?: Record<string, any>
  ) => {
    pushToDataLayer({
      event: eventName,
      ...parameters
    });
  }, [pushToDataLayer]);

  const trackPageView = useCallback((pagePath: string, pageTitle?: string) => {
    pushToDataLayer({
      event: 'page_view',
      page_path: pagePath,
      page_title: pageTitle || document.title
    });
  }, [pushToDataLayer]);

  const trackPurchase = useCallback((transactionData: {
    transaction_id: string;
    value: number;
    currency: string;
    items: any[];
  }) => {
    pushToDataLayer({
      event: 'purchase',
      ...transactionData
    });
  }, [pushToDataLayer]);

  return {
    pushToDataLayer,
    trackEvent,
    trackPageView,
    trackPurchase
  };
};
