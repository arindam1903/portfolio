import React from "react";


export default function Contact() {
    return <div id='contact_container'>

        <div id='redirect-contact'>You can reach me at
            <div className="email-link">
                <a href="mailto:arindam408@gmail.com">arindam408@gmail.com</a>
            </div>
        </div>
        <div className="resume-section">Download my Resume
            <br />
            <a
                href="https://drive.google.com/file/d/1t-uiPvbmoHg9xpy4RBCs6PyM6PdJ7GlR/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="button"
                aria-label="Download Resume PDF"
            >
                Resume
            </a>
        </div>


    </div>
}