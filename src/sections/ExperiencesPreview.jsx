import React from "react";
import { Link } from "react-router-dom";

const ExperiencesPreview = () => {
  return (
    <>
      <section className="exp-section">
        <div className="exp-header fade-up">
          <h5 className="gold">CURATED EXPERIENCES</h5>
          <h2>Beyond Stay. Beyond Expectations.</h2>
          <p>
            Luxury City Hotel delivers immersive experiences designed for
            modern travelers seeking exclusivity, culture, and unforgettable moments.
          </p>
        </div>

        <div className="exp-grid">

          <div className="exp-card fade-up">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb" />
            <div>
              <h3>Private Yacht Evenings</h3>
              <p>Sunset cruises with fine dining and live music.</p>
            </div>
          </div>

          <div className="exp-card fade-up">
            <img src="https://images.unsplash.com/photo-1520975922203-b1f57e97e6e8" />
            <div>
              <h3>Luxury Spa Rituals</h3>
              <p>Rejuvenating therapies inspired by global wellness traditions.</p>
            </div>
          </div>

          <div className="exp-card fade-up">
            <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30" />
            <div>
              <h3>Grand Ballroom Events</h3>
              <p>Weddings, conferences, and gala nights up to 800 guests.</p>
            </div>
          </div>

        </div>

        <div className="exp-btn">
          <Link to="/experiences">
            <button className="btn-primary">Explore Experiences</button>
          </Link>
        </div>
      </section>

      <style>{`
        .exp-section{
          padding:120px 60px;
          background:#111;
          text-align:center;
        }

        .exp-header h2{
          font-size:42px;
          margin:20px 0;
        }

        .exp-header p{
          max-width:700px;
          margin:auto;
          opacity:.75;
        }

        .exp-grid{
          margin-top:80px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:40px;
        }

        .exp-card{
          background:#181818;
          border-radius:15px;
          overflow:hidden;
          transition:.4s;
          text-align:left;
        }

        .exp-card:hover{
          transform:translateY(-10px);
        }

        .exp-card img{
          width:100%;
          height:230px;
          object-fit:cover;
        }

        .exp-card div{
          padding:25px;
        }

        .exp-card p{
          opacity:.7;
          margin-top:10px;
        }

        .exp-btn{
          margin-top:60px;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .exp-section{
            padding:100px 40px;
          }
          
          .exp-header h2{
            font-size:36px;
          }
          
          .exp-grid{
            margin-top:60px;
            gap:30px;
          }
          
          .exp-card img{
            height:210px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .exp-section{
            padding:80px 20px;
          }
          
          .exp-header h2{
            font-size:32px;
          }
          
          .exp-header p{
            font-size: 15px;
          }
          
          .exp-grid{
            margin-top:50px;
            gap:25px;
          }
          
          .exp-card img{
            height:190px;
          }
          
          .exp-card div{
            padding:20px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .exp-section{
            padding:60px 15px;
          }
          
          .exp-header h2{
            font-size:28px;
          }
          
          .exp-header p{
            font-size: 14px;
          }
          
          .exp-grid{
            margin-top:40px;
            gap:20px;
          }
          
          .exp-card img{
            height:170px;
          }
          
          .exp-card div{
            padding:15px;
          }
          
          .exp-card h3{
            font-size: 18px;
          }
          
          .exp-card p{
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
};

export default ExperiencesPreview;