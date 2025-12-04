import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface FeaturesProps {}

const Features: React.FC<FeaturesProps> = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    [headingRef, cardsRef, ctaRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);
  const features = [
    {
      icon: '🗺️',
      title: 'Route Analysis',
      description: 'Advanced route planning with real-time GHG intensity calculations to optimize your shipping operations.',
      path: '/route-analysis',
    },
    {
      icon: '📊',
      title: 'GHG Comparison',
      description: 'Compare greenhouse gas emissions across different routes and fuel types with detailed analytics.',
      path: '/ghg-comparison',
    },
    {
      icon: '🏦',
      title: 'Banking & Pooling',
      description: 'Manage compliance surplus through banking mechanisms and collaborate with pooling arrangements.',
      path: '/banking-pooling',
    },
    {
      icon: '📋',
      title: 'Compliance Reporting',
      description: 'Generate automated compliance reports and documentation for regulatory requirements.',
      path: '/compliance-reporting',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headingRef} data-animate className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-display">
            Key Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to ensure FuelEU Maritime compliance
          </p>
        </div>

        {/* Features Grid */}
        <div ref={cardsRef} data-animate className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 opacity-0" style={{ transitionDelay: '100ms' }}>
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.path}
              className="animate-fade-up group block"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 hover:bg-gradient-to-br hover:from-sky-50 hover:to-blue-50 border border-gray-100 hover:border-sky-200 h-full flex flex-col cursor-pointer">
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 font-display">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed flex-grow">
                  {feature.description}
                </p>
                <div className="mt-4 flex items-center text-sky-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  View Page
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div ref={ctaRef} data-animate className="mt-20 text-center opacity-0" style={{ transitionDelay: '200ms' }}>
          <p className="text-lg text-gray-600 mb-6">
            Ready to streamline your maritime compliance?
          </p>
          <button className="bg-gradient-to-r from-sky-600 to-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:from-sky-700 hover:to-blue-700 transition-all transform hover:scale-105 shadow-lg font-accent">
            Start Your Free Trial
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
