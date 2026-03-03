import React from 'react';
import Header from '../pages/Header';
import Footer from '../pages/Footer';
import CheckoutPage from '../checkout/CheckoutPage';

function Checkout(props) {
    return (
        <div>
            <Header/>
            <CheckoutPage/>
            <Footer/>
        </div>
    );
}

export default Checkout;