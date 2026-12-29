import "./About.css";

function About () {
    return (
        <section className = "about" id = "about">
            <div className = "about-text">
                <p className = "section-label"> 01 / About Me </p>
                <h2> Beyond the code. </h2>

                <p>I'm a Computer Science student at Georgia Tech interested in 
                    software engineering, artificial intelligence, product development, 
                    and entreprenurship. 
                </p>

                <p>
                    I enjoy exploring how technology can solve real-world
                    problems, combining technical problem-solving with
                    creativity and an understanding of user needs.
                </p>

                <p>
                    Outside of technology, I enjoy playing tennis,
                    dancing, and exploring new creative interests.
                </p>

            </div>

            <div className = "about-image">
                <p> Photo goes here </p>
            </div>
        </section>
    );
}

export default About;