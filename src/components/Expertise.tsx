import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngular, faAws, faJava } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "Java",
    "Spring Boot",
    "JPA",
    "Angular",
    "Angular Material",
    "TypeScript",
    "JavaScript",
    "HTML/CSS",
    "Bootstrap",
    ".NET Core",
    "C#",
];

const labelsSecond = [
    "MySQL",
    "MSSQL",
    "AWS",
    "Azure",
    "CI/CD",
    "Bitbucket",
    "TFS",
    "Git",
];

const labelsThird = [
    "JUnit",
    "Agile/Scrum",
    "IntelliJ IDEA",
    "Visual Studio",
    "VS Code",
    "Python",
    "C++",
    "C",
];

/** Expertise section: three skill groups with the technologies used in each. */
function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h2 className="section-title">Expertise</h2>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faAngular} size="3x"/>
                    <h3>Full-Stack Web Development</h3>
                    <p>I build enterprise web applications end to end: Java and Spring Boot services with JPA on the server, and Angular with Angular Material in the browser. I also have experience with .NET Core and C# on financial systems.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faAws} size="3x"/>
                    <h3>Databases, Cloud & DevOps</h3>
                    <p>I tune SQL queries and add caching to speed up billing applications, and I set up CI/CD pipelines on AWS and Bitbucket that make releases faster and more reliable.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faJava} size="3x"/>
                    <h3>Quality, Tools & Delivery</h3>
                    <p>I write JUnit unit tests that raised defect detection by 25%, and I deliver production-ready features in Agile sprints under tight deadlines.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tools:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;
