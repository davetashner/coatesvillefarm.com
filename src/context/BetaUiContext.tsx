import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

const STORAGE_KEY = 'coatesville_beta_ui';

export interface BetaUiContextValue {
  isBeta: boolean;
  setIsBeta: (enabled: boolean) => void;
  toggleBeta: () => void;
}

const defaultContextValue: BetaUiContextValue = {
  isBeta: false,
  setIsBeta: () => {},
  toggleBeta: () => {},
};

const BetaUiContext = createContext<BetaUiContextValue>(defaultContextValue);

function getInitialBetaState(): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const params = new URLSearchParams(window.location.search);
    const betaParam = params.get('beta');
    if (betaParam === '1' || betaParam === 'true') {
      window.localStorage.setItem(STORAGE_KEY, 'true');
      return true;
    }
    if (betaParam === '0' || betaParam === 'false') {
      window.localStorage.setItem(STORAGE_KEY, 'false');
      return false;
    }

    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function BetaUiProvider({ children }: { children: ReactNode }) {
  const [isBeta, setIsBetaState] = useState<boolean>(getInitialBetaState);

  const setIsBeta = useCallback((enabled: boolean) => {
    setIsBetaState(enabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const toggleBeta = useCallback(() => {
    setIsBetaState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-ui', isBeta ? 'beta' : 'classic');
    return () => {
      document.documentElement.removeAttribute('data-ui');
    };
  }, [isBeta]);

  return (
    <BetaUiContext.Provider value={{ isBeta, setIsBeta, toggleBeta }}>
      {children}
    </BetaUiContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBetaUi(): BetaUiContextValue {
  return useContext(BetaUiContext);
}
