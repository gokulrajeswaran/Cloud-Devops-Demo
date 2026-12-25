import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

    return (
        <section
            id="about"
            style={{ backgroundColor: 'transparent' }}
            className="relative py-20 md:py-28 lg:py-32 overflow-hidden border-t border-white/5"
        >
            {/* Background Accent Text */}
            <div
                style={{ ...sackersFont }}
                className="absolute top-1/2 left-0 -translate-y-1/2 text-[18vw] opacity-[0.02] select-none pointer-events-none whitespace-nowrap text-white font-black"
            >
                JOURNEY
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">

                    {/* About Content */}
                    <div data-aos="fade-right">
                        <h1
                            style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', ...sackersFont }}
                            className="font-bold mb-6 md:mb-8 leading-tight tracking-wider text-white"
                        >
                            ABOUT ME
                        </h1>

                        <div className="space-y-5 md:space-y-6">
                            <p className="text-base md:text-lg lg:text-xl text-white opacity-80 font-sans font-light leading-relaxed">
                                I have successfully completed my
                                <span className="text-white font-medium"> Master of Computer Applications (MCA)</span>
                                {' '}and recently completed a 6-month internship at
                                <span className="text-white font-medium"> CloudsBySunil</span>,
                                where I gained hands-on experience working on real-world projects.
                            </p>

                            <p className="text-base md:text-lg text-white/70 font-sans font-light leading-relaxed">
                                I design and build applications from scratch, planning project architecture,
                                structuring databases, and developing full-stack solutions using the
                                <span className="text-white font-medium"> MERN Stack</span>.
                            </p>

                            <p className="text-base md:text-lg text-white/70 font-sans font-light leading-relaxed">
                                I have deployed websites in a
                                <span className="text-white font-medium"> VPC infrastructure</span>, with hands-on experience in
                                <span className="text-white font-medium"> VPC networking</span>,
                                <span className="text-white font-medium"> S3 web hosting</span>, and
                                <span className="text-white font-medium"> SSL / TLS</span>{' '}
                                to keep cloud deployments reliable, secure and protected.
                            </p>

                            <p className="text-base md:text-lg text-white/60 font-sans font-light leading-relaxed">
                                I am actively seeking MERN Stack and Cloud / DevOps opportunities where I can
                                apply my technical skills, contribute to meaningful projects,
                                and continue growing as an engineer.
                            </p>
                        </div>
                    </div>

                    {/* Education Timeline */}
                    <div data-aos="fade-left">
                        <div className="relative border-l-2 border-white/20 ml-2">

                            {/* MCA */}
                            <div className="relative mb-16 md:mb-24 pl-8 md:pl-12">
                                <div className="absolute -left-[9px] top-1 flex items-center">
                                    <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)] z-10 shrink-0" />
                                    <div className="ml-4 md:ml-6">
                                        <span
                                            style={{ ...sackersFont }}
                                            className="text-xs md:text-sm tracking-[0.3em] md:tracking-[0.4em] text-white font-bold whitespace-nowrap"
                                        >
                                            2024 — 2026
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-10 md:pt-12">
                                    <h3
                                        style={{ ...sackersFont }}
                                        className="text-2xl md:text-3xl lg:text-4xl font-black tracking-widest text-white mb-2 md:mb-3"
                                    >
                                        MCA
                                    </h3>

                                    <p className="text-white/80 font-sans text-base md:text-lg lg:text-xl font-light leading-relaxed">
                                        Mepco Schlenk Engineering College
                                    </p>

                                    <p className="text-white/40 font-sans text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.3em] mt-3 md:mt-4 border-l border-white/30 pl-3 md:pl-4">
                                        Anna University | CGPA: 7.88
                                    </p>
                                </div>
                            </div>

                            {/* B.Sc IT */}
                            <div className="relative mb-8 md:mb-12 pl-8 md:pl-12">
                                <div className="absolute -left-[9px] top-1 flex items-center">
                                    <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.6)] z-10 shrink-0" />
                                    <div className="ml-4 md:ml-6">
                                        <span
                                            style={{ ...sackersFont }}
                                            className="text-xs md:text-sm tracking-[0.3em] md:tracking-[0.4em] text-white font-bold whitespace-nowrap"
                                        >
                                            2021 — 2024
                                        </span>
                                    </div>
                                </div>

                                <div className="pt-10 md:pt-12">
                                    <h3
                                        style={{ ...sackersFont }}
                                        className="text-2xl md:text-3xl lg:text-4xl font-black tracking-widest text-white mb-2 md:mb-3"
                                    >
                                        B.SC IT
                                    </h3>

                                    <p className="text-white/80 font-sans text-base md:text-lg lg:text-xl font-light leading-relaxed">
                                        VHNSN College, Virudhunagar
                                    </p>

                                    <p className="text-white/40 font-sans text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.3em] mt-3 md:mt-4 border-l border-white/30 pl-3 md:pl-4">
                                        MK University | CGPA: 7.8
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default About;