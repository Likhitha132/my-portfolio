import "./Contact.css";

function Contact () {
    return (
       <section className = "contact" id = "contact">
            <p className = "contact-label"> GET IN TOUCH </p>

            <h2> Let's connect. </h2>

            <p className = "contact-description">
                I'm always open to new opportunities,
                collaborations, and conversations.
            </p>

            <div className = "contact-links">
                <a href = "mailto:m.likhitha132@gmail.com">
                    Email ↗
                </a>

                <a href = "https://www.linkedin.com/in/likhitha-musunuru" target = "_blank" rel = "noopener noreferrer">
                    LinkedIn ↗
                </a>

                <a href = "https://github.com/Likhitha132" target = "_blank" rel = "noopener noreferrer">
                    GitHub ↗
                </a>

                <a href = "/resume.pdf" target = "_blank" rel = "noopener noreferrer">
                    Resume ↗
                </a>
            </div>
        </section>
    );
}

export default Contact;