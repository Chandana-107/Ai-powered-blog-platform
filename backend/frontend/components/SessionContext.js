import { createContext, useContext, useEffect, useState } from 'react';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('lumina_session');
    if (stored) {
      try { setSession(JSON.parse(stored)); } catch { window.localStorage.removeItem('lumina_session'); }
    }
    setReady(true);
  }, []);

  function saveSession(nextSession) {
    setSession(nextSession);
    window.localStorage.setItem('lumina_session', JSON.stringify(nextSession));
  }

  function logout() {
    setSession(null);
    window.localStorage.removeItem('lumina_session');
  }

  return (
    <SessionContext.Provider value={{ session, ready, saveSession, logout }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  return useContext(SessionContext);
}
