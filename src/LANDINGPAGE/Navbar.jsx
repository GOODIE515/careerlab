import React, { useState } from "react";
import { FaHamburger } from "react-icons/fa";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    // Close menu when a link is clicked
    const closeMenu = () => {
        setMenuOpen(false);
    };
    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Logo */}
                <div className="logo">
                    <div className="logo-icon">📄</div>
                    <span>Career<span className="blue">PositioningLab</span></span>
                </div>

                {/* Links */}
                <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                    <li><a href="#home" onClick={closeMenu}>Home</a></li>
                    <li><a href="#about" onClick={closeMenu}>About</a></li>
                    <li><a href="#services" onClick={closeMenu}>Services</a></li>
                    <li><a href="#why" onClick={closeMenu}>Why Me</a></li>
                    <li><a href="#results" onClick={closeMenu}>Results</a></li>
                </ul>

                {/* Buttons */}
                <div className="nav-buttons">
                    <a href="https://wa.me/2347057578504?text=I%20want%20to%20book%20a%20consultation%20for%20..."
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu} className="consult">Book Consultation</a>

                    <a className="audit-btn"
                        href="https://wa.me/2347057578504?text=I%20want%20the%20free%20audit%20for%20my%20CV"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeMenu}
                    >
                        Free Audit
                    </a>
                </div>

                <div className="ham" onClick={() => setMenuOpen(!menuOpen)}>
                    <FaHamburger />
                </div>


            </div>
        </nav>
    );
};

export default Navbar;