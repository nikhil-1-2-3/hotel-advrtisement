import React from "react";
import { Link } from "react-router-dom";

const DiningPreview = () => {
  return (
    <>
      <section className="dining-section">
        <div className="dining-header fade-up">
          <h5 className="gold">FINE DINING EXPERIENCE</h5>
          <h2>Where Culinary Art Meets Perfection</h2>
          <p>
            Michelin-inspired cuisine, rooftop cocktails, curated wine collections,
            and unforgettable skyline dining experiences.
          </p>
        </div>

        <div className="dining-grid">

          <div className="dining-card fade-up">
            <img src="https://images.unsplash.com/photo-1555992336-03a23c3e7d60" />
            <h3>Skyline Rooftop</h3>
            <p>Signature cocktails with breathtaking city views.</p>
          </div>

          <div className="dining-card fade-up">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de" />
            <h3>Grand Restaurant</h3>
            <p>International cuisine curated by award-winning chefs.</p>
          </div>

          <div className="dining-card fade-up">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0" />
            <h3>Private Dining</h3>
            <p>Exclusive space for corporate dinners and celebrations.</p>
          </div>

        </div>

        <div className="dining-btn">
          <Link to="/dining">
            <button className="btn-primary">Discover Dining</button>
          </Link>
        </div>
      </section>

      <style>{`
        .dining-section{
          padding:120px 60px;
          background:#0d0d0d;
          text-align:center;
        }

        .dining-grid{
          margin-top:80px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:40px;
        }

        .dining-card{
          background:#181818;
          border-radius:15px;
          overflow:hidden;
          transition:.4s;
          padding-bottom:30px;
        }

        .dining-card:hover{
          transform:translateY(-10px);
        }

        .dining-card img{
          width:100%;
          height:220px;
          object-fit:cover;
        }

        .dining-card h3{
          margin-top:20px;
        }

        .dining-card p{
          opacity:.7;
          margin-top:10px;
        }

        .dining-btn{
          margin-top:60px;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .dining-section{
            padding:100px 40px;
          }
          
          .dining-grid{
            margin-top:60px;
            gap:30px;
          }
          
          .dining-card img{
            height:200px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .dining-section{
            padding:80px 20px;
          }
          
          .dining-header h2{
            font-size:32px;
          }
          
          .dining-header p{
            font-size: 15px;
          }
          
          .dining-grid{
            margin-top:50px;
            gap:25px;
          }
          
          .dining-card img{
            height:180px;
          }
          
          .dining-card h3{
            font-size: 20px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .dining-section{
            padding:60px 15px;
          }
          
          .dining-header h2{
            font-size:28px;
          }
          
          .dining-header p{
            font-size: 14px;
          }
          
          .dining-grid{
            margin-top:40px;
            gap:20px;
          }
          
          .dining-card img{
            height:160px;
          }
          
          .dining-card h3{
            font-size: 18px;
          }
          
          .dining-card p{
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
};

export default DiningPreview;