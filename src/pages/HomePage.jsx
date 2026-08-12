import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SejarahSection from '../components/sections/SejarahSection';
import VideoSection from '../components/sections/VideoSection';
import PengurusSection from '../components/sections/PengurusSection';
import GaleriSection from '../components/sections/GaleriSection';
import ContactSection from '../components/sections/ContactSection';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SejarahSection limit={4} />
      <VideoSection />
      <PengurusSection limit={4} />
      <GaleriSection limit={6} />
      <ContactSection />
    </>
  );
};

export default HomePage;
