import "./Research.css";
import ResearchCard from "./ResearchCard";

const researchData = [
    {
        id: 1,
        institution: "University of Maryland",
        program: "TRAILS AI Summer Academy",
        date: "Summer 2024",
        location: "College Park, MD",
        image: "/images/UMD logo.png",

        title: "Project BOX - Explainable AI",
        category: "Machine Learning · Explainable AI · Responsible AI",

        description: "Collaborated in a team of five to investigate the trustworthiness and interpretability of machine learning models. Our research focused on identifying influential features in income classification models and examining potential algorithmic bias.",

        methodology: [
            "Preprocessed the UCI Adult Income Dataset and trained a logistic regression classification model.",
            "Applied LIME and SHAP to interpret predictions and visualize feature importance.",
            "Evaluated changes in feature importance, model accuracy, and potential bias by removing selected demographic and financial attributes.",
            "Explored zero-shot income classification using GPT-3.5 Turbo through the OpenAI API."
        ],

        findings: "Our analysis identified the influence of demographic features, including race and gender, on model predictions, highlighting the importance of explainability, fairness evaluation, and responsible AI development.",

        technologies: [
            "Python",
            "Pandas",
            "Scikit-learn",
            "Hugging Face",
            "LIME",
            "SHAP",
            "OpenAI API",
            "Logistic Regression",
            "Explainable AI",
            "Data Analysis"
        ],

        mentor: "Prof. Sanghamitra Dutta",

        researchLink: "https://sites.google.com/umd.edu/2024trailsaicamp/box",

        paperLink: null
    }
];

function Research() {
    return (
        <section className = "research" id = "research">
            <p className = "section-label"> 06 / Research</p>
            <h2> Exploring the unknown. </h2>

            <p className = "research-intro">
                Asking questions, investigating ideas, and exploring
                the real-world implications of artificial intelligence.
            </p>

            <div className = "research-list">
                {researchData.map((research) => (
                    <ResearchCard
                        key = {research.id}
                        institution = {research.institution}
                        program = {research.program}
                        date = {research.date}
                        location = {research.location}
                        image = {research.image}
                        title = {research.title}
                        category = {research.category}
                        description = {research.description}
                        methodology = {research.methodology}
                        findings = {research.findings}
                        technologies = {research.technologies}
                        mentor = {research.mentor}
                        researchLink = {research.researchLink}
                        paperLink = {research.paperLink}
                    />
                ))}
            </div>
        </section>
    );
}

export default Research;