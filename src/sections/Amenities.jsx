import React from "react";

const Amenities = () => {
  return (
    <>
      <section className="amenities-section">
        <div className="amenities-container fade-up">

          <h5 className="gold">WORLD CLASS AMENITIES</h5>
          <h2>Designed For Modern Luxury Living</h2>

          <div className="amenities-grid">

            <div className="amenity-item">
              <h4>24/7 Concierge</h4>
              <p>Personalized service for travel, dining, and city access.</p>
            </div>

            <div className="amenity-item">
              <h4>Business Center</h4>
              <p>Workspace and meeting facilities for professionals.</p>
            </div>

            <div className="amenity-item">
              <h4>Wellness & Fitness</h4>
              <p>Modern gym and wellness facilities.</p>
            </div>

            <div className="amenity-item">
              <h4>High-Speed WiFi</h4>
              <p>Reliable connectivity throughout the property.</p>
            </div>

          </div>

        </div>
      </section>

      <style>{`
        .amenities-section{
          padding:120px 60px;
          background:#0d0d0d;
          text-align:center;
        }

        .amenities-grid{
          margin-top:80px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
          gap:40px;
        }

        .amenity-item{
          background:#181818;
          padding:40px;
          border-radius:15px;
          transition:.3s;
        }

        .amenity-item:hover{
          transform:translateY(-8px);
          background:#1f1f1f;
        }

        .amenity-item p{
          opacity:.7;
          margin-top:10px;
          line-height:1.6;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .amenities-section{
            padding:100px 40px;
          }
          
          .amenities-grid{
            margin-top:60px;
            gap:30px;
          }
          
          .amenity-item{
            padding:30px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .amenities-section{
            padding:80px 20px;
          }
          
          .amenities-grid{
            margin-top:50px;
            gap:25px;
          }
          
          .amenity-item{
            padding:25px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .amenities-section{
            padding:60px 15px;
          }
          
          .amenities-grid{
            margin-top:40px;
            gap:20px;
          }
          
          .amenity-item{
            padding:20px;
          }
          
          .amenity-item h4{
            font-size: 18px;
          }
          
          .amenity-item p{
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default Amenities;
