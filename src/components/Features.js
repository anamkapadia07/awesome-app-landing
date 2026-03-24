import React from 'react';
import FeatureCard from './FeatureCard';
import './Features.css';

const Features = () => {
  const featuresData = [
    {
      title: 'Showcase Your App',
      description: 'Showcase your app in style with this professional looking template.'
    },
    {
      title: 'Easy to Customize',
      description: 'Easily customize the text and replace the images to suit your own app.'
    },
    {
      title: 'Unlimited Colors',
      description: 'Easily change the colors in CSS that can go well with your branding.'
    },
    {
      title: 'Responsive. HTML5, CSS3',
      description: 'Our template is 100% responsive and built with modern standards.'
    },
    {
      title: 'Designed to Convert',
      description: 'Designed to engage your users and increase your conversion.'
    },
    {
      title: 'With no Boundaries',
      description: 'Use Bootstrap and Pexels to add additional components.'
    }
  ];

  return (
    <section className="features">
      <div className="features-grid">
        {featuresData.map((feature, index) => (
          <FeatureCard key={index} title={feature.title} description={feature.description} />
        ))}
      </div>
    </section>
  );
};

export default Features;