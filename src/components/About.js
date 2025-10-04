import React from 'react';
import './About.css';

const IndividualInvestorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="audience-icon">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const FinancialAdvisorIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="audience-icon">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <path d="m22 7-1.205 1.205a2.5 2.5 0 0 1-3.59 0L16 7" />
  </svg>
);

const StudentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="audience-icon">
    <path d="M4 19.5 A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const About = () => {
  return (
    <>
      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="testimonials-container">
          <h2 className="testimonials-title">Trusted by Disciplined Investors Worldwide</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-quote">"ForSight provides what I've always wanted: a single, high-signal view that combines AI research and my own analysis. I can see the full analysis, trust the sources, and then make my own decision. It's a game-changer."</p>
              <div className="testimonial-author">
                <div className="author-avatar">AG</div>
                <div className="author-info">
                  <div className="author-name">Alex G.</div>
                  <div className="author-title">Private Investor</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-quote">"The ability to quickly verify fundamentals has cut my research time in half. ForSight is an indispensable part of my toolkit."</p>
              <div className="testimonial-author">
                <div className="author-avatar">SK</div>
                <div className="author-info">
                  <div className="author-name">Sarah K.</div>
                  <div className="author-title">Financial Advisor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy-section">
        <div className="philosophy-container">
          <div className="philosophy-visual">
            <div className="philosophy-image-placeholder">
              <span>Person working on laptop</span>
            </div>
          </div>
          <div className="philosophy-content">
            <h2 className="philosophy-title">AI-Powered Analysis, Human-Led Decisions</h2>
            <p className="philosophy-description">Our system isn't a 'black box'. It's a thinking and research partner designed to augment your judgment, not replace it. We provide transparent, AI-driven insights, but you are always in control of the assumptions and the final decision. We believe the best outcomes happen at the intersection of machine intelligence and human wisdom.</p>
          </div>
        </div>
      </section>
      
      {/* Target Audience Section */}
      <section className="audience-section">
        <div className="audience-container">
          <div className="audience-grid">
            <div className="audience-card">
              <IndividualInvestorIcon />
              <h3 className="audience-title">For Individual Investors</h3>
              <p className="audience-description">Gain a professional-grade edge. Access institutional-quality data and analysis, simplified for your personal investment journey.</p>
            </div>
            <div className="audience-card audience-featured">
              <FinancialAdvisorIcon />
              <h3 className="audience-title">For Financial Advisors</h3>
              <p className="audience-description">Enhance client conversations and streamline your research process. Use our transparent reports to build trust and make data-backed recommendations.</p>
            </div>
            <div className="audience-card">
              <StudentIcon />
              <h3 className="audience-title">For Students & Academics</h3>
              <p className="audience-description">The perfect tool for studying finance and applying valuation theory. Learn with real-world data and interactive models.</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Final CTA Section */}
      <section className="final-cta-section">
        <div className="final-cta-container">
          <h2 className="final-cta-title">Automate Your Research. Amplify Your Insight.</h2>
          <p className="final-cta-subtitle">Stop drowning in data. Start making confident, informed investment decisions today.</p>
          <button className="final-cta-button">Start Your Free Trial</button>
        </div>
      </section>
    </>
  );
};

export default About;
