import React from "react";
import { Link } from "react-router-dom";

const Suites = () => {
  return (
    <>
      <section className="suites-section">
        <div className="suites-container">

          <div className="suites-left fade-left">
            <h5 className="gold">PREMIUM SUITES</h5>
            <h2>
              The Ultimate Expression
              <span className="gold"> Of Luxury</span>
            </h2>

            <p>
              Our signature suites redefine indulgence. Private lounges,
              marble bathrooms, curated art pieces, and personal butler service.
            </p>

            <ul>
              <li>✔ Private Dining Space</li>
              <li>✔ Jacuzzi & Spa Bath</li>
              <li>✔ VIP Airport Transfer</li>
              <li>✔ Exclusive Lounge Access</li>
            </ul>

            <Link to="/suites">
              <button className="btn-primary">Explore Suites</button>
            </Link>
          </div>

          <div className="suites-right fade-right">
            <img src="https://images.unsplash.com/photo-1590490360182-c33d57733427" />
          </div>

        </div>
      </section>

      <style>{`
        .suites-section{
          padding:120px 60px;
          background:#111;
        }

        .suites-container{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:80px;
          align-items:center;
          max-width:1400px;
          margin:auto;
        }

        .suites-left ul{
          margin:30px 0;
          line-height:2;
          opacity:.8;
        }

        .suites-right img{
          width:100%;
          border-radius:15px;
          box-shadow:0 20px 60px rgba(0,0,0,.6);
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .suites-section{
            padding:100px 40px;
          }
          
          .suites-container{
            gap:60px;
          }
          
          .suites-left h2{
            font-size:36px;
          }
          
          .suites-left p{
            font-size: 16px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:900px){
          .suites-section{
            padding:80px 20px;
          }
          
          .suites-container{
            grid-template-columns:1fr;
            gap:40px;
          }
          
          .suites-left h2{
            font-size:32px;
            margin:15px 0;
          }
          
          .suites-left p{
            font-size: 15px;
            margin-bottom:15px;
          }
          
          .suites-left ul{
            margin:25px 0;
            line-height: 1.6;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .suites-section{
            padding:60px 15px;
          }
          
          .suites-container{
            gap:30px;
          }
          
          .suites-left h2{
            font-size:28px;
          }
          
          .suites-left p{
            font-size: 14px;
            line-height: 1.6;
          }
          
          .suites-left ul{
            margin:20px 0;
          }
        }
      `}</style>
    </>
  );
};

export default Suites;