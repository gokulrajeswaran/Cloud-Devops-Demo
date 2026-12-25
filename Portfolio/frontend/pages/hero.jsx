import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    const handleParallax = () => setOffset(window.pageYOffset);
    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      if (window.__lenis) window.__lenis.scrollTo(element, { duration: 1.6 });
      else element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Keep font, update base color to white
  const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

  return (
    <section
      id="home"
      // B&W: Background changed from blue to pure black
      style={{ backgroundColor: 'transparent' }}
      // B&W: Text color changed to pure white
      className="relative min-h-screen text-[#FFFFFF] flex items-center pt-24 md:pt-0 overflow-hidden"
    >
      {/* Ambient depth layers */}
      <div data-parallax="0.18" className="absolute -top-32 -left-32 w-[42rem] h-[42rem] pointer-events-none">
        <div className="orb orb-a w-full h-full" />
      </div>
      <div data-parallax="-0.12" className="absolute bottom-[-10rem] right-[-8rem] w-[36rem] h-[36rem] pointer-events-none">
        <div className="orb orb-b w-full h-full" />
      </div>

      {/* Background Decorative Parallax Text (Subtle white) */}
      <div
        style={{
          transform: `translateY(${offset * 0.3}px)`,
          ...sackersFont
        }}
        // B&W: text-white with very low opacity
        className="absolute top-40 right-[-10%] text-[20vw] text-white opacity-[0.03] select-none pointer-events-none whitespace-nowrap font-black"
      >
        CLOUD
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative z-10">

        {/* Left - Text Section */}
        <div
          style={{ transform: `translateY(${offset * -0.1}px)` }}
          className="text-center md:text-left order-2 md:order-1 transition-transform duration-75 ease-out"
        >
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 4rem)',
              ...sackersFont
            }}
            // B&W: Text changed to white
            className="font-black whitespace-nowrap tracking-[0.14em] leading-[1.1] text-[#FFFFFF]"

          >
            {'GOKULRAJ'.split('').map((c, i) => (
              <span key={i} className="hero-letter" style={{ animationDelay: `${0.25 + i * 0.08}s` }}>{c}</span>
            ))}
            <br />
          </h1>

          <p
            style={{ ...sackersFont }}
            className="hero-rise mt-8 text-lg md:text-xl opacity-90 tracking-[0.4em] uppercase" data-d="1.1"

            data-aos-delay="200"
          >
            MERN Stack & Cloud Engineer
          </p>

          {/* B&W: Line color updated to white */}
          <div className="hero-line mt-8 w-20 h-[1px] bg-[var(--accent)] md:mx-0 mx-auto" />

          <div className="hero-rise mt-12 flex flex-col sm:flex-row gap-6 justify-center md:justify-start" data-d="1.5">
            <button
              onClick={(e) => handleScroll(e, 'projects')}
              style={{
                ...sackersFont,
                // B&W: Primary button background is white
                backgroundColor: 'var(--accent)',
                color: '#0b0d12',
              }}
              // B&W: Border updated to white, hover styles inverted (white border, transparent bg, white text)
              className="group relative px-10 py-4 border border-[var(--accent)] overflow-hidden transition-all duration-500 hover:text-[var(--accent)] hover:bg-transparent hover:-translate-y-1 active:translate-y-0 cursor-pointer tracking-[0.3em] text-xs font-bold shadow-xl"
            >
              <span className="relative z-10">VIEW PROJECTS</span>
            </button>

            <a
              href="/gokulraj_pg_.pdf"
              download
              style={{ borderColor: 'rgba(255, 255, 255, 0.3)' }}
              className="px-10 py-4 border text-[#FFFFFF] hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/5 transition-all duration-300 text-center uppercase text-xs tracking-[0.2em] font-sans"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* Right - Image Section */}
        <div
          className="hero-rise flex justify-center md:justify-end order-1 md:order-2" data-d="0.5"

          data-aos-duration="1200"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-[var(--accent)]/10 blur-[90px] rounded-full" />
            <div
              style={{ borderColor: 'rgba(227, 207, 176, 0.3)' }}
              className="absolute -inset-8 border border-dashed rounded-full animate-[spin_30s_linear_infinite]"
            />
            <img
              src="/profile.png"
              alt="Gokul Raj"
              style={{
                width: 'clamp(280px, 45vw, 400px)',
                height: 'clamp(280px, 45vw, 400px)',
                borderColor: 'var(--accent)'
              }}
              className="relative object-cover border-2 shadow-2xl transition duration-700 ease-in-out group-hover:scale-[1.02]"
            />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-[var(--accent)] opacity-60 group-hover:w-28 group-hover:h-28 transition-all duration-500" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;