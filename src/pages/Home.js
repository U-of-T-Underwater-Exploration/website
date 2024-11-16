import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/HomeSections/Hero';
import Partners from '../components/HomeSections/Partners';
import Mission from '../components/HomeSections/Mission';
import WhatWeDo from '../components/HomeSections/WhatWeDo';

const Home = () => (
  <div className="relative min-h-screen overflow-hidden">
    {/* Header */}
    <Header />

    {/* Sections */}
    <Hero />
    <Partners />
    <Mission />
    <WhatWeDo />

    {/* Footer */}
    <Footer />
  </div>
);

export default Home;
