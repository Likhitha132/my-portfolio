import "./About.css";

function About () {
    return (
        <section className = "about" id = "about">
            <div className = "about-text">
                <h2>A little about me: </h2>

                <p>I'm a junior at Georgia Tech studying Computer Science
                    interested in software engineering, product development, 
                    and entreprenurship. 
                </p>

                <p>
                    I enjoy building technology that solves real-world problems!
                </p>
            </div>

            <div className = "about-image">
                <p> Photo goes here </p>
            </div>
        </section>
    );
}

export default About;