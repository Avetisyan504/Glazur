import React from 'react';
import ProductsPage from '../Products/ProductsPage';
import Header from '../pages/Header';
import Footer from '../pages/Footer';

function Products(props) {
    return (
        <div>
            <Header/>
            <ProductsPage/>
            <Footer/>
        </div>
    );
}

export default Products;