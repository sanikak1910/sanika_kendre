import React from "react";
import { 
  Copyright, 
  Email, 
  LinkedIn, 
  PhoneAndroid, 
  GitHub 
} from "@mui/icons-material";
import './styles/Contact.scss'
const Contact = () => {
  return (
    <div className="contact-main">
      <div className="contact-title">
        <h1>Contact Me</h1>
      </div>

      <div className="contact-items">
        <a 
          className="contact-item"
          href="mailto:sanikakendre3114@gmail.com"
        >
          <Email className="contact-icon" />
          sanikakendre3114@gmail.com
        </a>

        <a 
          className="contact-item"
          href="tel:842016275"
        >
          <PhoneAndroid className="contact-icon" />
          8421016275
        </a>

        <a 
          className="contact-item"
          href="http://linkedin.com/in/sanika-kendre-b58aa21b1"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedIn className="contact-icon" />
          Sanika Kendre
        </a>

        <a 
          className="contact-item"
          href="http://github.com/sanikak1910"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHub className="contact-icon" />
          Sanikak1910
        </a>
      </div>

      <div className="footer">
        <h3>
          Made By Sanika Kendre | 
          <Copyright className="copyright-icon" /> 2026
        </h3>
      </div>
    </div>
  );
};

export default Contact;