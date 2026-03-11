import React from "react";
import "./styles/Project.scss";
import { GitHub, Launch } from "@mui/icons-material";

const Projects = () => {
  const projectData = [
    {
      title: "Automated Crypto Trading Dashboard",
      description:
        "Built a Python-based dashboard using Binance API, Streamlit, and Plotly to automate intraday data updates,calculate technical indicators, and visualize real-time trading insights",
      tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Plotly", "Streamlit", "Binance API", "Power BI", "SQL"],
      github: "#",
      demo: "#",
    },
    {
      title: "Loan Default Prediction",
      description:
        "Developed a Loan Default Prediction Model using machine learning algorithms (Logistic Regression, RandomForest, XGBoost) to identify high-risk borrowers with improved accuracy. Performed data preprocessing and feature engineering to enhance model performance and reduce false positives in default classification",
      tech: ["Python", "Machine Learning", "Pandas", "Scikit-Learn", "Numpy", "Matplotlib"],
      github: "#",
      demo: "#",
    },
    {
      title: "Wanderlyst - AI Trip Planner",
      description:
        "Designed and developed a full-stack travel planning application using HTML, JavaScript, Bootstrap, and Java Spring Boot. Integrated Gemini API to generate dynamic day-wise itineraries based on user budget and preferences.",
      tech: ["React", "Java", "Gemini API", "MySQL", "RESTful services", "Springboot"],
      github: "#",
      demo: "#",
    },
    // {
    //   title: "URL Shortener Service",
    //   description:
    //     "Designed and implemented a URL shortener backend using hashing and database indexing to ensure efficient lookup and redirection with optimized time complexity.",
    //   tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
    //   github: "#",
    //   demo: "#",
    // },
    {
      title: "Airbnb Clone",
      description:
        "Developed a responsive Airbnb clone focusing on front-end development and dynamic UI components.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "#",
      demo: "#",
    }
  ];

  return (
    <div className="projects-main">
      <div className="projects-title">
        <h1>Projects</h1>
      </div>

      <div className="projects-grid">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                <GitHub /> Code
              </a>
              <a href={project.demo} target="_blank" rel="noreferrer">
                <Launch /> Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;