export const navLinks = [
  {
    id: 1,
    name: 'Home',
    href: '#home',
  },
  {
    id: 2,
    name: 'About',
    href: '#about',
  },
  {
    id: 3,
    name: 'Experience',
    href: '#experience',
  },
  {
    id: 4,
    name: 'Projects',
    href: '#projects',
  },
  {
    id: 5,
    name: 'Blog',
    href: '#blog',
  },
];

export const education = [
  {
    degree: 'Bachelors in Computer Engineering',
    institution: 'Pulchowk Campus, Institute of Engineering',
    location: 'Chakupat, Lalitpur',
    year: '2021 - 2025',
    description: '',
  },
  {
    degree: 'Higher Secondary',
    institution: 'SOS Hermann Gmeiner School',
    location: 'Sanothimi, Bhaktapur',
    year: '2018 - 2020',
    description: '',
  },
  {
    degree: 'Secondary',
    institution: 'Vinayak Shiksha Niketan English School',
    location: 'Thimi, Bhaktapur',
    year: '2017',
    description: '',
  },
];

export const experience = [
  {
    id: 1,
    company: 'Verisk',
    role: 'Associate Software Engineer',
    location: 'Lalitpur, Nepal',
    date: 'Nov 2025 - Present',
    description: [
      'Working as a full-stack software engineer developing enterprise applications',
      'Collaborating with cross-functional teams to deliver high-quality software solutions',
      'Implementing best practices in software development and code quality',
    ],
  },
  {
    id: 2,
    company: 'Verisk Analytics',
    role: 'Trainee',
    location: 'Lalitpur, Nepal',
    date: 'Apr 2025 - Oct 2025',
    description: [
      'Completed a structured trainee program focused on core software engineering principles and best practices',
      'Gained hands-on experience in full-stack development using Asp.Net and Angular',
      'Worked on real-world projects, contributing to the design, implementation and testing of enterprise applications',
      'Gained foundational knowledge of cloud computing by completing AWS training courses',
    ],
  },
  {
    id: 3,
    company: 'FuseMachines Nepal',
    role: 'AI Fellow',
    location: 'Kathmandu, Nepal',
    date: 'Jun 2024 - Oct 2024',
    description: [
      'Selected for a highly competitive 6-month AI fellowship at FuseMachines Nepal',
      'Collaborated with peers and mentors on AI projects aimed at solving industry-relevant challenges',
      'Worked on MCQ Generation Using Natural Language Processing',
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Iris Recognition System',
    subtitle: 'Using Siamese Neural Network',
    description: 'A biometric authentication system based on iris patterns using deep learning.',
    technologies: ['Python', 'TensorFlow', 'OpenCV'],
    details: `Implemented a biometric authentication system based on iris patterns using Siamese Neural Networks.

• Worked with OpenCV for image processing tasks including iris segmentation, normalization and feature extraction.
• Implemented Triplet Loss and Contrastive Loss functions for similarity-based embedding learning.
• Created a verification system that compares two iris images to determine if they belong to the same person.`,
    github: 'https://github.com/Xzanam/iris-recognition',
    deployment: null,
  },
  {
    id: 2,
    title: 'Automatic MCQ Generation',
    subtitle: 'Using NLP and T5 Model',
    description: 'AI-powered system that automatically generates multiple-choice questions from text passages.',
    technologies: ['Python', 'PyTorch', 'HuggingFace', 'spaCy', 'SQuAD'],
    details: `Fine-tuned a T5-base model for automatic question generation, leveraging Low-Rank Adaptation (LoRA) for efficient fine-tuning.

• Implemented Named Entity Recognition (NER) using spaCy to identify key answer phrases from text passages.
• Generated contextually appropriate distractors for multiple-choice questions using GloVe embeddings and WordNet similarity.
• Built a complete pipeline from text input to formatted MCQ output.`,
    github: 'https://github.com/Xzanam/mcq-generation',
    deployment: null,
  },
  {
    id: 3,
    title: 'Labyrinth',
    subtitle: '3D Maze Solving Game',
    description: 'A 3D maze-solving game implemented in C++ using OpenGL.',
    technologies: ['C++', 'OpenGL', 'GLFW', 'GLEW', 'CMake'],
    details: `A 3D maze-solving game implemented in C++ using OpenGL.

• Utilized OOP principles to ensure modularity of core components including player movement, camera dynamics, shaders, maze generation, and collision detection.
• Implemented 3D graphics and shaders for realistic environments using OpenGL.
• Created procedural maze generation algorithms for endless gameplay.`,
    github: 'https://github.com/Xzanam/labyrinth',
    deployment: null,
  },
  {
    id: 4,
    title: 'Graphisque',
    subtitle: '3D Graph Plotting Tool',
    description: 'A 3D graph plotting tool designed to render mathematical curves and surfaces.',
    technologies: ['C++', 'OpenGL', 'GLFW', 'GLAD', 'CMake'],
    details: `A 3D graph plotting tool for rendering mathematical curves and surfaces.

• Applied object-oriented design for modular handling of axes, curves, and camera systems.
• Efficiently managed vertex buffers and surface rendering for complex mathematical functions.
• Implemented RAII principles to ensure safe and efficient resource management.`,
    github: 'https://github.com/Xzanam/graphisque',
    deployment: null,
  },
  {
    id: 5,
    title: 'PhysicsEngine',
    subtitle: 'Custom Physics Simulation',
    description: 'A custom physics engine built from scratch using C++ and OpenGL.',
    technologies: ['C++', 'OpenGL'],
    details: `Built a custom physics engine for 3D simulations.

• Implemented core physics concepts including collision detection, rigid body dynamics, and force simulation.
• Created rendering pipelines integrated with OpenGL for visualization.
• Optimized for real-time performance.`,
    github: 'https://github.com/Xzanam/physics-engine',
    deployment: null,
  },
];

export const skills = [
  'JavaScript',
  'React',
  'Python',
  'C++',
  'TensorFlow',
  'PyTorch',
  'OpenCV',
  'ASP.NET',
  'Angular',
  'AWS',
  'SQL',
  'Git',
];
