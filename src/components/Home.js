import React from 'react';
import Header from '../pages/Header';
import Hero from '../pages/Hero';
import Categories from '../pages/Categories';
import BestSellers from '../pages/BestSellers';
import HowItWorks from '../pages/HowItWorks';
import CustomCakeBanner from '../pages/CustomCakeBanner';
import WhyGlazur from '../pages/WhyGlazur';
// import Testimonials from '../pages/Testimonials';
import InstagramGallery from '../pages/InstagramGallery';
import Footer from '../pages/Footer';

function Home(props) {
    return (
        <div>
            <Header/>
            <Hero/>
            <Categories/>
            <BestSellers/>
            <HowItWorks/>
            <CustomCakeBanner/>
            <WhyGlazur/>
            {/* <Testimonials/> */}
            <InstagramGallery/>
            <Footer/>
        </div>
    );
}

export default Home;