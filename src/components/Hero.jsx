import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./Hero.css";

function Hero() {
    return (
        <section className = "hero" id = "home">
            <div className = "hero-content">
                <p className = "hero-label">
                    &lt;hello_world /&gt;
                </p>

                <h1> Hi, I'm <span> Likhitha. </span> </h1>

                <h2> Curious mind. Creative builder. </h2>

                <p className = "hero-university">
                    Computer Science @ Georgia Tech
                </p>

                <p className = "hero-description">
                    Exploring the intersection of software engineering,
                    artificial intelligence, and business to build
                    technology that makes a meaningful impact.
                </p>

                <div className = "hero-actions">
                    <a className = "hero-button" href = "#experience">
                        Explore my work <ArrowDown size = {18}/>
                    </a>

                    <a className = "hero-resume" href = "/resume.pdf"
                        target = "_blank" rel = "noopener noreferrer">
                        Resume <ArrowUpRight size = {18}/>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;