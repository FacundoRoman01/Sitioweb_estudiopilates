import ClassTypes from '../components/ClassTypes.jsx'
import ClassSchedule from '../components/ClassSchedule.jsx'
import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import HeroGallery from '../components/HeroGallery.jsx'
import Instructors from '../components/Instructors.jsx'
import SectionSeparator from '../components/SectionSeparator.jsx'
import Plans from '../components/Plans.jsx'


const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <HeroGallery />
      <SectionSeparator />
      <Instructors />
      <SectionSeparator />
      <ClassTypes />
      <SectionSeparator />
      <ClassSchedule />
      <SectionSeparator />
      <Plans />
      <SectionSeparator />

    </div>
  )
}

export default Home