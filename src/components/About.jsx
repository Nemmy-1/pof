import React from 'react';
import aboutImage from '../assets/Images/about-image.jpg';

const About = () => {
  return (
    <section className="about">
      <div className="about-content">
        <h2 className="section-title">About Me</h2>
        <div className="about-wrapper">
          <div className="about-image-container">
            <div className="image-frame">
              <img src={aboutImage} alt="Professional Trader" className="about-image" />
            </div>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <h3 className="about-subtitle">Expert Financial Markets Analyst</h3>
              <p>
                With years of experience in the financial markets, I specialize in forex and cryptocurrency trading.
                My approach combines technical analysis, market sentiment, and risk management to deliver consistent results.
              </p>
              <p>
                I provide trading signals, market analysis, and educational content to help traders navigate the
                complex world of financial markets. Whether you're a beginner or an experienced trader, I'm here
                to help you achieve your financial goals.
              </p>
              <ul className="about-highlights">
                <li>✓ 5+ Years Market Experience</li>
                <li>✓ Proven Trading Strategies</li>
                <li>✓ 24/7 Market Analysis</li>
                <li>✓ Educational Support</li>
              </ul>
            </div>
            <div className="skills-container">
              <h3 className="skills-title">Core Competencies</h3>
              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">Technical Analysis</span>
                  <span className="skill-percent">95%</span>
                </div>
                <div className="skill-bar-container">
                  <div className="skill-bar" style={{width: '95%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">Risk Management</span>
                  <span className="skill-percent">90%</span>
                </div>
                <div className="skill-bar-container">
                  <div className="skill-bar" style={{width: '90%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">Market Psychology</span>
                  <span className="skill-percent">88%</span>
                </div>
                <div className="skill-bar-container">
                  <div className="skill-bar" style={{width: '88%'}}></div>
                </div>
              </div>
              <div className="skill-item">
                <div className="skill-label-row">
                  <span className="skill-name">Crypto Trading</span>
                  <span className="skill-percent">92%</span>
                </div>
                <div className="skill-bar-container">
                  <div className="skill-bar" style={{width: '92%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
