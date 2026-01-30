export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors?: string;
  conference: string;
  year: number;
  link?: string;
  abstract?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

// Portfolio Data - Resume Featured Projects
export const projects: Project[] = [
  {
    id: "1",
    title: "Vision 2.0 – Smart Glasses for Real-time Object Detection",
    description: "Research prototype for real-time object detection smart glasses. Trained and evaluated detection models with systematic experiments measuring robustness across diverse conditions. Implemented comprehensive evaluation scripts for precision/recall, mAP, latency, and failure-case analysis.",
    image: "/projects/vision-2.jpg",
    tags: ["Computer Vision", "Object Detection", "PyTorch", "Research", "Benchmarking", "mAP"],
    github: "#",
    featured: true,
  },
  {
    id: "2",
    title: "Advanced Road Sign Detection & Violation Monitoring",
    description: "YOLO-based detection system with systematic comparative studies across architectures and augmentations. Created reproducible evaluation pipelines with statistical comparisons and comprehensive experiment tracking for traffic monitoring applications.",
    image: "/projects/road-sign.jpg",
    tags: ["YOLO", "Deep Learning", "PyTorch", "Computer Vision", "Model Evaluation", "Traffic AI"],
    github: "#",
    featured: true,
  },
  {
    id: "3",
    title: "Patient Waiting Time Prediction",
    description: "ML-based prediction system with parameter estimation and model-fitting utilities. Applied curve-fitting and optimization techniques with rigorous validation, cross-validation, and comprehensive error analysis for healthcare applications.",
    image: "/projects/patient-prediction.jpg",
    tags: ["Machine Learning", "scikit-learn", "Optimization", "Python", "Data Analysis", "Healthcare"],
    github: "#",
    featured: true,
  },
  {
    id: "4",
    title: "PaperClip – Research Assistant Tool",
    description: "Backend pipeline system for automated data extraction and structured experiment logging. Designed to support reproducible research with comprehensive data management and experiment tracking capabilities.",
    image: "/projects/paperclip.jpg",
    tags: ["Python", "Data Pipeline", "Research Tools", "Automation", "Backend"],
    github: "#",
    featured: true,
  },
  {
    id: "5",
    title: "CityPoints",
    description: "Location intelligence platform with interactive mapping and spatial data visualization for point-of-interest management.",
    image: "/projects/citypoints.jpg",
    tags: ["TypeScript", "React", "GIS", "Mapping"],
    github: "https://github.com/Manavpatel06/CityPoints",
    featured: false,
  },
  {
    id: "6",
    title: "IndySafe",
    description: "Community safety platform with real-time incident reporting and geolocation-based alert systems.",
    image: "/projects/indysafe.jpg",
    tags: ["TypeScript", "React", "Geolocation"],
    github: "https://github.com/Manavpatel06/IndySafe",
    featured: false,
  },
];

export const publications: Publication[] = [
  {
    id: "1",
    title: "Smart Glasses for Visually Impaired Individuals",
    authors: "Manav Patel, et al.",
    conference: "Patent Application No. 202541000874",
    year: 2025,
    abstract: "Patent application for smart glasses technology designed to assist visually impaired individuals with real-time object detection and navigation support.",
    link: "#",
  },
  {
    id: "2",
    title: "Sustainable Camera-Based Support for Visually Impaired People",
    authors: "Manav Patel, et al.",
    conference: "IKSEA'24 (Accepted)",
    year: 2024,
    abstract: "Research on sustainable camera-based assistive technology for visually impaired individuals using computer vision and deep learning techniques.",
    link: "#",
  },
  {
    id: "3",
    title: "Advanced Road Sign Detection and Traffic Violation Monitoring",
    authors: "Manav Patel, et al.",
    conference: "ICIET'25 (Accepted)",
    year: 2025,
    abstract: "Systematic study on YOLO-based road sign detection with comparative analysis across architectures and augmentations for traffic monitoring systems.",
    link: "#",
  },
  {
    id: "4",
    title: "Patient Waiting Prediction using Optimized Machine Learning Algorithms",
    authors: "Manav Patel, et al.",
    conference: "ICIET'25 (Accepted)",
    year: 2025,
    abstract: "ML-based prediction system with parameter estimation and optimization techniques for healthcare waiting time prediction with rigorous validation.",
    link: "#",
  },
];

export const experience: Experience[] = [
  {
    id: "1",
    company: "Advanced Academic Center",
    position: "Student Researcher & Mentor",
    period: "Mar 2023 – June 2025",
    description: [
      "Guided student projects on ML model training, evaluation metrics, and reproducible experiment design",
      "Led dataset collection, annotation standards, and pipeline creation for multiple vision/ML projects",
      "Reviewed scientific write-ups and helped prepare code and data for publication and benchmarking",
    ],
    skills: ["PyTorch", "TensorFlow", "Research", "Mentoring", "Dataset Design"],
  },
  {
    id: "2",
    company: "Oasis InfoByte",
    position: "Python Developer Intern",
    period: "May 2024 - June 2024",
    description: [
      "Built and maintained Python modules for data pipelines, model evaluation, and automated testing",
      "Implemented validation and unit-test suites to ensure correctness of ML preprocessing and inference code",
      "Collaborated in code reviews and reproducible experiment documentation",
    ],
    skills: ["Python", "Testing", "Data Pipelines", "ML Engineering"],
  },
];

export const skills: Skill[] = [
  {
    category: "Programming & ML",
    items: ["Python", "PyTorch", "TensorFlow", "NumPy", "SciPy", "scikit-learn"],
  },
  {
    category: "Computer Vision & AI",
    items: ["OpenCV", "YOLO", "Object Detection", "Model Evaluation", "Deep Learning"],
  },
  {
    category: "Data & Research",
    items: ["Dataset Design", "Annotation", "Cross-validation", "Statistical Analysis", "Benchmarking"],
  },
  {
    category: "Math & Optimization",
    items: ["Linear Algebra", "Probability", "Optimization", "Parameter Estimation", "Numerical Methods"],
  },
  {
    category: "Tools & Platforms",
    items: ["Git/GitHub", "Docker", "Experiment Tracking", "Reproducible Research"],
  },
  {
    category: "Web Development",
    items: ["TypeScript", "React", "Next.js", "Node.js", "REST APIs"],
  },
];

export const education = [
  {
    id: "1",
    degree: "Master of Science – Computer Science",
    institution: "Arizona State University",
    location: "Tempe, USA",
    year: "Aug 2025 – Present",
    details: "Focus: Machine Learning, Computer Vision, and AI",
  },
  {
    id: "2",
    degree: "Bachelor of Technology – Computer Science and Engineering",
    institution: "Gokaraju Rangaraju Institute of Engineering and Technology",
    location: "Hyderabad, India",
    year: "Nov 2021 – June 2025",
    details: "Research in Computer Vision and Machine Learning",
  },
];

export const socialLinks = {
  github: "https://github.com/Manavpatel06",
  linkedin: "https://www.linkedin.com/in/manav-patel-864629229/",
  email: "manavpatel0606@gmail.com",
  twitter: "https://twitter.com/",
};
