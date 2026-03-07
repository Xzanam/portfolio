import SocialMedia from '../components/SocialMedia.jsx';

const Hero = () => {
  return (
    <section className="min-h-screen w-full relative flex items-center" id="home">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 px-6 sm:px-16">
        <div className="flex justify-center lg:justify-start">
          <img
            src="assets/grid1.png"
            alt="Janam Shrestha"
            className="w-[260px] sm:w-[320px] md:w-[380px] lg:w-[420px] rounded-2xl shadow-xl object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-4 text-center">
          <p className="hero_tag text-gray_gradient">
            <span className="hero_hi">Hi, I&apos;m </span>
            <br />
            <span className="text-white font-semibold">Janam Shrestha</span>.
          </p>

          <p className="text-gray_gradient small_tag tracking-wide text-sm sm:text-base md:text-lg font-medium">
            Computer Engineer | Software Developer
          </p>

          <p className="text-gray_gradient text-sm mt-2 max-w-md tracking-wide mx-auto">
            A passionate developer specializing in building innovative solutions with cutting-edge technologies.
            Currently focused on AI/ML and full-stack development.
          </p>

          <div className="mt-4">
            <SocialMedia
              facebookLink="https://www.facebook.com/janam.stha.7"
              githubLink="https://github.com/Xzanam/"
              linkedinLink="https://www.linkedin.com/in/janam-shrestha/"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
