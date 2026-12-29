import "./CertificationCard.css";

function CertificationCard ({name, organization, date, image, credentialLink}) {
    return (
        <article className = "certification-card">
            <div className = "certification-image">
                {image ? (<img src = {image} alt = ""/>) : (<span> * </span>)}
            </div>

            <div className = "certification-content">
                <h3>{name}</h3>
                <p> {organization} </p>
                {date && (<p className = "certification-date"> {date} </p>)} 
                {credentialLink && <a href = {credentialLink} target = "_blank" 
                    rel = "noopener noreferer"> View Credential ↗ </a>}
                    {/* target = blank opens the link in a new browser tab
                        rel = noopener noreferrer protects the site's security and privacy;
                            without this, the newly opened tab gets partial access to the original
                            page via Javascript, so if you link an untrusted side, it could have 
                            malicious effects*/}
            </div>
        </article>
    );
}

export default CertificationCard;