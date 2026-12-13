import React from 'react'
import CircuitBackground from './components/ui/CircuitBackground'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HeroSection from './components/sections/HeroSection'
import StorySection from './components/sections/StorySection'
import FeaturesSection from './components/sections/FeaturesSection'
import HowItWorksSection from './components/sections/HowItWorksSection'
import DownloadSection from './components/sections/DownloadSection'

export default function App() {
  return (
    <div className="min-h-screen bg-[#090A0C] text-[#F4F5F7] relative overflow-x-hidden">
      <CircuitBackground />
      <Navbar />
      <main>
        <HeroSection />
        <StorySection />
        <FeaturesSection />
        <HowItWorksSection />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  )
}
