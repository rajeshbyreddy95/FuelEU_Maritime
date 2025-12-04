import React, { useRef, useEffect } from 'react';

interface AboutProps {}

const About: React.FC<AboutProps> = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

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

    [headingRef, card1Ref, card2Ref, statsRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div ref={headingRef} data-animate className="text-center mb-16 opacity-0">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 font-display">
            About the Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Our platform helps maritime companies calculate GHG intensity, compare routes, evaluate compliance balance, bank surplus, and manage pooling under the FuelEU Maritime Regulation.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div ref={card1Ref} data-animate className="group opacity-0" style={{ transitionDelay: '100ms' }}>
            <div className="bg-gradient-to-br from-sky-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-sky-100 h-full">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-display">
                Route Analysis & Optimization
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Analyze your shipping routes with advanced GHG intensity calculations. Compare alternative routes to identify the most compliant and cost-effective options for your fleet.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div ref={card2Ref} data-animate className="group opacity-0" style={{ transitionDelay: '200ms' }}>
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-teal-100 h-full">
              <div className="text-5xl mb-4">🏦</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-display">
                Banking & Pooling Management
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Efficiently manage your compliance surplus through banking mechanisms and pooling arrangements. Monitor your compliance balance and make informed decisions on surplus allocation.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div ref={statsRef} data-animate className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-0" style={{ transitionDelay: '300ms' }}>
          <div className="text-center p-6 bg-sky-50 rounded-xl border border-sky-100">
            <p className="text-3xl font-bold text-sky-600 mb-2">100+</p>
            <p className="text-gray-700 font-medium">Maritime Companies</p>
          </div>
          <div className="text-center p-6 bg-teal-50 rounded-xl border border-teal-100">
            <p className="text-3xl font-bold text-teal-600 mb-2">99.9%</p>
            <p className="text-gray-700 font-medium">Uptime Guarantee</p>
          </div>
          <div className="text-center p-6 bg-cyan-50 rounded-xl border border-cyan-100">
            <p className="text-3xl font-bold text-cyan-600 mb-2">24/7</p>
            <p className="text-gray-700 font-medium">Expert Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
