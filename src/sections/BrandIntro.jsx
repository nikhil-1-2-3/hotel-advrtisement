import React from "react";
import { Link } from "react-router-dom";

const BrandIntro = () => {
  return (
    <>
      <section className="brand-section">
        <div className="brand-container">

          <div className="brand-left fade-left">
            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945"
              alt="Luxury Hotel Lobby"
            />
          </div>

          <div className="brand-right fade-right">
            <h5 className="gold">ABOUT V4 GRAND</h5>

            <h2>
              Where Architecture Meets
              <span className="gold"> Timeless Elegance</span>
            </h2>

            <p>
              V4 Grand stands as an emerging landmark in the developing semi-urban landscape.
              Designed for visionaries, creators, executives, and global travelers,
              our property offers comfort and convenience in a growing community.
            </p>

            <p>
              From our welcoming lobby to personalized concierge services,
              every detail is crafted to provide quality hospitality.
              Our mission is simple: offer comfort and convenience as the area develops.
            </p>

            <div className="brand-features">
              <div>
                <h4 className="gold">Award Winning Design</h4>
                <p>Recognized internationally for architectural excellence.</p>
              </div>
              <div>
                <h4 className="gold">Prime Location</h4>
                <p>Steps away from financial district & nightlife.</p>
              </div>
              <div>
                <h4 className="gold">Personalized Service</h4>
                <p>Dedicated guest managers for premium stays.</p>
              </div>
            </div>

            <Link to="/about">
              <button className="btn-primary">Discover Our Story</button>
            </Link>
          </div>

        </div>
      </section>

      <style>{`
        .brand-section{
          padding:120px 60px;
          background:#111;
        }

        .brand-container{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:80px;
          align-items:center;
          max-width:1400px;
          margin:auto;
        }

        .brand-left img{
          width:100%;
          border-radius:15px;
          box-shadow:0 20px 60px rgba(0,0,0,.6);
        }

        .brand-right h2{
          font-size:42px;
          margin:20px 0;
        }

        .brand-right p{
          opacity:.8;
          line-height:1.8;
          margin-bottom:20px;
        }

        .brand-features{
          margin:40px 0;
          display:grid;
          gap:25px;
        }

        .brand-features h4{
          margin-bottom:5px;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .brand-section{
            padding:100px 40px;
          }
          
          .brand-container{
            gap:60px;
          }
          
          .brand-right h2{
            font-size:36px;
          }
          
          .brand-right p{
            font-size: 16px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:900px){
          .brand-section{
            padding:80px 20px;
          }
          
          .brand-container{
            grid-template-columns:1fr;
            gap:40px;
          }
          
          .brand-right h2{
            font-size:32px;
            margin:15px 0;
          }
          
          .brand-right p{
            font-size: 15px;
            margin-bottom:15px;
          }
          
          .brand-features{
            margin:30px 0;
            gap:20px;
          }
          
          .brand-features h4{
            font-size: 18px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .brand-section{
            padding:60px 15px;
          }
          
          .brand-container{
            gap:30px;
          }
          
          .brand-right h2{
            font-size:28px;
          }
          
          .brand-right p{
            font-size: 14px;
            line-height: 1.6;
          }
          
          .brand-features{
            margin:25px 0;
            gap:15px;
          }
        }
      `}</style>
    </>
  );
};

export default BrandIntro;