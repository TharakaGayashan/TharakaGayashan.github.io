import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

const iconStyle = { background: '#5000ca', color: 'rgb(39, 40, 34)' };

/** Experience and education timeline, newest first. */
function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h2 className="section-title">Experience & Education</h2>
        <VerticalTimeline>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="Mar 2023 - present"
            iconStyle={iconStyle}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Senior Software Engineer</h3>
            <h4 className="vertical-timeline-element-subtitle">Synergen Health, Colombo, Sri Lanka</h4>
            <p>Promoted from Software Engineer in April 2025 after taking on greater technical and delivery responsibility.</p>
            <ul>
              <li>Built and maintained SYNERGEN Client Bill, covering invoice exchange, real-time payment tracking and dispute resolution.</li>
              <li>Raised processing efficiency by 20% by optimising SQL queries and applying caching strategies.</li>
              <li>Improved defect detection by 25% by designing and running JUnit unit tests.</li>
              <li>Cut deployment times by implementing and managing CI/CD pipelines on AWS and Bitbucket.</li>
              <li>Delivered production-ready features in Agile sprints under tight deadlines.</li>
            </ul>
            <p className="timeline-tech">Spring Boot, Angular, MySQL, AWS, Bitbucket, Git</p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Jan 2022 - Jul 2022"
            iconStyle={iconStyle}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Software Engineer Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Scienter Technologies (Pte) Ltd, Colombo, Sri Lanka</h4>
            <ul>
              <li>Contributed to enterprise loan origination systems and to eFinancials, a core banking platform covering leasing, loan management, recovery, impairment and credit risk rating.</li>
              <li>Helped ensure accurate interest calculations and repayment processing for financial clients.</li>
              <li>Designed and built an R&D workflow automation application that streamlined internal processes.</li>
              <li>Worked with Azure deployments and TFS version control on mission-critical financial modules.</li>
            </ul>
            <p className="timeline-tech">.NET Core, Angular, MSSQL, TypeScript, Azure, TFS</p>
          </VerticalTimelineElement>
          <VerticalTimelineElement
            className="vertical-timeline-element--education"
            date="2018 - 2023"
            iconStyle={iconStyle}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">B.Sc. Honours in Information Technology</h3>
            <h4 className="vertical-timeline-element-subtitle">University of Moratuwa, Sri Lanka</h4>
            <p>Final-year research on generating source code from UML diagrams, plus research on compressive sensing image reconstruction.</p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
