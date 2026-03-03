import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import ScrollToTop from "./components/ScrollToTop";
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Products from './components/Products';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import CustomCakes from './components/CustomCakes';
import TermsPage from './Terms/Terms';
import PrivacyPolicy from './privacy/PrivacyPolicy';
import DeliveryPayment from './privacy/DeliveryPayment';





function App(props) {
  return (
    <BrowserRouter>
    {/* <ScrollToTop/> */}
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/checkout' element={<Checkout/>}/>
          <Route path='/custom-cakes' element={<CustomCakes/>}/>
          <Route path='/terms' element={<TermsPage/>}/>
          <Route path='/privacy' element={<PrivacyPolicy/>}/>
          <Route path='/delivery-payment' element={<DeliveryPayment/>}/>
        </Routes>
    </BrowserRouter>
  );
}

export default App;