// Mock data for Kartavya Raikwar's ML Portfolio

export const personalInfo = {
  name: "Kartavya Raikwar",
  location: "Bhopal, Madhya Pradesh, India",
  title: "Machine Learning & Python Developer",
  headline: "Building Real-World AI with Python & Machine Learning",
  subtitle: "ML Intern | Streamlit App Builder | Data Science Enthusiast",
  bio: "Python & Machine Learning student who enjoys building real-world AI projects and converting ideas into working web applications. I believe in learning by building, making mistakes, and improving step by step. My focus is on building practical ML solutions and deploying them as real web applications, not just notebooks.",
  email: "kartvayaraikwar@gmail.com",
  phone: "7581862317",
  linkedin: "https://www.linkedin.com/in/kartavya26",
  github: "https://github.com/Kartvaya2008",
  twitter: "https://x.com/Kartvaya_",
  resumeUrl: "#" // Will be updated with actual resume
};

export const stats = [
  { label: "Live ML Apps", value: "2+" },
  { label: "Projects Built", value: "5+" },
  { label: "Certifications", value: "5" },
  { label: "Experience", value: "1+ Year" }
];

export const skills = [
  { name: "Python", category: "Programming" },
  { name: "Machine Learning", category: "AI/ML" },
  { name: "Data Science", category: "AI/ML" },
  { name: "Streamlit", category: "Frameworks" },
  { name: "pandas", category: "Libraries" },
  { name: "NumPy", category: "Libraries" },
  { name: "scikit-learn", category: "Libraries" },
  { name: "GitHub", category: "Tools" },
  { name: "Data Preprocessing", category: "Skills" },
  { name: "Model Training", category: "Skills" },
  { name: "Model Evaluation", category: "Skills" },
  { name: "Web Deployment", category: "Skills" }
];

export const experience = [
  {
    id: 1,
    role: "Machine Learning Engineer",
    company: "SmartBridge Indonesia",
    type: "Virtual Internship",
    duration: "November 2025 - January 2026",
    location: "Remote",
    description: "Worked on an end-to-end Machine Learning internship project – AnemiaSense. Built a Streamlit-based web application for early anemia prediction. Performed data preprocessing, model training, and evaluation using Python. Deployed the application for real-time user input and prediction.",
    achievements: [
      "Built AnemiaSense - a live ML web application",
      "Implemented end-to-end ML pipeline from data to deployment",
      "Achieved accurate prediction model for anemia detection"
    ]
  },
  {
    id: 2,
    role: "Machine Learning Project Developer",
    company: "Personal Projects",
    type: "Self-Learning",
    duration: "2025 - Present",
    location: "Bhopal, Madhya Pradesh, India",
    description: "Built end-to-end machine learning web applications using Python. Worked on data preprocessing, model training, and evaluation. Implemented ML models for healthcare-related prediction projects.",
    achievements: [
      "Developed 2+ live ML web applications",
      "Focused on healthcare AI solutions",
      "Gained hands-on experience with real-world datasets"
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Anemia Prediction System",
    description: "A Streamlit-based web application for early anemia prediction using machine learning. Features real-time user input and prediction with a clean, intuitive interface.",
    image: "https://images.unsplash.com/photo-1557562645-4eee56b29bc1",
    technologies: ["Python", "Streamlit", "scikit-learn", "pandas", "NumPy"],
    liveUrl: "https://anemiscan26.streamlit.app",
    githubUrl: "#", // Will be updated
    featured: true,
    category: "Healthcare AI"
  },
  {
    id: 2,
    title: "Diabetes Risk Prediction App",
    description: "Machine learning application to predict diabetes risk based on patient health metrics. Implements advanced ML algorithms for accurate risk assessment.",
    image: "https://images.pexels.com/photos/17483874/pexels-photo-17483874.png",
    technologies: ["Python", "Machine Learning", "Streamlit", "Data Science"],
    liveUrl: "#", // Will be updated
    githubUrl: "#", // Will be updated
    featured: true,
    category: "Healthcare AI"
  },
  {
    id: 3,
    title: "JARVIS Voice Assistant",
    description: "An AI-powered voice assistant inspired by JARVIS. Features voice recognition, natural language processing, and automation capabilities.",
    image: "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf",
    technologies: ["Python", "AI", "NLP", "Speech Recognition"],
    liveUrl: "#",
    githubUrl: "#", // Will be updated
    featured: true,
    category: "AI Assistant"
  },
  {
    id: 4,
    title: "ML Projects Collection",
    description: "A comprehensive collection of machine learning projects covering various domains including classification, regression, and data analysis.",
    image: "https://images.pexels.com/photos/17483907/pexels-photo-17483907.png",
    technologies: ["Python", "scikit-learn", "pandas", "Data Visualization"],
    liveUrl: "#",
    githubUrl: "#", // Will be updated
    featured: false,
    category: "Machine Learning"
  }
];

export const certifications = [
  {
    id: 1,
    title: "Getting Started with Artificial Intelligence",
    issuer: "Online Platform",
    date: "2025",
    credentialUrl: "#"
  },
  {
    id: 2,
    title: "Large Language Model Basics",
    issuer: "Online Platform",
    date: "2025",
    credentialUrl: "#"
  },
  {
    id: 3,
    title: "Virtual Internship – Machine Learning Engineer",
    issuer: "SmartBridge Indonesia",
    date: "2026",
    credentialUrl: "#"
  },
  {
    id: 4,
    title: "Introduction to Artificial Intelligence",
    issuer: "Online Platform",
    date: "2025",
    credentialUrl: "#"
  },
  {
    id: 5,
    title: "Getting Started with Artificial Intelligence",
    issuer: "Online Platform",
    date: "2025",
    credentialUrl: "#"
  }
];

export const education = {
  institution: "LNCT Group of Colleges",
  degree: "Diploma of Education",
  field: "Computer Science Engineering",
  duration: "August 2025 - 2028",
  location: "Bhopal, Madhya Pradesh, India"
};
