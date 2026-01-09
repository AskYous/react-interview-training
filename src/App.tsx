import { createContext, useState } from 'react'
import './App.css'
import { Counter } from './Counter';

export const CountContext = createContext(0);

function App() {

  const [count, setCount] = useState(0);

  return <CountContext value={count}>
    <Counter
      onMinusClick={() => setCount(count - 1)}
      onPlusClick={() => setCount(count + 1)} />
  </CountContext>;
}



export default App;
