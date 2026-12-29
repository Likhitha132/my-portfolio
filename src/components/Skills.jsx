import "./Skills.css";
import SkillCard from "./SkillCard";
import CertificationCard from "./CertificationCard";

const iconBase = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const skillData = [
    {
        id: 1,
        name: "Java",
        image: iconBase + "java/java-original.svg"
    },

    {
        id: 2,
        name: "Python",
        image: iconBase + "python/python-original.svg"
    },

    {
        id: 3,
        name: "JavaScript",
        image: iconBase + "javascript/javascript-original.svg"
    },

    {
        id: 4,
        name: "HTML",
        image: iconBase + "html5/html5-original.svg"
    },

    {
        id: 5,
        name: "CSS",
        image: iconBase + "css3/css3-original.svg"
    },

    {
        id: 6,
        name: "React",
        image: iconBase + "react/react-original.svg"
    },

    {
        id: 7,
        name: "SQL",
        image: iconBase + "azuresqldatabase/azuresqldatabase-original.svg"
    },

    {
        id: 8,
        name: "Supabase",
        image: iconBase + "supabase/supabase-original.svg"
    },

    {
        id: 9,
        name: "Git",
        image: iconBase + "git/git-original.svg"
    },

    {
        id: 10,
        name: "GitHub",
        image: iconBase + "github/github-original.svg"
    },

    {
        id: 11,
        name: "OpenCV",
        image: iconBase + "opencv/opencv-original.svg"
    },

    {
        id: 12,
        name: "Arduino",
        image: iconBase + "arduino/arduino-original.svg"
    },

    {
        id: 13,
        name: "Ubuntu",
        image: iconBase + "ubuntu/ubuntu-original.svg"
    },

    {
        id: 14,
        name: "FastAPI",
        image: iconBase + "fastapi/fastapi-original.svg"
    },

    {
        id: 15,
        name: "Figma",
        image: iconBase + "figma/figma-original.svg"
    },
    {
    id: 16,
    name: "Node.js",
    image: iconBase + "nodejs/nodejs-original.svg"
},

{
    id: 17,
    name: "Vite",
    image: iconBase + "vitejs/vitejs-original.svg"
},

{
    id: 18,
    name: "Pandas",
    image: iconBase + "pandas/pandas-original.svg"
},

{
    id: 19,
    name: "Scikit-learn",
    image: iconBase + "scikitlearn/scikitlearn-original.svg"
},

{
    id: 20,
    name: "Jupyter",
    image: iconBase + "jupyter/jupyter-original.svg"
},

{
    id: 21,
    name: "VS Code",
    image: iconBase + "vscode/vscode-original.svg"
}
];

const certificationData = [
    {
        id: 1,
        name: "Python Essentials 1",
        organization: "Cisco",
        date: "August 2025",
        image: null,
        credentialLink: "https://www.credly.com/badges/1c5b7338-c291-4c6e-a380-6a4230ff4b57/linked_in_profile"
    }
];

function Skills() {
    return (
        <section className = "skills" id = "skills">
            <h2> Skills & Certifications. </h2>

            <p className = "skills-intro">
                The technologies and tools I use to bring ideas to life.
            </p>

            <h3 className = "skills-subheading"> Technical Skills </h3>

            <div className = "skills-grid">
                {skillData.map((skill) => (
                    <SkillCard
                        key = {skill.id}
                        name = {skill.name}
                        image = {skill.image}
                    />
                ))}
            </div>

            <h3 className = "skills-subheading"> Certifications </h3>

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

