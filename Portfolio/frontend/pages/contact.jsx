import React, { useEffect, useState } from 'react';
import AOS from 'aos';    
import 'aos/dist/aos.css';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';     

const Contact = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        AOS.init({ duration: 1000, once: true });

        const handleMouseMove = (e) => {
            // Calculate mouse position relative to center of screen
            setMousePos({
                x: (e.clientX - window.innerWidth / 2) / 25,
                y: (e.clientY - window.innerHeight / 2) / 25,
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

    return (
        <section
            id="contact"
            style={{ backgroundColor: 'transparent' }} // Pure Black Theme
            className="min-h-screen text-white flex items-center px-6 md:px-20 relative overflow-hidden border-t border-white/5"
        >
            {/* 1. Background Watermark - Moves OPPOSITE to mouse */}
            <div
                style={{
                    ...sackersFont,
                    transform: `translate(${mousePos.x * -1.5}px, ${mousePos.y * -1.5}px)`
                }}
                className="absolute top-1/2 -translate-y-1/2 left-[-10%] text-[15vw] opacity-[0.02] select-none pointer-events-none whitespace-nowrap font-black transition-transform duration-500 ease-out"
            >
                GET IN TOUCH GET IN TOUCH
            </div>

            {/* 2. Floating Ambient Glow - Subtle White Glow */}
            <div
                style={{
                    transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)`,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)'
                }}
                className="absolute w-[800px] h-[800px] rounded-full pointer-events-none"
            />

            <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">

                {/* Left Side: Brand Text */}
                <div
                    className="flex flex-col justify-center transition-transform duration-300 ease-out"
                    style={{ transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
                     
                >
                    <h2 style={{ ...sackersFont }} className="text-xs uppercase tracking-[0.5em] text-white/40 mb-6">
                        Contact
                    </h2>
                    <h1
                        style={{ fontSize: 'clamp(3.5rem, 10vw, 5.5rem)', ...sackersFont }}
                        className="font-bold tracking-tighter mb-8 leading-[0.9] text-white"
                    >
                        LET'S <br /> <span className="text-white/20">CONNECT.</span>
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="w-8 h-[1px] bg-white/20"></span>
                        <span className="uppercase tracking-[0.3em] text-[10px] text-white/40">Virudhunagar, Tamil Nadu</span>
                    </div>
                </div>

                {/* Right Side: Interactive List */}
                <div
                    className="flex flex-col justify-center space-y-12"
                     
                    data-aos-delay="200"
                >
                    {/* Email Card */}
                    <div className="group border-b border-white/10 pb-6 hover:border-white/40 transition-all duration-500">
                        <p style={{ ...sackersFont }} className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4">Primary Email</p>
                        <a
                            href="mailto:gokul.riser@gmail.com"
                            className="text-xl md:text-2xl font-light tracking-wide flex items-center justify-between group text-white/80 hover:text-white hover:pl-2 transition-all duration-300"
                        >
                            gokul.riser@gmail.com
                            <FaArrowUpRightFromSquare className="text-sm opacity-0 group-hover:opacity-100 transition-all text-white/40" />
                        </a>
                    </div>

                    {/* Phone Card */}
                    <div className="group border-b border-white/10 pb-6 hover:border-white/40 transition-all duration-500">
                        <p style={{ ...sackersFont }} className="text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4">Phone Number</p>
                        <a
                            href="tel:+916381568982"
                            className="text-xl md:text-2xl font-light tracking-wide text-white/80 hover:text-white hover:pl-2 transition-all duration-300"
                        >
                            +91 6381568982
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;