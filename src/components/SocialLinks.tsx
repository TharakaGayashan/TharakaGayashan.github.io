import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import { siteConfig } from '../siteConfig';

/** Row of profile icons (GitHub, email and, when set, LinkedIn). */
function SocialLinks() {
  return (
    <>
      <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon/></a>
      {siteConfig.linkedin && (
        <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon/></a>
      )}
      <a href={siteConfig.emailLink} aria-label="Email"><EmailIcon/></a>
    </>
  );
}

export default SocialLinks;
