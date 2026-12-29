import {useState} from "react";
import "./Projects.css";
import ProjectCard from "./ProjectCard";

const projectData = [
    {
        id: 1,
        title: "Genrify",
        description: "Collaborated on a full-stack music genre classification prototype that explores the relationship between audio characteristics and musical genres. Integrated an interactive React frontend with a Python-based prediction API, allowing users to adjust audio features and visualize their characteristics through a radar chart.",
        tags: "Big Data Big Impact · Full-Stack Development",
        color: "#999B84",
        technologies: [
            "Python",
            "FastAPI",
            "React",
            "TypeScript",
            "REST APIs",
            "Data Visualization",
            "Vite"
        ],
        impact: null,
        image: null,
        githubLink: null,
        demoLink: null
    },

    {
        id: 2,
        title: "Reminisce",
        description: "Designed a cognitive therapy device for early-stage Alzheimer's, combining spatial memory recall, music, and physical exercise. Developed a physical prototype, website simulation, and mobile UI mockups.",
        tags: "Healthcare · Product Innovation",
        color: "#999B84",
        technologies: ["Arduino", "UI/UX Design", "HTML/CSS/JS", "Product Development"],
        impact: "Conrad Challenge recognition",
        image: null,
        githubLink: null,
        demoLink: "https://reminiscemind.weebly.com/demonstration.html"
    },

    {
        id: 3,
        title: "Digital Notebook App",
        description: "Developed a full-stack digital notebook application to help students organize and edit their notes by chapter, integrating a frontend interface with a database.",
        tags: "Full-Stack Development",
        color: "#DDB7AB",
        technologies: ["React", "JavaScript", "HTML/CSS", "SQL", "Supabase"],
        impact: null,
        image: null,
        githubLink: null,
        demoLink: null
    },

    {
        id: 4,
        title: "Autonomous Racecar",
        description: "Developed autonomous driving functionality using camera and LiDAR sensor data, computer vision algorithms, and PID control to support autonomous navigation.",
        tags: "Robotics · Computer Vision",
        color: "#EFD9D1",
        technologies: ["Python", "OpenCV", "LiDAR", "Ubuntu", "PID Control"],
        impact: null,
        image: null,
        githubLink: null,
        demoLink: null
    }
];

function Projects() {
    const [currentIndex, setCurrentIndex] = useState(0); {/*state is the info React remembers 
        btw renders; when state changes, React automatically updates the relevant parts
        "useState(0) initializes the index to 0 */}

    function nextProject() {
        if (currentIndex === projectData.length - 1) {
            setCurrentIndex(0);
        } else {
            setCurrentIndex(currentIndex + 1);
        }
    }

    function previousProject() {
        if (currentIndex === 0) {
            setCurrentIndex(projectData.length - 1);
        } else {
            setCurrentIndex(currentIndex - 1);
        }
    }

    const currentProject = projectData[currentIndex];

    return (
        <section className = "projects" id = "projects">
            <div className = "projects-header">
                <h2> My Projects. </h2>

                <p className = "project-counter">
                    {currentIndex + 1} / {projectData.length}
                </p>
            </div>

            <p className = "projects-intro">
                A collection of things I've built, explored, and learned from.
            </p>

            <div className = "projects-carousel">
                <button className = "carousel-arrow" onClick = {previousProject} aria-label = "Previous project">
                    &#10094;
                </button>

                <ProjectCard
                    title = {currentProject.title}
                    description = {currentProject.description}
                    tags = {currentProject.tags}
                    color = {currentProject.color}
                    technologies = {currentProject.technologies}
                    impact = {currentProject.impact}
                    image = {currentProject.image}
                    githubLink = {currentProject.githubLink}
                    demoLink = {currentProject.demoLink}
                />

                <button className = "carousel-arrow" onClick = {nextProject} aria-label = "Next project">
                    &#10095;
                </button>
                    {/*onClick is a React event handler, which calls the next project whenever clicked*/}

            </div>

            <div className = "carousel-dots">
                {projectData.map((project, index) => (
                    <button
                        key = {project.id}
                        className = {index === currentIndex ? "dot active" : "dot"}
                        onClick = {() => setCurrentIndex(index)}
                        aria-label = {`View ${project.title}`}
                        aria-current = {index === currentIndex ? "true" : undefined}
                    />
                ))}
            </div>
        </section>
    );
}

export default Projects;