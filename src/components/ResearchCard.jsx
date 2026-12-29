import "./ResearchCard.css";

function ResearchCard ({institution, program, date, location, image, title, category, description, methodology, findings, technologies, mentor, researchLink, paperLink}) {
    return (
        <article className = "research-card">
            <div className = "research-header">
                <div className = "research-logo">
                    {image ? (
                        <img src = {image} alt = {institution}/>
                    ) : (
                        <span> {institution.charAt(0)} </span>
                    )}
                </div>

                <div className = "research-info">
                    <h3> {institution} </h3>

                    <p className = "research-program"> {program} </p>

                    <div className = "research-details">
                        <p> {date} </p>

                        {location && (<p> {location} </p>)}
                    </div>
                </div>
            </div>

            <div className = "research-content">
                <p className = "research-category"> {category} </p>

                <h3> {title} </h3>

                <p className = "research-description">
                    {description}
                </p>

                {methodology.length > 0 && (
                    <div className = "research-methodology">
                        <h4> Research Methodology </h4>
                            
                            {/** li creates a list of items, so this iterator
                                creates a bulleted list */}
                        <ul>
                            {methodology.map((step) => (
                                <li key = {step}> {step} </li>
                                
                            ))}
                        </ul>
                    </div>
                )}

                {findings && (
                    <div className = "research-findings">
                        <h4> Research Findings </h4>

                        <p> {findings} </p>
                    </div>
                )}

                {technologies.length > 0 && (
                    <div className = "research-technologies">
                        <h4> Technologies & Skills </h4>

                        <div className = "research-tech-list">
                            {technologies.map((technology) => (
                                <span className = "research-tech-tag" key = {technology}>
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {mentor && (
                    <p className = "research-mentor">
                        Faculty Mentor: {mentor}
                    </p>
                )}

                <div className = "research-links">
                    {researchLink && (
                        <a href = {researchLink} target = "_blank"
                            rel = "noopener noreferrer">
                            View Research Project ↗
                        </a>
                    )}

                    {paperLink && (
                        <a href = {paperLink} target = "_blank"
                            rel = "noopener noreferrer">
                            View Research Paper ↗
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}

export default ResearchCard;