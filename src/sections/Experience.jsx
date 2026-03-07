import { experience } from '../constants/index.js';
import { FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  return (
    <section className="c-space my-20" id="experience">
      <p className="head-text">Experience</p>

      <div className="relative mt-12">
        {/* Vertical Line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gray-700 transform sm:-translate-x-1/2"></div>

        <div className="space-y-12">
          {experience.map((exp, index) => (
            <div
              key={index}
              className={`relative flex flex-col sm:flex-row ${
                index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              } items-start sm:items-start gap-4 sm:gap-8`}
            >
              {/* Dot on timeline */}
              <div className="absolute left-4 sm:left-1/2 w-4 h-4 bg-white rounded-full transform -translate-x-1/2 z-10 border-4 border-black"></div>

              {/* Content - Left side */}
              <div className={`ml-12 sm:ml-0 sm:w-1/2 ${index % 2 === 0 ? 'sm:pr-12' : 'sm:pl-12'}`}>
                <div className="bg-black-200 rounded-xl p-6 border border-gray-800 hover:border-gray-600 transition-colors duration-300">
                  <div className="mb-3">
                    <h3 className="text-white font-semibold text-xl">{exp.role}</h3>
                    <p className="text-gray-400 text-lg mt-1">{exp.company}</p>
                  </div>

                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1 text-gray-500 text-base">
                      <FaMapMarkerAlt className="text-xs" />
                      <span>{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="text-gray-400 text-base flex items-start gap-2">
                        <span className="text-white mt-1">•</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Date - Right side */}
              <div
                className={`hidden sm:flex sm:w-1/2 ${index % 2 === 0 ? 'sm:pl-12 sm:justify-start' : 'sm:pr-12 sm:justify-end'} items-start`}
              >
                <span className="text-gray-500 text-lg whitespace-nowrap">{exp.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
