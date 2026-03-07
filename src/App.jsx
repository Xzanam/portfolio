import { Routes, Route } from 'react-router-dom';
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
  return (
    <main className="max-w-7xl mx-auto relative">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<BlogList />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
      </Routes>
    </main>
  );
};

export default App;
