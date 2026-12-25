import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Experience = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

    return (
        <section
            id="experience"
            style={{ backgroundColor: 'transparent' }}
            className="min-h-screen text-white flex items-center py-20 md:py-24 px-4 sm:px-6 overflow-hidden relative border-t border-white/5"
        >
            <div className="mx-auto max-w-5xl w-full relative z-10">

                <div className="mb-14 md:mb-20" data-aos="fade-up">
                    <h1
                        style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', ...sackersFont }}
                        className="font-black tracking-tight uppercase leading-none text-white text-center"
                    >
                        EXPERIENCE.
                    </h1>
                    <div className="h-[1px] w-20 md:w-24 bg-white/20 mt-8 md:mt-10 mx-auto" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">

                    {/* Left Side — meta info */}
                    <div
                        className="md:col-span-4 border-l border-white/10 pl-6 md:pl-8"
                        data-aos="fade-right"
                    >
                        <span
                            style={{ ...sackersFont }}
                            className="text-xs md:text-sm tracking-[0.25em] md:tracking-[0.3em] text-white/40 block mb-2"
                        >
                            Dec 2025 — May 2026
                        </span>

                        <h3
                            style={{ ...sackersFont }}
                            className="text-xl md:text-2xl font-bold text-white mb-2"
                        >
                            CloudsBySunil
                        </h3>

                        <p className="text-[11px] uppercase tracking-widest text-white/60 mb-5 md:mb-6">
                            Full Stack Developer Intern
                        </p>

                        <div className="space-y-2 md:space-y-3 opacity-40 text-[9px] md:text-[10px] tracking-[0.2em] uppercase font-sans">
                            <p>• MERN Stack</p>
                            <p>• System Architecture</p>
                            <p>• VPC Networking</p>
                            <p>• S3 Web Hosting</p>
                            <p>• SSL / TLS</p>
                            <p>• Full Stack Development</p>
                        </div>
                    </div>

                    {/* Right Side — description */}
                    <div
                        className="md:col-span-8 space-y-6 md:space-y-8"
                        data-aos="fade-left"
                        data-aos-delay="100"
                    >
                        <div className="space-y-5 md:space-y-6 text-white/70 font-sans font-light text-base md:text-lg leading-relaxed">

                            <p>
                                Successfully completed a
                                <span className="text-white font-medium"> 6-month internship </span>
                                at
                                <span className="text-white font-medium"> CloudsBySunil</span>,
                                gaining hands-on experience in full-stack web development and
                                real-world software projects.
                            </p>

                            <p>
                                Developed
                                <span className="text-white font-medium"> portfolio websites</span>
                                and
                                <span className="text-white font-medium"> e-commerce platforms</span>,
                                showcasing services online and supporting product management,
                                online ordering, and sales operations.
                            </p>

                            <p>
                                Deployed websites in a
                                <span className="text-white font-medium"> VPC infrastructure</span>. Worked with
                                <span className="text-white font-medium"> VPC networking</span>, hosted websites on
                                <span className="text-white font-medium"> Amazon S3</span>, and secured them with
                                <span className="text-white font-medium"> SSL / TLS</span>{' '}
                                to keep cloud deployments reliable and protected.
                            </p>

                            <p>
                                Worked extensively with the
                                <span className="text-white font-medium"> MERN Stack</span>,
                                contributing to frontend development, backend APIs, database design,
                                deployment, and system architecture.
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Experience;