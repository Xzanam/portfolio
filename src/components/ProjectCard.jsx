import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectIcons = ['🤖', '📝', '🧩', '📊', '⚡'];

const ProjectCard = ({ title, subtitle, technologies, details, github, deployment, index = 0 }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const closeModal = (e) => {
    if (e.target.classList.contains('modal-overlay')) {
      setIsExiting(true);
      setTimeout(() => {
        setIsModalOpen(false);
        setIsExiting(false);
      }, 300);
    }
  };

  useEffect(() => {
    if (!isModalOpen) {
      setIsExiting(false);
    }
  }, [isModalOpen]);

  return (
    <div className="col-span-1">
      <div
        className="group relative bg-black-200 rounded-2xl p-1 cursor-pointer transition-all duration-500 hover:scale-[1.02]"
        onClick={toggleModal}
      >
        {/* Gradient border effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-[1px] bg-black rounded-xl"></div>

        {/* Card content */}
        <div className="relative bg-black rounded-xl p-6 h-full">
          {/* Top decorative element */}
          <div className="flex justify-between items-start mb-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300">
              {projectIcons[index % projectIcons.length]}
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub className="text-white" />
                </a>
              )}
            </div>
          </div>

          {/* Title and subtitle */}
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-200 transition-colors">{title}</h3>
          <p className="text-gray-400 text-lg mb-4">{subtitle}</p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mt-auto">
            {technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700/50"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Hover glow effect */}
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gray-700/20 rounded-full blur-3xl group-hover:bg-gray-500/30 transition-all duration-500"></div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 modal-overlay"
          onClick={closeModal}
        >
          <div
            className={`bg-black text-white rounded-2xl p-8 w-[90%] max-w-3xl max-h-[80vh] overflow-y-auto shadow-lg relative border border-gray-700
              ${isExiting ? 'animate-modal-exit' : 'animate-modal-enter'}`}
          >
            <h2 className="text-2xl font-bold mb-2">{title}</h2>
            <p className="text-gray-400 mb-4">{subtitle}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-black-300 rounded-full text-xs text-gray-300 border border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mb-6 text-gray-300 whitespace-pre-line">{details}</div>

            <div className="flex gap-4">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>
              )}
              {deployment && (
                <a
                  href={deployment}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FaExternalLinkAlt />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-300 text-2xl"
              onClick={() => {
                setIsExiting(true);
                setTimeout(() => setIsModalOpen(false), 300);
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
