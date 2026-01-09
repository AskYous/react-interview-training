import { useContext } from 'react';
import { CountContext } from './App';

export interface CounterProps {
  onPlusClick: VoidFunction;
  onMinusClick: VoidFunction;
}
export const Counter = ({ onPlusClick, onMinusClick }: CounterProps) => {
  const count = useContext(CountContext);
  return <div>
    <button onClick={onMinusClick}>-</button>
    <span>{count}</span>
    <button onClick={onPlusClick}>+</button>
  </div>;
};

