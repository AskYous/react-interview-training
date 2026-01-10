import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

export interface CountContextType {
  count: number;
  onPlusClick: VoidFunction;
  onMinusClick: VoidFunction;
}

export const CountContext = createContext<CountContextType | undefined>(undefined);


export const useCount = () => {
  const context = useContext(CountContext);
  if (context === undefined)
    throw new Error("useCount must be used within a CountProvider");
  return context;
}

export const CountProvider = ({ children }: { children: ReactNode }) => {

  const [count, setCount] = useState(0);
  const onPlusClick = useCallback(() => setCount(c => c + 1), []);
  const onMinusClick = useCallback(() => setCount(c => c - 1), []);

  return <CountContext.Provider value={{ count, onMinusClick, onPlusClick }}>
    {children}
  </CountContext.Provider>
};
