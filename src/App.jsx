import Navbar from "./components/layout/Navbar.jsx"
import Footer from "./components/layout/Footer.jsx"
import Hero from "./sections/Hero.jsx"
import About from "./sections/About.jsx"
import WhyChooseUs from "./sections/WhyChooseUs.jsx"
import PracticeAreas from "./sections/PracticeAreas.jsx"
import AttorneyProfiles from "./sections/AttorneyProfiles.jsx"
import PopularCases from "./sections/PopularCases.jsx"
import Testimonials from "./sections/Testimonials.jsx"
import Newsletter from "./sections/Newsletter.jsx"
import Blog from "./sections/Blog.jsx"

function App() {
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-cream focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-gold"
        href="#main-content"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <WhyChooseUs />
        <PracticeAreas />
        <AttorneyProfiles />
        <PopularCases />
        <Testimonials />
        <Newsletter />
        <Blog />
      </main>
      <Footer />
    </>
  )
}

export default App
