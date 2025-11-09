import ClassTypes from '../components/ClassTypes.jsx'
import ClassSchedule from '../components/ClassSchedule.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import HeroGallery from '../components/HeroGallery.jsx'
import Instructors from '../components/Instructors.jsx'
import SectionSeparator from '../components/SectionSeparator.jsx'
import Plans from '../components/Plans.jsx'
import InfiniteCarousel from '../components/InfiniteCarousel.jsx'
import OurStudio from '../components/OurStudio.jsx'
import AboutLocation from '../components/AboutLocation.jsx'
import FAQ from '../components/FAQ.jsx'
import Footer from '../components/Footer.jsx'


const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <HeroGallery />
      <SectionSeparator />
      
      <div id="instructors">
        <Instructors />
      </div>
      <SectionSeparator />
      
      <div id="classes">
        <ClassTypes />
      </div>
      <SectionSeparator />
      
      <div id="schedule">
        <ClassSchedule />
      </div>
      <SectionSeparator />
      
      <div id="pricing">
        <Plans />
      </div>
      <SectionSeparator />
      
      <div id="studio">
        <OurStudio />
        <InfiniteCarousel />
      </div>
      <SectionSeparator />
      
      <div id="location">
        <AboutLocation />
      </div>
      <SectionSeparator />
      
      <div id="faq">
        <FAQ />
      </div>
      
      <Footer />
    </div>
  )
}

export default Home