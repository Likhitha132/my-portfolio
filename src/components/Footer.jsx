import "./Footer.css";

const techStack = [
    "React",
    "JavaScript",
    "HTML / JSX",
    "CSS",
    "Node.js",
    "Vite",
    "Vercel"
];

function Footer() {
    return (
        <footer className = "footer">
            <div className = "footer-top">
                <div className = "footer-info">
                    <p> © {new Date().getFullYear()} Likhitha Musunuru </p>

                    <p> Designed & built by me. </p>
                </div>

                <a href = "#home"> Back to top ↑ </a>
            </div>

            <div className = "footer-tech">
                <p> Built with </p>

                <div className = "footer-tech-list">
                    {techStack.map((technology) => (
                        <span className = "footer-tech-tag" key = {technology}>
                            {technology}
                        </span>
                    ))}
                </div>
            </div>
        </footer>
    );
}

export default Footer;