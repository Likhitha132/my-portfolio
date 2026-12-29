import "./ExperienceCard.css";

function ExperienceCard ({company, role, date, location, image, description, highlights, skills}) {
    return (
        <article className = "experience-card">
            <div className = "experience-header">
                <div className = "company-logo">
                    {image ? (
                        <img src = {image} alt = {company}/>
                    ) : (
                        <span> {company.charAt(0)} </span>
                    )}
                </div>

                <div className = "experience-info">
                    <h3> {company} </h3>

                    <p className = "experience-role"> {role} </p>

                    <div className = "experience-details">
                        <p> {date} </p>

                        {location && (<p> {location} </p>)}
                    </div>
                </div>
            </div>

            <p className = "experience-description"> {description} </p>

            {highlights.length > 0 && (
                <div className = "experience-highlights">
                    {highlights.map((highlight) => (
                        <div className = "experience-highlight" key = {highlight.title}>
                            <h4> {highlight.title} </h4>

                            <p> {highlight.description} </p>
                        </div>
                    ))}
                </div>
            )}

            <div className = "experience-skills">
                {skills.map((skill) => (
                    <span className = "experience-skill" key = {skill}>
                        {skill}
                    </span>
                ))}
            </div>
        </article>
    );
}

export default ExperienceCard;