import React from 'react';
import Header from '../pages/Header';
import CartPage from '../Cart/CartPage';
import Footer from '../pages/Footer';

function Cart(props) {
    return (
        <div>
            <Header/>
            <CartPage/>
            <Footer/>
        </div>
    );
}

export default Cart;