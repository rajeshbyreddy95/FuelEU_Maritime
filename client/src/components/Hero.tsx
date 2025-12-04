import React, { useRef, useEffect } from 'react';

interface HeroProps {}

const Hero: React.FC<HeroProps> = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    [titleRef, subtitleRef, buttonsRef, pillsRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="relative bg-gradient-to-br from-sky-400 via-sky-500 to-blue-700 min-h-screen flex items-center overflow-hidden">
      {/* Flowing wave border with image inside - Hidden on mobile */}
       
       <svg width="700" height="800" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full pointer-events-none z-20 hidden md:block" preserveAspectRatio="none">
        <defs>
          <clipPath id="waveClip">
            <path d="M400 0 C280 60, 360 180, 260 240 C160 300, 240 340, 200 400 L400 400 L400 0" />
          </clipPath>
        </defs>
        
        {/* Image inside the wave shape */}
        <image 
          href="https://img.freepik.com/free-photo/aerial-view-cargo-ship-cargo-container-harbor_335224-1374.jpg?t=st=1764744867~exp=1764748467~hmac=b24610a8b58b3e43240f9db4fbd1365f772013bc11c66bb2c57d58f94355beb9&w=2000"
          x="90" 
          y="0" 
          width="400" 
          height="400"
          clipPath="url(#waveClip)"
          preserveAspectRatio="xMidYMid slice"
          className=''
          opacity="0.9"
          style={{ objectFit: "fill", cursor: "pointer", transformOrigin:'center center' }}
        />
        
        {/* Wave border stroke */}
        <path d="M400 0 C280 60, 360 180, 260 240 C160 300, 240 340, 200 400"
             fill="none" stroke="white" strokeWidth="1" opacity="0.9"/>
      </svg>

        

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative">
            <h1 ref={titleRef} data-animate className="text-xl md:text-6xl font-extrabold text-white mb-6 leading-tight font-display opacity-0 text-start">
              FuelEU Maritime Compliance <br /> Made Simple
            </h1>
            <p ref={subtitleRef} data-animate className="text-xl md:text-2xl text-sky-50 mb-8 leading-relaxed font-normal font-body opacity-0" style={{ transitionDelay: '100ms' }}>
              Analyze shipping routes, calculate GHG intensity, and manage compliance effortlessly.
            </p>

            {/* CTA Buttons */}
            <div ref={buttonsRef} data-animate className="flex flex-col sm:flex-row gap-4 mb-8 opacity-0" style={{ transitionDelay: '200ms' }}>
              <button className="bg-white text-sky-600 px-8 py-4 rounded-lg font-semibold hover:bg-sky-50 transition-all transform hover:scale-105 shadow-lg font-accent">
                Get Started
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-sky-600 transition-all transform hover:scale-105 font-accent" onClick={() => window.location.href='/learn-more'}>
                Learn More
              </button>
            </div>

            {/* Feature Pills */}
            <div ref={pillsRef} data-animate className="flex flex-wrap gap-3 opacity-0" style={{ transitionDelay: '300ms' }}>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                📊 Real-time Analytics
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                🔒 Secure & Compliant
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                ⚡ Fast Performance
              </div>
            </div>
          </div>

          {/* Right Image Section - Now inside SVG */}
          <div className="animate-float">
            <div className="relative">
              {/* Image is now clipped inside the wave SVG above */}
            </div>
          </div>
        </div>
      </div>

      {/* Wave SVG at bottom */}
      {/* <div className="absolute bottom-0 left-0 w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          className="w-full h-auto"
        >
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,288L26.7,288C53.3,288,107,288,160,245.3C213.3,203,267,117,320,101.3C373.3,85,427,139,480,154.7C533.3,171,587,149,640,144C693.3,139,747,149,800,160C853.3,171,907,181,960,186.7C1013.3,192,1067,192,1120,165.3C1173.3,139,1227,85,1280,80C1333.3,75,1387,117,1413,138.7L1440,160L1440,320L1413.3,320C1386.7,320,1333,320,1280,320C1226.7,320,1173,320,1120,320C1066.7,320,1013,320,960,320C906.7,320,853,320,800,320C746.7,320,693,320,640,320C586.7,320,533,320,480,320C426.7,320,373,320,320,320C266.7,320,213,320,160,320C106.7,320,53,320,27,320L0,320Z"
          ></path>
        </svg>
      </div> */}
    </section>
  );
};

export default Hero;
