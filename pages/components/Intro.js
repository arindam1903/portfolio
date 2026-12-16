import React from "react";
import Image from "next/image";


export default function Intro() {
    return <main id='intro_container'>
        <div id='redirect-intro' className="intro-container">
            <div className="desc-section">
                Hi 👋, <br />
                My name is <br />
                <span className='name d-block'>Arindam Dutta</span>
                Full-stack, frontend first
            </div>
            <div className="img-section">
                <Image
                    style={{ borderRadius: '50%' }}
                    fill={true}
                    alt="Arindam Dutta - Frontend-focused full-stack engineer at Salesforce, Bengaluru"
                    src='https://res.cloudinary.com/deznixscd/image/upload/v1693749049/portfolio/arindam_dutta_senior_software_engineer_frontend_developer_informatica_trademo_dhanbad_bengaluru.png'
                />
            </div>
        </div>

    </main>
}
