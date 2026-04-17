import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <>
      <section className="hero-section">
        <div className="overlay"></div>

        <div className="hero-content fade-up">
          <h5 className="gold">PREMIER DEVELOPING AREA DESTINATION</h5>

          <h1>
            Experience Quality <span className="gold">Hospitality</span><br />
            At V4 Grand
          </h1>

          <p>
            A quality accommodation designed for global travelers,
            corporate leaders, and memorable celebrations.
            Comfortable suites, dining options, and event spaces
            built for weddings, conferences, and special events
            in the developing semi-urban area.
          </p>

          <div className="hero-buttons">
            <Link to="/rooms"><button className="btn-primary">Explore Rooms</button></Link>
            <Link to="/suites"><button className="btn-outline">View Suites</button></Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3 className="gold">120+</h3>
              <p>Luxury Rooms</p>
            </div>
            <div>
              <h3 className="gold">5 Star</h3>
              <p>Global Rating</p>
            </div>
            <div>
              <h3 className="gold">800+</h3>
              <p>Event Capacity</p>
            </div>
            <div>
              <h3 className="gold">24/7</h3>
              <p>Concierge</p>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hero-section{
          height:100vh;
          min-height: 600px;
          background:url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb") center/cover no-repeat;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          position:relative;
          padding:0 40px;
        }

        .overlay{
          position:absolute;
          inset:0;
          background:linear-gradient(120deg, rgba(0,0,0,0.9), rgba(0,0,0,0.6));
        }

        .hero-content{
          position:relative;
          z-index:2;
          max-width:1000px;
          width: 100%;
        }

        h1{
          font-size:65px;
          line-height:1.1;
          margin:30px 0;
        }

        p{
          font-size:20px;
          opacity:.85;
          margin-bottom:40px;
          line-height:1.6;
        }

        .hero-buttons{
          display:flex;
          gap:25px;
          justify-content:center;
          margin-bottom:70px;
          flex-wrap:wrap;
        }

        .hero-stats{
          display:flex;
          gap:60px;
          justify-content:center;
          flex-wrap:wrap;
        }

        .hero-stats h3{
          font-size:30px;
          margin-bottom:6px;
        }

        .hero-stats p{
          font-size:14px;
          opacity:.7;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .hero-section{
            padding:0 30px;
          }
          
          h1{
            font-size:56px;
          }
          
          p{
            font-size:18px;
            margin-bottom:30px;
          }
          
          .hero-buttons{
            gap:20px;
            margin-bottom:50px;
          }
          
          .hero-stats{
            gap:40px;
          }
          
          .hero-stats h3{
            font-size:26px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .hero-section{
            height: auto;
            min-height: 80vh;
            padding: 100px 20px;
          }
          
          h1{
            font-size:36px;
            line-height: 1.2;
          }
          
          h5{
            font-size: 16px;
          }
          
          p{
            font-size:16px;
            margin-bottom:30px;
            padding: 0 10px;
          }
          
          .hero-buttons{
            gap:15px;
            margin-bottom:40px;
            flex-direction: column;
            align-items: center;
          }
          
          .hero-buttons a button {
            width: 100%;
            max-width: 300px;
          }
          
          .hero-stats{
            gap:30px;
            margin-top: 20px;
          }
          
          .hero-stats div {
            text-align: center;
          }
          
          .hero-stats h3{
            font-size:24px;
          }
          
          .hero-stats p{
            font-size:12px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .hero-section{
            padding: 80px 15px;
            min-height: 70vh;
          }
          
          h1{
            font-size:28px;
            margin: 20px 0;
          }
          
          h5{
            font-size: 14px;
            letter-spacing: 1px;
          }
          
          p{
            font-size:14px;
            margin-bottom:25px;
            padding: 0 5px;
          }
          
          .hero-stats{
            gap:20px;
          }
          
          .hero-stats h3{
            font-size:20px;
          }
        }
      `}</style>
    </>
  );
};

export default Hero;