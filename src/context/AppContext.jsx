import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [mode, setMode] = useState('binge'); // 'binge' | 'learn'
  const [user] = useState({ name: 'Alex', avatar: null });
  const [myList, setMyList] = useState([]);

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === 'binge' ? 'learn' : 'binge'));
  }, []);

  const addToList = useCallback((id) => {
    setMyList((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  }, []);

  const value = useMemo(
    () => ({ mode, toggleMode, user, myList, addToList }),
    [mode, toggleMode, user, myList, addToList]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
