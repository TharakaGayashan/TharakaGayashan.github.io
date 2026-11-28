import React from "react";
import '../assets/styles/Expertise.scss';

const principles = [
    ['Correct first', 'Parameterized queries only, and authorization checks in the service layer for client-specific data.'],
    ['Money handled exactly', 'Amounts use exact decimal types, never floating point, so totals and balances always add up.'],
    ['Traceable by default', 'Billing-relevant state changes are audit logged, and logs never contain personal or financial data.'],
    ['Failures stay visible', 'Exceptions are never swallowed. Causes are chained so problems can be traced quickly.'],
    ['Safe change', 'Existing behaviour is preserved unless a change is called out, and related changes ship in small, cohesive batches.'],
    ['Tested and automated', 'JUnit tests raised defect detection by 25%, and CI/CD pipelines made releases faster and more reliable.'],
];

/** Approach section: the engineering principles behind my work. */
function Approach() {
    return (
    <div id="approach">
        <div className="skills-container">
            <h2 className="section-title">How I Engineer</h2>
            <div className="skills-grid">
                {principles.map(([title, text]) => (
                    <div className="skill" key={title}>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
    );
}

export default Approach;
