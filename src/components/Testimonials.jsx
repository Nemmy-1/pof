import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "John R. Martins",
      role: "Forex Trader",
      text: "The trading signals are incredibly accurate! I've seen a significant improvement in my trading performance since following this expert's advice.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Henderson",
      role: "Crypto Investor",
      text: "Excellent market analysis and timely updates. The educational content has helped me understand crypto trading much better.",
      rating: 5
    },
    {
      id: 3,
      name: "alex M. Brown",
      role: "Day Trader",
      text: "Professional, reliable, and always available to answer questions. The risk management strategies have saved me from major losses.",
      rating: 5
    },
    {
      id: 4,
      name: "Grace Riner",
      role: "Beginner Trader",
      text: "As a beginner, I found the guidance invaluable. The step-by-step approach made forex trading less intimidating.",
      rating: 5
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-content">
        <h2 className="section-title">What Clients Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.name.charAt(0)}</div>
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
