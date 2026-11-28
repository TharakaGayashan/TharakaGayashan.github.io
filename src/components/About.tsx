import React from "react";
import { siteConfig } from '../siteConfig';
import '../assets/styles/About.scss';

const quickFacts = [
  ['Role', 'Senior Software Engineer, Synergen Health'],
  ['Experience', '3+ years, promoted to Senior in April 2025'],
  ['Based in', `${siteConfig.location} (UTC+5:30)`],
  ['Education', 'B.Sc. Honours in Information Technology, University of Moratuwa'],
];

/** About section: career summary and quick facts for recruiters. */
function About() {
  return (
    <div className="about-container" id="about">
      <h1>About</h1>
      <div className="about-text">
        <p>
          I'm a full-stack engineer who works on systems where money and trust meet: invoicing, payments and
          disputes between businesses and medical practices. My daily work is Java and Spring Boot on the server,
          Angular in the browser, and MySQL underneath.
        </p>
        <p>
          I started in financial software, working on .NET Core loan origination and core banking modules, then
          moved into healthcare billing. In April 2025 I was promoted to Senior Software Engineer after taking on
          more technical and delivery responsibility.
        </p>
        <p>
          I'm now looking for a software engineer or developer role in Europe, where I can keep building reliable
          products with a team that cares about code quality. I'm open to relocating.
        </p>
      </div>
      <div className="about-facts">
        {quickFacts.map(([label, value]) => (
          <div className="about-fact" key={label}>
            <h4>{label}</h4>
            <p>{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
