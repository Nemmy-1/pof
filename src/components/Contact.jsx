import React from 'react';
import { FaWhatsapp, FaEnvelope, FaTelegram } from 'react-icons/fa';

const Contact = () => {
  const socialLinks = [
    {
      name: 'WhatsApp',
      icon: <FaWhatsapp />,
      link: 'https://wa.me/60112897144',
      color: '#25D366'
    },
    {
      name: 'Telegram',
      icon: <FaTelegram />,
      link: 'https://t.me/offical62837',
      color: '#E4405F'
    },
    {
      name: 'Gmail',
      icon: <FaEnvelope />,
      link: 'mailto:brookssophiae74@gmail.com',
      color: '#EA4335'
    }
  ];

  return (
    <section className="contact">
      <div className="contact-content">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-subtitle">Ready to start your trading journey? Connect with me on social media</p>
        <div className="social-links">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              style={{'--hover-color': social.color}}
              aria-label={social.name}
            >
              <div className="social-icon">
                {social.icon}
              </div>
              <span className="social-name">{social.name}</span>
            </a>
          ))}
        </div>
        <div className="contact-info">
          <div className="contact-detail">
            <FaWhatsapp className="contact-detail-icon" />
            <span>+60112897144</span>
          </div>
          <div className="contact-detail">
            <FaEnvelope className="contact-detail-icon" />
            <span>brookssophiae74@gmail.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
