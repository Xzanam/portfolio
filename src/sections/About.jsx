import { skills, education } from '../constants/index.js';

const About = () => {
  return (
    <section className="c-space my-20" id="about">
      <p className="head-text">About Me</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-8">
        <div className="space-y-6">
          <p className="text-gray-400 text-xl leading-relaxed">
            I am a Computer Engineering graduate from Pulchowk Campus with a strong passion for programming and mathematics. Throughout my academic journey, I&apos;ve worked on various projects ranging from
            deep learning-based biometric systems to 3D graphics applications.
          </p>
          <p className="text-gray-400 text-xl leading-relaxed">
            My expertise spans across full-stack development, machine learning and
            computer graphics.
          </p>
          <p className="text-gray-400 text-xl leading-relaxed">
        Currently, I work as an Associate Software Engineer at Verisk, where I continue to develop my skills
         in enterprise software development with a growing focus on software architecture and the design of scalable, reliable systems.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-white font-semibold text-2xl">Technical Skills</p>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="px-5 py-3 bg-black-300 rounded-lg text-base text-gray-300 border border-gray-700 hover:border-white hover:text-white transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <p className="text-white font-semibold text-2xl mb-6">Education</p>
        <div className="space-y-4">
          {education.map((edu, index) => (
            <div
              key={index}
              className="border-l-2 border-gray-700 pl-6 py-2 hover:border-white transition-colors duration-300"
            >
              <p className="text-white font-semibold text-xl">{edu.degree}</p>
              <p className="text-gray-400 text-lg mt-1">{edu.institution}</p>
              <div className="flex items-center gap-4 mt-2">
                <span className="text-gray-500 text-base">{edu.location}</span>
                <span className="text-gray-600">•</span>
                <span className="text-gray-500 text-base">{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
