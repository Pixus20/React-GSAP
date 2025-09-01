import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollSmoother, ScrollTrigger } from 'gsap/all';
import React from 'react';
import Navbar from './components/Navbar';
import BenefitSection from './section/BenefitSection';
import FlavorSection from './section/FlavorSection';
import HeroSection from './section/HEroSection';
import MessageSection from './section/MessageSection';
import NutritionSection from './section/NutritionSection';



gsap.registerPlugin(ScrollTrigger,ScrollSmoother);

const App = () => {

  useGSAP(()=>{
    ScrollSmoother.create({
      smooth:3,
      effects:true,
    });
  })

  return (
<main>
  <Navbar/>
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <HeroSection/>
        <MessageSection/>
        <FlavorSection/>
        <NutritionSection/>
        <BenefitSection/>
      </div>
    </div>
</main>
  )
}

export default App