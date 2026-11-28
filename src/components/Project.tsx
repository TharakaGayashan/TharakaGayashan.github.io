import React from "react";
import Chip from '@mui/material/Chip';
import { siteConfig } from '../siteConfig';
import '../assets/styles/Project.scss';

const projects = [
    {
        title: 'SYNERGEN Client Bill',
        context: 'Synergen Health, 2023 - present',
        description: 'An invoicing and payment management system for enterprises and medical practices. Covers invoice exchange, real-time payment tracking and dispute resolution, built on an MVC architecture with robust repository management.',
        outcome: 'Better B2B cash-flow visibility and shorter processing times. Query optimisation and caching raised processing efficiency by 20%.',
        tags: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'AWS'],
    },
    {
        title: 'AMC Revenue Analysing System',
        context: 'Level Two software project, associated with Epic Technology',
        description: 'A web application with a report engine for analysing Annual Maintenance Contract revenue, with custom filters, bar charts and data visualisation.',
        outcome: 'Clients can view payment statuses, and companies can generate annual and quarterly revenue reports.',
        tags: ['Spring Boot', 'Angular', 'MySQL'],
    },
    {
        title: 'Source Code Generation from UML Diagrams',
        context: 'Level Four research project, University of Moratuwa',
        description: 'A bidirectional system that generates source code from UML diagrams and reverse-engineers UML diagrams from existing source code.',
        outcome: 'Design and implementation stay synchronised through accurate visualisation, code generation and synchronisation.',
        tags: ['Java', 'Java Swing'],
    },
    {
        title: 'Compressive Sensing Image Reconstruction',
        context: 'Research work, University of Moratuwa',
        description: 'Image processing research that analysed six primary methods of compressive sensing image reconstruction.',
        outcome: 'Published findings on advances and techniques in image reconstruction.',
        tags: ['Image processing', 'Research'],
    },
];

/** Projects section: professional work and university research with outcomes. */
function Project() {
    return(
    <div className="projects-container" id="projects">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
            {projects.map((project) => (
                <div className="project" key={project.title}>
                    <h2>{project.title}</h2>
                    <p className="project-context">{project.context}</p>
                    <p>{project.description}</p>
                    <p><strong>Outcome: </strong>{project.outcome}</p>
                    <div className="project-tags">
                        {project.tags.map((tag) => (
                            <Chip key={tag} className='chip' label={tag} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
        <p className="projects-more">More of my code is on <a href={siteConfig.github} target="_blank" rel="noreferrer">GitHub</a>.</p>
    </div>
    );
}

export default Project;
