import React, { useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Certificates = () => {
    // Refs for scrolling fallback behavior if browser hash-scroll is finicky with animations
    const certRefs = {
        intern: useRef(null),
        nptel: useRef(null),
        aj: useRef(null)
    };

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });

        // Function to handle scroll-to-hash with custom timing
        const handleHashScroll = () => {
            const hash = window.location.hash.replace('#', '');
            if (hash && certRefs[hash]?.current) {
                setTimeout(() => {
                    certRefs[hash].current.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                    });
                }, 300); // Small delay to let AOS/DOM settle
            }
        };

        // Listen for load and hashchange events
        window.addEventListener('load', handleHashScroll);
        window.addEventListener('hashchange', handleHashScroll);

        // Immediate check in case page is already loaded with a hash
        handleHashScroll();

        return () => {
            window.removeEventListener('load', handleHashScroll);
            window.removeEventListener('hashchange', handleHashScroll);
        };
    }, []);

    const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

    const certificatesList = [
        {
            id: 'intern',
            ref: certRefs.intern,
            title: 'Full Stack Developer Intern',
            issuer: 'CloudsBySunil',
            date: 'Dec 2025 — May 2026',
            imagePath: '/certificates/intern.jpg',
            description: 'Verification of professional internship completing core MERN stack development, AWS hosting configurations, and architecture deployment tasks.',
            tags: ['MERN Stack', 'VPC Networking', 'System Deployment']
        },
        {
            id: 'nptel',
            ref: certRefs.nptel,
            title: 'NPTEL Certification',
            issuer: 'IIT / Swayam',
            date: 'Completed 2025',
            imagePath: '/certificates/nptel.jpg',
            description: 'Programming in Java ',
            tags: ['Java programming', 'Object-Oriented Programming']
        },
        {
            id: 'aj',
            ref: certRefs.aj,
            title: '2ND PRIZE - WEB DESIGNING',
            issuer: 'ANJAC College',
            date: 'Secured in 2023',
            imagePath: '/certificates/aj.jpeg',
            description: 'Secured second prize in the Web Designing competition held at Ayya Nadar Janaki Ammal (ANJAC) College',
            tags: ['Web Design', 'UI / UX Design', 'Frontend Development']
        }
    ];

    return (
        <section
            id="certificates"
            style={{ backgroundColor: 'transparent' }}
            className="min-h-screen text-white flex items-center py-20 md:py-24 px-4 sm:px-6 overflow-hidden relative border-t border-white/5"
        >
            <div className="mx-auto max-w-5xl w-full relative z-10">

                {/* Section Header */}
                <div className="mb-14 md:mb-20" data-aos="fade-up">
                    <h1
                        style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', ...sackersFont }}
                        className="font-black tracking-tight uppercase leading-none text-white text-center"
                    >
                        CERTIFICATIONS.
                    </h1>
                    <div className="h-[1px] w-20 md:w-24 bg-white/20 mt-8 md:mt-10 mx-auto" />
                </div>

                {/* Certificates Grid */}
                <div className="space-y-16 md:space-y-24">
                    {certificatesList.map((cert, index) => (
                        <div
                            key={cert.id}
                            id={cert.id}
                            ref={cert.ref}
                            className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pt-10 border-t border-white/5 first:border-0 scroll-mt-24"
                        >
                            {/* Left Side — Meta Info */}
                            <div
                                className="md:col-span-4 border-l border-white/10 pl-6 md:pl-8 flex flex-col justify-between"
                                data-aos="fade-right"
                            >
                                <div>
                                    <span
                                        style={{ ...sackersFont }}
                                        className="text-xs md:text-sm tracking-[0.25em] md:tracking-[0.3em] text-white/40 block mb-2"
                                    >
                                        {cert.date}
                                    </span>

                                    <h3
                                        style={{ ...sackersFont }}
                                        className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight"
                                    >
                                        {cert.title}
                                    </h3>

                                    <p className="text-[11px] uppercase tracking-widest text-white/60 mb-5 md:mb-6">
                                        {cert.issuer}
                                    </p>

                                    <p className="text-white/70 font-sans font-light text-sm md:text-base leading-relaxed mb-6">
                                        {cert.description}
                                    </p>
                                </div>

                                <div className="space-y-2 md:space-y-3 opacity-40 text-[9px] md:text-[10px] tracking-[0.2em] uppercase font-sans">
                                    {cert.tags.map((tag, i) => (
                                        <p key={i}>• {tag}</p>
                                    ))}
                                </div>
                            </div>

                            {/* Right Side — Image Wrapper */}
                            <div
                                className="md:col-span-8 flex justify-center items-center"
                                data-aos="fade-left"
                                data-aos-delay="100"
                            >
                                <div className="w-full h-auto overflow-hidden rounded border border-white/10 bg-neutral-900 group relative transition-all duration-500 hover:border-white/30 shadow-[0_0_50px_-12px_rgba(255,255,255,0.05)]">
                                    <img
                                        src={cert.imagePath}
                                        alt={`${cert.title} certificate`}
                                        className="w-full h-auto object-cover opacity-85 group-hover:opacity-100 transition-all duration-700 ease-out group-hover:scale-[1.02]"
                                        loading="lazy"
                                    />
                                    {/* Subtle Overlay Highlight */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Certificates;