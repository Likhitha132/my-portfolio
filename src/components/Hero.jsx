import "./Hero.css";

function Hero() {
    return (
        <section className = "hero" id = "home">
            <h1>Hi, I'm Likhitha!</h1>
            <p>Computer Science Student at Georgia Tech</p>
            <a className = "hero-button" href = "#about"> 
                Learn more about me here!
            </a>
        </section>
    );
}

export default Hero;