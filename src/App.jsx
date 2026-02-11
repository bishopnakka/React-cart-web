import './App.css';
import { useState } from 'react';
import Cart from './cart/Cart';
import { Routes,Route} from 'react-router-dom';
import Products from './cart/Products';

function App(){
  const[CartItems,setCartItems]=useState([])
   return(
      <>
      <Routes>
      <Route path='/' element={<Products CartItems={CartItems} setCartItems={setCartItems}/>}/>
      <Route path='/cart' element={<Cart items={CartItems} setItems={setCartItems} />} />   
      </Routes>
      </>
   )
}

export default App;
