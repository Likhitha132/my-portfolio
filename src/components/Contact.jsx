import { Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import "./Contact.css";

function Contact () {
    return (
       <section className = "contact" id = "contact">
            <p className = "section-label"> 07 / Contact</p>

            <h2> Let's <span>connect. </span> </h2>

            <p className = "contact-description">
                Have an idea, opportunity, or just want to say hello?
                I'd love to hear from you.
            </p>

            <div className = "contact-links">
                <a href = "mailto:m.likhitha132@gmail.com">
                    <div className = "contact-icon">
                        <Mail size = {25}/>
                    </div>
                    <span> Email </span>
                </a>

                <a href = "https://www.linkedin.com/in/likhitha-musunuru" target = "_blank" rel = "noopener noreferrer">
                    <div className = "contact-icon">
                        <FaLinkedin size = {25}/>
                    </div>
                    <span> LinkedIn </span>
                </a>

                <a href = "https://github.com/Likhitha132" target = "_blank" rel = "noopener noreferrer">
                    <div className = "contact-icon">
                        <FaGithub size = {25}/>
                    </div>
                    <span> GitHub </span>
                </a>

                <a href = "/resume.pdf" target = "_blank" rel = "noopener noreferrer">
                    <div className = "contact-icon">
                        <FileText size = {25}/>
                    </div>
                    <span> Resume </span>
                </a>
            </div>
        </section>
    );
}

export default Contact;