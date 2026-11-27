"use client";

import React from "react";
import "./contact.css";

const Contact: React.FC = () => {
  return (
    <section className="contact section" id="contact">
      <h2 className="section_title">Get in touch</h2>
      <span className="section_subtitle">Contact Me</span>

      <div className="contact_container grid">
        <div className="contact_content">
          <h3 className="contact_title">Talk to me</h3>

          <div className="contact_info">
            <div className="contact_card">
              <i className="bx bx-mail-send contact_card-icon"></i>
              <h3 className="contact_card-title">Email</h3>
              <span className="contact_card-data">
                bhaveshahir1210@gmail.com
              </span>
              <a
                href="mailto:bhaveshahir1210@gmail.com"
                className="contact_button"
              >
                Write me{" "}
                <i className="bx bx-right-arrow-alt contact_button-icon"></i>
              </a>
            </div>

            <div className="contact_card">
              <i className="bx bx-phone contact_card-icon"></i>
              <h3 className="contact_card-title">Phone</h3>
              <span className="contact_card-data">+91 8141825382</span>
              <div className="contact_actions">
                <a href="tel:+918141825382" className="contact_button">
                  Call me{" "}
                  <i className="bx bx-right-arrow-alt contact_button-icon"></i>
                </a>
                <a
                  href="https://api.whatsapp.com/send?phone=918141825382&text=Hello%20Bhavesh,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noreferrer"
                  className="contact_button"
                >
                  WhatsApp{" "}
                  <i className="bx bx-right-arrow-alt contact_button-icon"></i>
                </a>
              </div>
            </div>

            <div className="contact_card">
              <i className="bx bxl-linkedin-square contact_card-icon"></i>
              <h3 className="contact_card-title">LinkedIn</h3>
              <span className="contact_card-data">
                linkedin.com/in/bhavesh8204
              </span>
              <a
                href="https://www.linkedin.com/in/bhavesh8204"
                target="_blank"
                rel="noreferrer"
                className="contact_button"
              >
                Connect{" "}
                <i className="bx bx-right-arrow-alt contact_button-icon"></i>
              </a>
            </div>

            <div className="contact_card">
              <i className="bx bxl-github contact_card-icon"></i>
              <h3 className="contact_card-title">GitHub</h3>
              <span className="contact_card-data">github.com/Bhavesh8204</span>
              <a
                href="https://github.com/Bhavesh8204"
                target="_blank"
                rel="noreferrer"
                className="contact_button"
              >
                View Profile{" "}
                <i className="bx bx-right-arrow-alt contact_button-icon"></i>
              </a>
            </div>

            <div className="contact_card">
              <i className="bx bx-map contact_card-icon"></i>
              <h3 className="contact_card-title">Location</h3>
              <span className="contact_card-data">Ahmedabad, India</span>
              <span className="contact_card-note">
                Available for remote &amp; hybrid roles
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
