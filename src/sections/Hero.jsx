import { Leva } from 'leva';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useMediaQuery } from 'react-responsive';
import { PerspectiveCamera } from '@react-three/drei';

import Cube from '../components/Cube.jsx';
import Rings from '../components/Rings.jsx';
import ReactLogo from '../components/ReactLogo.jsx';
import Button from '../components/Button.jsx';
import Target from '../components/Target.jsx';
import CanvasLoader from '../components/Loading.jsx';
import HeroCamera from '../components/HeroCamera.jsx';
import { calculateSizes } from '../constants/index.js';
import { HackerRoom } from '../components/HackerRoom.jsx';
import { EarthGlobeHologram } from '../components/EarthGlobe.jsx';
import { styles } from '../styles.js';

import SocialMedia from '../components/SocialMedia.jsx';
const Hero = () => {
  // Use media queries to determine screen size
  const isSmall = useMediaQuery({ maxWidth: 440 });
  const isMobile = useMediaQuery({ maxWidth: 768 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1024 });

  const sizes = calculateSizes(isSmall, isMobile, isTablet);

  return (
<section className="min-h-screen w-full relative flex items-center" id="home">
  <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 sm:px-16">

    {/* LEFT: IMAGE */}
    <div className="flex justify-center lg:justify-start">
      <img
        src="assets/grid1.png"
        alt="Janam Shrestha"
        className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] rounded-2xl shadow-xl object-cover"
      />
    </div>

    {/* RIGHT: TEXT CONTENT */}
    <div className="flex flex-col justify-center gap-4 text-left">
      <p className="hero_tag text-gray_gradient">
        Hi, I'm <br />
        <span className="text-white font-semibold">Janam Shrestha</span>.
      </p>

      <p className="text-gray_gradient small_tag tracking-wide text-sm sm:text-base md:text-lg font-medium">
        Computer Engineer | Software Developer 
      </p>
    </div>

  </div>

  {/* BOTTOM CTA */}
  <div className="absolute bottom-7 left-0 right-0 w-full z-10 px-6 sm:px-16">
    <a href="#me" className="w-fit">
      <Button
        name="Connect with Me"
        isBeam
        containerClass="sm:w-fit w-full sm:min-w-96"
      />
    </a>

    <SocialMedia
      facebookLink="https://www.facebook.com/janam.stha.7"
      githubLink="https://github.com/Xzanam/"
      linkedinLink="https://www.linkedin.com/in/janam-shrestha/"
    />
  </div>
</section>
  );
};

export default Hero;
