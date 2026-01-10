import { createContext, useContext, useState, type ReactNode } from "react";

type ThemeContextType = {
  theme: "dark" | "light";
  toggleTheme: VoidFunction;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined)
    throw new Error("Theme context must be used in a ThemeProvider");
  return context;
}

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeContextType['theme']>("light");
  const contextValue = {
    theme,
    toggleTheme: () => setTheme(t => t === "light" ? "dark" : "light"),
  };
  return <ThemeContext.Provider value={contextValue}>
    {children}
  </ThemeContext.Provider>
}
