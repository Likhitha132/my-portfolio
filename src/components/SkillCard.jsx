import "./SkillCard.css";

function SkillCard ({name, image}) {
    return (
        <article className="skill-card">
            <img src = {image} alt = ""/>
            
            <p>{name}</p>
        </article>
    );
}

export default SkillCard;