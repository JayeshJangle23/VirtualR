import { useState } from 'react'
import './App.css'
import { Navbar } from '../src/components/Navbar';
import { HeroSection } from '../src/components/HeroSection';
import { FeatureSection } from '../src/components/FeatureSection';
import { Workflow } from '../src/components/Workflow';
import { Price } from '../src/components/Price';
import { Testimonial } from '../src/components/Testimonial';
import { Footer } from '../src/components/Footer';

function App() {

  return (
    <>
      <Navbar/>
      <div className="max-w-7xl mx-auto pt-20 px-6">
      <HeroSection/>
      <FeatureSection/>
      <Workflow/>
      <Price/>
      <Testimonial/>
      <Footer/>
      </div>
    </>
  )
}

export default App;
