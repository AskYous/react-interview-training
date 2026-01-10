import { useReducer, useState } from 'react';
import './App.css'
import { Tasks } from './Tasks';
import { useImmerReducer } from 'use-immer';

interface CartItem {
  id: number | string;
  name: string;
  price: number;
  quantity: number;
}

type AddAction = { type: "add", product: CartItem }
type DeleteAction = { type: "delete", product: CartItem }
type QuantityUpdateAction = { type: "quantity_updated", id: CartItem['id'], quantity: number }
type Action = AddAction | DeleteAction | QuantityUpdateAction;

const initialShoppingCart: CartItem[] = [
  { id: 0, quantity: 1, name: "Keyboard", price: 10 },
  { id: 1, quantity: 3, name: "4gb RAM", price: 25 },
  { id: 2, quantity: 1, name: "Screen", price: 300 },
]

const cartReducer = (cart: CartItem[], action: Action) => {
  switch (action.type) {
    case "add": {
      const existingProduct = cart.find(p => p.id === action.product.id);
      if (existingProduct) existingProduct.quantity++;
      else cart.push(action.product);
      break;
    } case "delete": {
      return cart.filter(p => p.id !== action.product.id)
    } case "quantity_updated": {
      if (action.quantity <= 0) return cart.filter(p => p.id !== action.id);
      const product = cart.find(p => p.id === action.id);
      if (product) product.quantity = action.quantity;
      break;
    } default: {
      throw new Error("Unknown action type");
    }
  }
}

const ShoppingCart = () => {
  const [cartItems, dispatch] = useImmerReducer(cartReducer, initialShoppingCart)
  return <div>
    <h1>Shopping Cart ({cartItems.length})</h1>
    <hr />
    {cartItems.map(product => <div key={product.id} style={{ display: "flex", gap: "1rem", justifyContent: "space-between" }}>
      <div>{product.name}</div>
      <input type="number" value={product.quantity} onChange={(e) => dispatch({
        type: "quantity_updated",
        id: product.id,
        quantity: Number(e.target.value)
      })} />
      <div>${product.price * product.quantity}</div>
      <button onClick={() => dispatch({ type: "delete", product })}>Delete</button>
    </div>)
    }
  </div >;
}

export function App() {
  return <div>
    <ShoppingCart />
  </div>
}
export default App;
