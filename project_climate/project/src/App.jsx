import Navbar from './components/Navbar/Navbar.jsx';
import Hero from './components/Hero/Hero.jsx';
import RiyaIntro from './components/RiyaIntro/RiyaIntro.jsx';
import SubjectsCarousel from './components/SubjectsCarousel/SubjectsCarousel.jsx';
import VideoSection from './components/VideoSection/VideoSection.jsx';
import Mission from './components/Mission/Mission.jsx';
import BackToTop from './components/common/BackToTop/BackToTop.jsx';
import Footer from './components/Footer/Footer.jsx';

/**
 * App composes the single-page homepage.
 * Section order mirrors clidemy.com:
 * hero → meet Riya → the three realms → Shorts Universe → mission → footer.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <RiyaIntro />
        <SubjectsCarousel />
        <VideoSection />
        <Mission />
      </main>
      <BackToTop />
      <Footer />
    </>
  );
}
