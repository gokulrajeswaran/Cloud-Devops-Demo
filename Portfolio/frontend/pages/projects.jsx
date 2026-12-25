import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const Projects = () => {
    const sackersFont = { fontFamily: 'SackersGothic, sans-serif' };

    const projectData = [
        // {
        //     title: 'AL AMAL Website',
        //     description: 'A modern web application developed with a focus on high-performance frontend architecture and professional styling.',
        //     tech: ['ReactJS', 'Tailwind CSS', 'Vite'],
        //     github: '#',
        //     live: 'http://alamal.me',
        //     images: ['/projects/Alamal/1.png'],
        // },
        {
            title: 'Clinic Management System',
            description: 'A comprehensive administrative dashboard for hospital operations, managing inpatient data and medical records.',
            tech: ['React JS', 'Node.js', 'MongoDB', 'Express'],
            github: '#',
            live: 'https://clinic-dup0.onrender.com/',
            images: ['/projects/Clinic/1.png'],
        },
        {
            title: 'Sri Dharshana Ayush',
            description: 'A professional directory and service platform for natural therapies, featuring a modern responsive layout.',
            tech: ['React JS', 'Tailwind CSS', 'Framer Motion'],
            github: '#',
            live: '#',
            images: ['/projects/Sridharshana/1.png', '/projects/Sridharshana/2.png'],
        },
        {
            title: 'Sri Dharshana E-com',
            description: 'A full-featured e-commerce extension for Ayurvedic products, integrated with order tracking and administrative controls.',
            tech: ['MERN Stack', 'Redux Toolkit', 'Tailwind'],
            github: '#',
            live: '#',
            images: ['/projects/Sridharshana Ecom/1.png'],
        },
    ];

    return (
        <section
            id="projects"
            style={{ backgroundColor: 'transparent' }}
            className="min-h-screen text-white py-16 md:py-24 px-4 sm:px-6 relative overflow-hidden border-t border-white/5"
        >
            {/* Background Decorative Text */}
            <div
                style={{ ...sackersFont }}
                className="absolute top-20 left-1/2 -translate-x-1/2 text-[18vw] opacity-[0.015] select-none pointer-events-none whitespace-nowrap font-black"
            >
                WORKS
            </div>

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Header */}
                <div className="mb-12 md:mb-20 text-center" data-aos="fade-up">
                    <h1
                        style={{ fontSize: 'clamp(2rem, 8vw, 3rem)', ...sackersFont }}
                        className="font-black tracking-tight uppercase leading-none text-white mb-6 md:mb-8"
                    >
                        Projects
                    </h1>
                    <div className="h-[1px] w-20 md:w-24 bg-white/20 mx-auto" />
                </div>

                {/* Project Grid — 1 col on mobile, 2 on md+ */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10">
                    {projectData.map((project, index) => (
                        <div
                            key={index}
                            data-aos="fade-up"
                            data-aos-delay={index * 80}
                            className="bg-[#111111] border border-white/10 overflow-hidden group hover:border-white/40 transition-all duration-500 flex flex-col"
                        >
                            {/* Image Slider */}
                            <div className="h-44 sm:h-52 md:h-56 lg:h-64 relative overflow-hidden bg-[#0a0a0a]">
                                <Swiper
                                    modules={[Pagination, Autoplay, EffectFade]}
                                    pagination={{ clickable: true }}
                                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                                    effect="fade"
                                    fadeEffect={{ crossFade: true }}
                                    className="h-full w-full"
                                >
                                    {project.images.map((img, iIndex) => (
                                        <SwiperSlide key={iIndex} className="flex items-center justify-center">
                                            <img
                                                src={img}
                                                alt={`${project.title} preview ${iIndex + 1}`}
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700"
                                                onError={(e) => { e.target.src = ''; }}
                                            />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                            </div>

                            {/* Content */}
                            <div className="p-5 sm:p-6 md:p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-3 md:mb-4 gap-2">
                                    <h3 className="text-base md:text-xl font-bold text-white tracking-tight font-sans break-words leading-snug">
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-3 md:gap-4 pt-1 shrink-0">
                                        {project.github !== '#' && (
                                            <a href={project.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                                                <FaGithub size={17} />
                                            </a>
                                        )}
                                        {project.live !== '#' && (
                                            <a href={project.live} target="_blank" rel="noreferrer" className="text-white/40 hover:text-white transition-colors">
                                                <FaExternalLinkAlt size={15} />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <p className="text-white/60 text-sm leading-relaxed mb-5 md:mb-8 flex-grow font-light">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tag, tIndex) => (
                                        <span
                                            key={tIndex}
                                            className="text-[8px] md:text-[9px] font-medium uppercase tracking-[0.15em] px-2 md:px-3 py-1 bg-white/5 text-white/40 border border-white/5"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx="true">{`
                .swiper-pagination-bullet { background: white !important; opacity: 0.2; width: 6px; height: 6px; }
                .swiper-pagination-bullet-active { opacity: 1 !important; width: 12px; border-radius: 3px; }
            `}</style>
        </section>
    );
};

export default Projects;