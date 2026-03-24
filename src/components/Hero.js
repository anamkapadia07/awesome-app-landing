import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <h1>Awesome App</h1>
      <h2>App Landing Template</h2>
      <p>
        An awesome landing page template to showcase your app features, amenities,
        pricing, user testimonials and download links.
      </p>
      <ul>
        <li>Amazing Design to Present Your App</li>
        <li>Fully Responsive and Powered by Bootstrap & Pexels</li>
        <li>Very Easy to Customize and Setup</li>
      </ul>
      <button className="btn">START EXPLORING</button>
    </section>
  );
};

export default Hero;