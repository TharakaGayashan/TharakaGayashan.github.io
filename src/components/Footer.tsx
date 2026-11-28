import React from "react";
import SocialLinks from './SocialLinks';
import { siteConfig } from '../siteConfig';
import '../assets/styles/Footer.scss'

function Footer() {
  return (
    <footer>
      <div>
        <SocialLinks/>
      </div>
      <p>© {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}</p>
    </footer>
  );
}

export default Footer;
