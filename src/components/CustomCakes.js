import React from 'react';
import Header from '../pages/Header';
import Footer from '../pages/Footer';
import CustomCakesPage from '../custom/CustomCakes';


function CustomCakes(props) {
    return (
        <div>
            <Header/>
            <CustomCakesPage/>
            <Footer/>
        </div>
    );
}

export default CustomCakes;