import React from "react";
import SocialLinks from './SocialLinks';
import { siteConfig } from '../siteConfig';
import '../assets/styles/Main.scss';

/** Hero section: initials avatar, name, role and availability. */
function Main() {
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <div className="avatar-initials" aria-hidden="true">{siteConfig.initials}</div>
        </div>
        <div className="content">
          <div className="social_icons">
            <SocialLinks/>
          </div>
          <h1>{siteConfig.name}</h1>
          <p>{siteConfig.title}</p>
          <p className="availability">Full-stack software engineer building reliable enterprise applications</p>

          <div className="mobile_social_icons">
            <SocialLinks/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
