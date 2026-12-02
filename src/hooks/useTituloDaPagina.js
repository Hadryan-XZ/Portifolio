import { useEffect } from 'react';

// Hook simples: troca o título da aba do navegador para cada página.
export function useTituloDaPagina(titulo) {
  useEffect(() => {
    document.title = titulo;
  }, [titulo]);
}
