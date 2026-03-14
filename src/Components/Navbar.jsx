import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <div className="logo">PRAJOT<span>.DEV</span></div>

                {/* Hamburger Icon */}
                <div className={`menu-icon ${isMobileOpen ? 'open' : ''}`} onClick={() => setIsMobileOpen(!isMobileOpen)}>
                    <div className="bar1"></div>
                    <div className="bar2"></div>
                    <div className="bar3"></div>
                </div>

                <ul className={`nav-links ${isMobileOpen ? 'mobile-active' : ''}`}>
                    <li><a href="#home" onClick={() => setIsMobileOpen(false)}>Home</a></li>
                    <li><a href="#features" onClick={() => setIsMobileOpen(false)}>Hover Effects</a></li>
                    <li><a href="#responsive" onClick={() => setIsMobileOpen(false)}>Responsiveness</a></li>
                    <li><a href="#contact" className="nav-cta" onClick={() => setIsMobileOpen(false)}>Contact</a></li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;