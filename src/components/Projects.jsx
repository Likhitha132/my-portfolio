import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./Projects.css";
import ProjectCard from "./ProjectCard";

const projectData = [
    {
        id: 4,
        title: "Genrify",
        description: "Collaborated on a full-stack music genre classification prototype that explores the relationship between audio characteristics and musical genres. Integrated an interactive React frontend with a Python-based prediction API, allowing users to adjust audio features and visualize their characteristics through a radar chart.",
        tags: "Big Data Big Impact · Full-Stack Development",
        color: "#242D49",
        technologies: ["Python", "FastAPI", "React", "TypeScript", "REST APIs", "Data Visualization", "Vite"],
        impact: null,
        image: null,
        githubLink: "https://github.com/Aishi25/genrify",
        demoLink: null
    },

    {
        id: 1,
        title: "Reminisce",
        description: "Designed a cognitive therapy device for early-stage Alzheimer's, combining spatial memory recall, music, and physical exercise. Developed a physical prototype, website simulation, and mobile UI mockups.",
        tags: "Healthcare · Product Innovation",
        color: "#292440",
        technologies: ["Arduino", "UI/UX Design", "Prototyping", "Product Development"],
        impact: "Conrad Challenge recognition",
        image: null,
        githubLink: null,
        demoLink: null
    },

    {
        id: 2,
        title: "Digital Notebook App",
        description: "Developed a full-stack digital notebook application to help students organize and edit their notes by chapter, integrating a frontend interface with a database.",
        tags: "Full-Stack Development",
        color: "#1D3047",
        technologies: ["React", "JavaScript", "HTML/CSS", "SQL", "Supabase"],
        impact: null,
        image: null,
        githubLink: null,
        demoLink: null
    },

    {
        id: 3,
        title: "Autonomous Racecar",
        description: "Developed autonomous driving functionality using camera and LiDAR sensor data, computer vision algorithms, and PID control to support autonomous navigation.",
        tags: "Robotics · Computer Vision",
        color: "#25283D",
        technologies: ["Python", "OpenCV", "LiDAR", "Ubuntu", "PID Control"],
        impact: null,
        image: null,
        githubLink: null,
        demoLink: null
    }
];

function Projects () {
    const [currentIndex, setCurrentIndex] = useState(0);
    const carouselRef = useRef(null);

    function goToProject(index) {
        const carousel = carouselRef.current;
        const project = carousel.children[index];

        carousel.scrollTo({
            left: project.offsetLeft - carousel.offsetLeft
                - (carousel.clientWidth - project.offsetWidth) / 2,

            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant" : "smooth"
        });
    }

    function nextProject() {
        if (currentIndex === projectData.length - 1) {
            goToProject(0);
        } else {
            goToProject(currentIndex + 1);
        }
    }

    function previousProject() {
        if (currentIndex === 0) {
            goToProject(projectData.length - 1);
        } else {
            goToProject(currentIndex - 1);
        }
    }

    function handleScroll() {
        const carousel = carouselRef.current;

        const carouselCenter = carousel.scrollLeft
            + carousel.clientWidth / 2;

        let closestIndex = 0;
        let closestDistance = Infinity;

        Array.from(carousel.children).forEach((project, index) => {
            const projectCenter = project.offsetLeft
                - carousel.offsetLeft + project.offsetWidth / 2;

            const distance = Math.abs(carouselCenter - projectCenter);

            if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
            }
        });

        setCurrentIndex(closestIndex);
    }

    return (
        <section className = "projects" id = "projects">
            <p className = "section-label"> 03 / Projects </p>

            <div className = "projects-header">
                <h2> Things I've built. </h2>

                <p className = "project-counter">
                    {String(currentIndex + 1).padStart(2, "0")} /
                    {String(projectData.length).padStart(2, "0")}
                </p>
            </div>

            <p className = "projects-intro">
                From ideas to implementation.
            </p>

            <div className = "projects-carousel">
                <button
                    className = "carousel-arrow previous-arrow"
                    onClick = {previousProject}
                    aria-label = "Previous project"
                >
                    <ChevronLeft size = {24}/>
                </button>

                <div
                    className = "carousel-track"
                    ref = {carouselRef}
                    onScroll = {handleScroll}
                >
                    {projectData.map((project, index) => (
                        <div
                            key = {project.id}
                            className = {index === currentIndex
                                ? "carousel-slide active"
                                : "carousel-slide"}
                        >
                            <ProjectCard
                                title = {project.title}
                                description = {project.description}
                                tags = {project.tags}
                                color = {project.color}
                                technologies = {project.technologies}
                                impact = {project.impact}
                                image = {project.image}
                                githubLink = {project.githubLink}
                                demoLink = {project.demoLink}
                            />
                        </div>
                    ))}
                </div>

                <button
                    className = "carousel-arrow next-arrow"
                    onClick = {nextProject}
                    aria-label = "Next project"
                >
                    <ChevronRight size = {24}/>
                </button>
            </div>

            <div className = "carousel-dots">
                {projectData.map((project, index) => (
                    <button
                        key = {project.id}
                        className = {index === currentIndex
                            ? "dot active" : "dot"}
                        onClick = {() => goToProject(index)}
                        aria-label = {`View ${project.title}`}
                        aria-current = {index === currentIndex
                            ? "true" : undefined}
                    />
                ))}
            </div>

            <p className = "carousel-hint">
                Swipe or use the arrows to explore
            </p>
        </section>
    );
}

export default Projects;