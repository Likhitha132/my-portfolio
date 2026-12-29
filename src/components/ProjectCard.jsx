import "./ProjectCard.css";

/* React concept 'props' are essentially like java fucntions with parameters*/

function ProjectCard ({title, description, tags, color, technologies, impact, 
    image, githubLink, demoLink}) {
    return (
        <article className = "project-card">
            <div className = "project-image" style = {{backgroundColor: color}}>
                {image ? (<img scr = {image} alt = {title} />) : <p>{title}</p>} {/*ternary operator*/}
            </div>

            <div className = "project-content">
                <p className = "project-tags"> {tags} </p>

                <h3> {title} </h3>

                <p className = "project-description"> {description} </p>

                <h4> Technologies & Skills </h4>

                <div className = "project-technologies">
                    {technologies.map((technology) => (<span className 
                    = "technology-tag" key = {technology}>{technology}</span>))}
                    {/*for the array passed into the map, it will generate separate tech tags*/}
                </div>

                {impact && (<p className = "project-impact"> {impact} </p> )}
                    {/*conditional rendering, where if impact has a value, it will display the paragraph, 
                       but if null/empty string, it wont display*/}

                <div className = "project-links">
                    {githubLink && (
                        <a href = {githubLink} target = "_blank" 
                        rel = "noopener noreferrer"> GitHub ↗ </a>
                    )}

                    {demoLink && (
                        <a href = {demoLink} target = "_blank" 
                        rel = "noopener noreferrer"> View Demo ↗ </a>
                    )}
                </div>

            </div>
        </article>
    );
}

export default ProjectCard;