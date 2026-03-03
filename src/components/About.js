import React from 'react';
import AboutHero from '../aboutPages/AboutHero';
import Header from '../pages/Header';
import Footer from '../pages/Footer';
import AboutStory from '../aboutPages/AboutStory';
import AboutValues from '../aboutPages/AboutValues';
import AboutOfferings from '../aboutPages/AboutOfferings';
import AboutPromise from '../aboutPages/AboutPromise';
import AboutCTA from '../aboutPages/AboutCTA';

function About(props) {
    return (
        <div>
            <Header/>
            <AboutHero/>
            <AboutStory/>
            <AboutValues/>
            <AboutCTA/>
            <AboutOfferings/>
            <AboutPromise/>
            <Footer/>
        </div>
    );
}

export default About;