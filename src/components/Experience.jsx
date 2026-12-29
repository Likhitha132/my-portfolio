import "./Experience.css";
import ExperienceCard from "./ExperienceCard";

const experienceData = [
    {
        id: 1,
        company: "GT Edge AI",
        role: "AI & Business Analytics Intern",
        date: "April 2026 - June 2026",
        location: "Ashburn, VA",
        image: "/images/GT Edge AI logo.jpeg",
        description: "Developed AI-powered agents using the company's AI platform to help businesses make informed decisions about AI adoption, competitive positioning, and product strategy.",

        highlights: [
            {
                title: "AI ROI Advisor Agent",
                description: "Developed a RAG-based AI agent leveraging a dataset of 200 historical AI deployments to estimate potential ROI, time savings, productivity improvements, and adoption risks. Preprocessed and enriched the dataset, configured retrieval settings, and engineered prompts to generate contextual business recommendations."
            },

            {
                title: "Competitor Analysis Agent",
                description: "Created an AI agent that compares products across competitors by analyzing features, pricing, and customer reviews. Designed prompts to generate competitive insights, marketing recommendations, and opportunities for product improvement."
            }
        ],

        skills: [
            "Generative AI",
            "RAG",
            "Prompt Engineering",
            "Data Preprocessing",
            "Business Analytics",
            "Market Research"
        ],
    },

    {
        id: 2,
        company: "theCoderSchool",
        role: "Code Coach",
        date: "June 2025 - June 2026",
        location: "Ashburn, VA",
        image: "/images/theCoderSchool logo.png",
        description: "Mentored 10 K-12 students in Python, Java, and Scratch through individualized coding projects. Adapted teaching approaches to different learning styles, guided students through debugging, and helped develop their programming and problem-solving skills.",

        highlights: [],

        skills: [
            "Python",
            "Java",
            "Scratch",
            "Debugging",
            "Mentorship",
            "Communication"
        ],
    }
];

function Experience() {
    return (
        <section className = "experience" id = "experience">
            <p className = "section-label"> 02 / Experience</p>
            <h2> Where I've worked. </h2>

            <p className = "experience-intro">
                Turning knowledge into real-world experience and 
                expeirence into real-world knowledge.
            </p>

            <div className = "experience-timeline">
                {experienceData.map((experience) => (
                    <div className = "timeline-item" key = {experience.id}>
                        <div className = "timeline-marker"></div>

                        <ExperienceCard
                            company = {experience.company}
                            role = {experience.role}
                            date = {experience.date}
                            location = {experience.location}
                            image = {experience.image}
                            description = {experience.description}
                            highlights = {experience.highlights}
                            skills = {experience.skills}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Experience;