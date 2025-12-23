import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";
import { FaHome, FaInfoCircle, FaServicestack, FaPhone, FaTimes, FaBars } from "react-icons/fa";

function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
			<div className="nav-container">
				<NavLink to="/" className="logo">
					<span className="logo-text">Portfolio</span>
					<span className="logo-dot">.</span>
				</NavLink>

				<div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
					{menuOpen ? <FaTimes /> : <FaBars />}
				</div>

				<ul className={`nav-links ${menuOpen ? "open" : ""}`}>
					<li>
						<NavLink to="/" onClick={() => setMenuOpen(false)}>
							<FaHome /> <span>Home</span>
						</NavLink>
					</li>
					<li>
						<NavLink to="/about" onClick={() => setMenuOpen(false)}>
							<FaInfoCircle /> <span>About</span>
						</NavLink>
					</li>
					<li>
						<NavLink to="/services" onClick={() => setMenuOpen(false)}>
							<FaServicestack /> <span>Services</span>
						</NavLink>
					</li>
					<li>
						<NavLink to="/contact" onClick={() => setMenuOpen(false)}>
							<FaPhone /> <span>Contact</span>
						</NavLink>
					</li>
				</ul>
			</div>
		</nav>
	);
}

export default Navbar;
