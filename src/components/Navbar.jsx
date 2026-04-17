import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="logo gold">V4 GRAND</div>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/rooms">Rooms</Link></li>
          <li><Link to="/suites">Suites</Link></li>
          <li><Link to="/dining">Dining</Link></li>
          <li><Link to="/experiences">Experiences</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><button className="btn-primary small">Reserve</button></li>
        </ul>

        <div
          className={`hamburger ${menuOpen ? "toggle" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          width: 100%;
          padding: 24px 80px;
          z-index: 1000;
          transition: 0.4s ease;
        }

        .navbar.scrolled {
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.6);
        }

        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-weight: 700;
          letter-spacing: 2px;
          font-size: 24px;
        }

        .nav-links {
          display: flex;
          gap: 35px;
          list-style: none;
          align-items: center;
        }

        .nav-links a {
          position: relative;
          font-weight: 500;
          font-size: 16px;
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -6px;
          width: 0;
          height: 2px;
          background: #d4af37;
          transition: 0.4s;
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        .hamburger {
          display: none;
          flex-direction: column;
          gap: 6px;
          cursor: pointer;
        }

        .hamburger span {
          width: 28px;
          height: 3px;
          background: white;
        }

        /* Tablet responsiveness */
        @media(max-width: 1024px){
          .navbar {
            padding: 20px 40px;
          }
          
          .logo {
            font-size: 22px;
          }
          
          .nav-links {
            gap: 25px;
          }
          
          .nav-links a {
            font-size: 15px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:900px){
          .navbar {
            padding: 18px 20px;
          }
          
          .logo {
            font-size: 20px;
          }
          
          .nav-links{
            position: fixed;
            right: -100%;
            top: 0;
            height: 100vh;
            width: 280px;
            background: #111;
            flex-direction: column;
            justify-content: center;
            gap: 30px;
            transition: 0.5s;
            z-index: 1001;
          }
          
          .nav-links.active{
            right: 0;
          }
          
          .hamburger{
            display: flex;
            z-index: 1002;
          }
          
          .hamburger span {
            width: 24px;
            height: 3px;
          }
          
          .nav-links li button {
            width: 100%;
            text-align: center;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width: 576px){
          .navbar {
            padding: 15px;
          }
          
          .logo {
            font-size: 18px;
          }
          
          .nav-links {
            width: 250px;
            gap: 20px;
          }
          
          .nav-links a {
            font-size: 14px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;