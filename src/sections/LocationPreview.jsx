import React from "react";
import { Link } from "react-router-dom";

const LocationPreview = () => {
  return (
    <>
      <section className="location-section">
        <div className="location-container">

          <div className="location-left fade-left">
            <h5 className="gold">PRIME LOCATION</h5>
            <h2>At The Center Of Everything</h2>

            <p>
              Situated in the heart of the city’s financial and cultural district,
              Luxury City Hotel offers seamless access to business hubs,
              premium shopping, nightlife, and international transport links.
            </p>

            <ul>
              <li>✔ 10 mins from International Airport</li>
              <li>✔ 5 mins from Financial District</li>
              <li>✔ Walking distance to Luxury Mall</li>
              <li>✔ Direct metro connectivity</li>
            </ul>

            <Link to="/contact">
              <button className="btn-primary">Get Directions</button>
            </Link>
          </div>

          <div className="location-right fade-right">
            <img src="https://images.unsplash.com/photo-1494526585095-c41746248156" />
          </div>

        </div>
      </section>

      <style>{`
        .location-section{
          padding:120px 60px;
          background:#0d0d0d;
        }

        .location-container{
          display:grid;
          grid-template-columns:1fr 1fr;
          gap:80px;
          align-items:center;
          max-width:1400px;
          margin:auto;
        }

        .location-left ul{
          margin:30px 0;
          line-height:2;
          opacity:.8;
        }

        .location-right img{
          width:100%;
          border-radius:15px;
          box-shadow:0 20px 60px rgba(0,0,0,.6);
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .location-section{
            padding:100px 40px;
          }
          
          .location-container{
            gap:60px;
          }
          
          .location-left h2{
            font-size:36px;
          }
          
          .location-left p{
            font-size: 16px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:900px){
          .location-section{
            padding:80px 20px;
          }
          
          .location-container{
            grid-template-columns:1fr;
            gap:40px;
          }
          
          .location-left h2{
            font-size:32px;
            margin:15px 0;
          }
          
          .location-left p{
            font-size: 15px;
            margin-bottom:15px;
          }
          
          .location-left ul{
            margin:25px 0;
            line-height: 1.6;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .location-section{
            padding:60px 15px;
          }
          
          .location-container{
            gap:30px;
          }
          
          .location-left h2{
            font-size:28px;
          }
          
          .location-left p{
            font-size: 14px;
            line-height: 1.6;
          }
          
          .location-left ul{
            margin:20px 0;
          }
        }
      `}</style>
    </>
  );
};

export default LocationPreview;