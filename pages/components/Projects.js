import React from "react";

const projects = [
    {
        name: 'FoodScore',
        subtitle: 'A side project, in development: nutrition scores for Indian packaged food',
        highlights: [
            'Scan a food label and GPT-4 Vision reads it; a scoring model based on WHO/ICMR guidelines turns that into a health score',
            'Next.js + TypeScript for the web app and API layer, with a separate Python FastAPI service for the AI processing',
            'PostgreSQL with plain SQL through pg (on purpose, to get better at SQL) and Redis for caching',
            'Private user scans are kept separate from a public database of verified, high-scoring products',
        ],
        stack: ['Next.js', 'TypeScript', 'Python (FastAPI)', 'PostgreSQL', 'Redis', 'GPT-4 Vision'],
    },
]

export default function Projects() {
    return (
        <div id="projects_container">
            <div id="redirect-projects">
                <span className="header-text">Projects</span>
                <p className="section-intro">Things I build outside work, front to back.</p>
            </div>
            {projects.map((project) => (
                <div className="project-card" key={project.name}>
                    <span className="project-name">{project.name}</span>
                    <p className="project-subtitle">{project.subtitle}</p>
                    <ul className="highlights">
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                    <div className="stack-list">
                        {project.stack.map((tech) => (
                            <span className="stack-tag" key={tech}>{tech}</span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}
