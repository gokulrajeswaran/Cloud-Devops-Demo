import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = (e, id) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            if (window.__lenis) window.__lenis.scrollTo(element, { duration: 1.6 });
            else element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            window.history.pushState(null, '', `/#${id}`);
            setIsOpen(false);
        }
    };

    const navLinks = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Experience', id: 'experience' },
        { name: 'Certificates', id: 'certificates' },
        { name: 'Skills', id: 'skills' },
        { name: 'Projects', id: 'projects' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <nav
            style={{
                // B&W: Background changed to pure black
                backgroundColor: 'rgba(11,13,18,0.65)', backdropFilter: 'blur(14px)',
                // B&W: Border updated to a subtle white
                borderColor: 'rgba(255, 255, 255, 0.1)'
            }}
            className="fixed top-0 left-0 right-0 z-50 h-16 border-b backdrop-blur-md bg-opacity-80"
        >
            <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">

                {/* Logo - Uses Pure White */}
                <a
                    href="#home"
                    onClick={(e) => handleScroll(e, 'home')}
                    style={{
                        fontFamily: 'SackersGothic, sans-serif',
                        color: '#FFFFFF'
                    }}
                    className="text-lg tracking-[0.2em] cursor-pointer whitespace-nowrap uppercase font-black"
                >
                    Gokulraj Eswaran
                </a>

                {/* Desktop Nav Links */}
                <div className="hidden md:flex gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={(e) => handleScroll(e, link.id)}
                            // B&W: Text updated to white
                            className="relative group py-2 text-[13px] font-medium tracking-widest text-[#FFFFFF] opacity-70 hover:opacity-100 transition-all duration-300 uppercase font-sans"
                        >
                            {link.name}

                            {/* Underline Animation in White */}
                            <span
                                className="absolute bottom-0 left-1/2 w-0 h-[1.5px] bg-[#FFFFFF] transition-all duration-300 ease-out group-hover:w-full group-hover:left-0"
                            />
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden flex flex-col gap-1.5 z-50"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {/* B&W: Hamburger bars updated to white background */}
                    <span style={{ backgroundColor: '#FFFFFF' }} className={`w-6 h-0.5 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span style={{ backgroundColor: '#FFFFFF' }} className={`w-6 h-0.5 transition-all ${isOpen ? 'opacity-0' : ''}`} />
                    <span style={{ backgroundColor: '#FFFFFF' }} className={`w-6 h-0.5 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>

                {/* Mobile Dropdown Menu */}
                <div
                    // B&W: Full-screen menu background changed to black
                    style={{ backgroundColor: '#0b0d12' }}
                    className={`absolute top-0 left-0 w-full h-screen flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.id}
                            href={`#${link.id}`}
                            onClick={(e) => handleScroll(e, link.id)}
                            // B&W: Mobile link text updated to white
                            className="relative group text-xl tracking-[0.2em] text-[#FFFFFF] uppercase font-sans"
                        >
                            {link.name}
                            <span
                                className="absolute -bottom-2 left-1/2 w-0 h-[2px] bg-[#FFFFFF] transition-all duration-300 ease-out group-hover:w-full group-hover:left-0"
                            />
                        </a>
                    ))}
                </div>

            </div>
        </nav>
    );
};

export default Navbar;