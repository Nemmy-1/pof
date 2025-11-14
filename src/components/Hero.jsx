import React from 'react';
import { FaChartLine, FaBitcoin, FaWarehouse } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-icon"></div>
        <h1 className="hero-title">Professional Real Estate Investor & Crypto Trader</h1>
        <p className="hero-subtitle">Transforming Markets into Opportunities</p>
        <div className="hero-stats">
          <div className="stat-card">
            <FaChartLine className="stat-icon" />
            <h3>Expert Analysis</h3>
            <p>Technical & Fundamental</p>
          </div>
          <div className="stat-card">
            <FaBitcoin className="stat-icon" />
            <h3>Crypto Trading</h3>
            <p>Bitcoin & Altcoins</p>
          </div>
          <div className="stat-card">
            <FaWarehouse className="stat-icon" />
            <h3>Real Estate</h3>
            <p>Housing Market</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
