import React from 'react';
import HeroSection from './components/Hero-Section'; 
import Feature from './components/Feature';
import AboutUsComponent from './components/AboutUs';

function Home() {
  return (
    <>
      <HeroSection />
      <Feature />
      <AboutUsComponent />
    </>
  );
}

export default Home;