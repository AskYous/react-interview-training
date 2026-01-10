import type { ReactNode } from "react";
import { useCount } from "./contexts/CountContext";
import { useTheme } from "./contexts/ThemeContext";

export const Counter = () => {
  const { count, onPlusClick, onMinusClick } = useCount();
  const { theme } = useTheme();

  return <div>
    <button onClick={onMinusClick}>-</button>
    <span style={{ color: theme === "light" ? "black" : "white" }}>{count}</span>
    <button onClick={onPlusClick}>+</button>
  </div>;
};


