import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaHome,
  FaGraduationCap,
  FaFolderOpen,
  FaEnvelope,
  FaFilePdf,
  FaGithub,
  FaLinkedin,
  FaBriefcase,
  FaBars,
  FaSun,
  FaMoon,
} from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Auto-close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Mobile hamburger icon */}
      <div className="navbar-hamburger" onClick={() => setIsOpen(!isOpen)}>
        <FaBars />
      </div>

      {/* Sidebar */}
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Top navigation */}
        <div className="sidebar-top">
          <Link to="/" className="sidebar-link" onClick={() => setIsOpen(false)}><FaHome /></Link>
          <Link to="/education" className="sidebar-link" onClick={() => setIsOpen(false)}><FaGraduationCap /></Link>
          <Link to="/projects" className="sidebar-link" onClick={() => setIsOpen(false)}><FaFolderOpen /></Link>
          <Link to="/work" className="sidebar-link" onClick={() => setIsOpen(false)}><FaBriefcase /></Link>
        </div>

        {/* Bottom external links */}
        <div className="sidebar-bottom">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <FaSun /> : <FaMoon />}
          </button>
          <a href="mailto:j.caron@ufl.edu" className="sidebar-link" target="_blank" rel="noopener noreferrer"><FaEnvelope /></a>
          <a href="/Joshua_Caron_Resume.pdf" className="sidebar-link" target="_blank" rel="noopener noreferrer"><FaFilePdf /></a>
          <a href="https://github.com/josh-caron" className="sidebar-link" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href="https://linkedin.com/in/-joshuacaron-" className="sidebar-link" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
