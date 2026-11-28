import React from 'react';
import '../assets/styles/Contact.scss';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import EmailIcon from '@mui/icons-material/Email';
import PlaceIcon from '@mui/icons-material/Place';
import { siteConfig } from '../siteConfig';

/** Contact section: direct email (the site is static, so there is no form). */
function Contact() {
  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Contact Me</h1>
          <p>I'm a software engineer passionate about building scalable, reliable applications and exploring new opportunities. I'm open to connecting with recruiters and teams worldwide. Feel free to reach out!</p>
          <p><EmailIcon/><a href={siteConfig.emailLink}>{siteConfig.email}</a></p>
          <p><PlaceIcon/>{siteConfig.location} (UTC+5:30)</p>
          <Button className="contact-button" variant="contained" endIcon={<SendIcon />} href={siteConfig.emailLink}>
            Send an email
          </Button>
        </div>
      </div>
    </div>
  );
}

export default Contact;
