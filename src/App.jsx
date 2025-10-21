import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Main from './Component/Main';
import About from './Component/About';
import Contact from './Component/Contact';
import Login from './Component/Login';
import Signup from './Component/Signup';
import Customize from './Component/Customize';
import Cart from './Component/Cart';
import Products from './Component/Products';
import Save from './Component/Save';
import SavedItems from './Component/SavedItems';
import SharedProduct from './Component/SharedProduct';
import OrderSuccess from './Component/OrderSuccess';
import Nav from './Component/Nav';
import { CartProvider } from './Component/CartProvider';


function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/customize' element={<Customize />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/products' element={<Products />} />
          <Route path='/save' element={<Save />} />
          <Route path='/saved-items' element={<SavedItems />} />
          <Route path="/shared/:id" element={<SharedProduct />} />
          <Route path="/orderSuccess" element={<OrderSuccess/>} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
