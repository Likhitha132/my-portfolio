import "./Skills.css";
import SkillCard from "./SkillCard";
import CertificationCard from "./CertificationCard";

const iconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const skillCategories = [
    {
        id: 1,
        category: "Languages",
        skills: [
            {
                name: "Java",
                image: iconBase + "java/java-original.svg"
            },
            {
                name: "Python",
                image: iconBase + "python/python-original.svg"
            },
            {
                name: "JavaScript",
                image: iconBase + "javascript/javascript-original.svg"
            },
            {
                name: "HTML5",
                image: iconBase + "html5/html5-original.svg"
            },
            {
                name: "CSS3",
                image: iconBase + "css3/css3-original.svg"
            }
        ]
    },

    {
        id: 2,
        category: "Web Development & Databases",
        skills: [
            {
                name: "React",
                image: iconBase + "react/react-original.svg"
            },
            {
                name: "Node.js",
                image: iconBase + "nodejs/nodejs-original.svg"
            },
            {
                name: "Vite",
                image: iconBase + "vitejs/vitejs-original.svg"
            },
            {
                name: "SQL",
                image: iconBase + "azuresqldatabase/azuresqldatabase-original.svg"
            },
            {
                name: "Supabase",
                image: iconBase + "supabase/supabase-original.svg"
            }
        ]
    },

    {
        id: 3,
        category: "AI & Data Science",
        skills: [
            {
                name: "Pandas",
                image: iconBase + "pandas/pandas-original.svg"
            },
            {
                name: "NumPy",
                image: iconBase + "numpy/numpy-original.svg"
            },
            {
                name: "Scikit-learn",
                image: iconBase + "scikitlearn/scikitlearn-original.svg"
            },
            {
                name: "Matplotlib",
                image: iconBase + "matplotlib/matplotlib-original.svg"
            },
            {
                name: "OpenCV",
                image: iconBase + "opencv/opencv-original.svg"
            }
        ]
    },

    {
        id: 4,
        category: "Developer Tools",
        skills: [
            {
                name: "Git",
                image: iconBase + "git/git-original.svg"
            },
            {
                name: "GitHub",
                image: iconBase + "github/github-original.svg"
            },
            {
                name: "VS Code",
                image: iconBase + "vscode/vscode-original.svg"
            },
            {
                name: "Ubuntu",
                image: iconBase + "ubuntu/ubuntu-original.svg"
            },
            {
                name: "Jupyter",
                image: iconBase + "jupyter/jupyter-original.svg"
            }
        ]
    }
];

const technicalConcepts = [
    "Retrieval-Augmented Generation",
    "Prompt Engineering",
    "Explainable AI",
    "REST APIs",
    "Data Preprocessing",
    "Data Visualization"
];

const certificationData = [
    {
        id: 1,
        name: "Python Essentials 1",
        organization: "Cisco",
        date: "August 2025",
        image: "/images/python cert.png",
        credentialLink: "https://www.credly.com/badges/1c5b7338-c291-4c6e-a380-6a4230ff4b57/linked_in_profile"
    }
];

function Skills() {
    return (
        <section className = "skills" id = "skills">
            <p className = "section-label"> 04 / Technical Skills </p>

            <h2> My toolkit. </h2>

            <p className = "skills-intro">
                The technologies, tools, and concepts I work with.
            </p>

            <div className = "skills-categories">
                {skillCategories.map((group) => (
                    <div className = "skill-category" key = {group.id}>
                        <h3 className = "skills-subheading">
                            {group.category}
                        </h3>

                        <div className = "skills-grid">
                            {group.skills.map((skill) => (
                                <SkillCard
                                    key = {skill.name}
                                    name = {skill.name}
                                    image = {skill.image}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <h3 className = "skills-subheading">
                Technical Concepts
            </h3>

            <div className = "technical-concepts">
                {technicalConcepts.map((concept) => (
                    <span className = "concept-tag" key = {concept}>
                        {concept}
                    </span>
                ))}
            </div>

            <h3 className = "skills-subheading">
                Certifications
            </h3>

            <div className = "certifications-list">
                {certificationData.map((certification) => (
                    <CertificationCard
                        key = {certification.id}
                        name = {certification.name}
                        organization = {certification.organization}
                        date = {certification.date}
                        image = {certification.image}
                        credentialLink = {certification.credentialLink}
                    />
                ))}
            </div>
        </section>
    );
}

export default Skills;