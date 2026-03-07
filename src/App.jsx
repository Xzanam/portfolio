import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import BlogList from './sections/BlogList.jsx';
import BlogPost from './sections/BlogPost.jsx';
import Footer from './sections/Footer.jsx';
import Navbar from './sections/Navbar.jsx';

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Footer />
    </>
  );
};

const App = () => {
  const location = useLocation();
  const showNav = !location.pathname.startsWith('/blog/');

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <main className="max-w-7xl mx-auto relative">
      {showNav && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </main>
  );
};

export default App;
