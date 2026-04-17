import React from "react";
import { Link } from "react-router-dom";

const RoomsPreview = () => {
  return (
    <>
      <section className="rooms-section">
        <div className="rooms-header fade-up">
          <h5 className="gold">LUXURY ACCOMMODATIONS</h5>
          <h2>Elegant Rooms Designed For Comfort</h2>
          <p>
            Experience refined interiors, skyline views, premium bedding,
            and personalized hospitality across our curated collection of rooms.
          </p>
        </div>

        <div className="rooms-grid">

          <div className="room-card fade-up">
            <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85" />
            <div className="room-content">
              <h3>Deluxe City Room</h3>
              <p>Modern design with panoramic city skyline view and king-size bedding.</p>
              <span className="gold">$299 / Night</span>
            </div>
          </div>

          <div className="room-card fade-up">
            <img src="https://images.unsplash.com/photo-1501117716987-c8e1ecb210a1" />
            <div className="room-content">
              <h3>Executive Business Room</h3>
              <p>Perfect for corporate travelers with workspace & lounge access.</p>
              <span className="gold">$349 / Night</span>
            </div>
          </div>

          <div className="room-card fade-up">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" />
            <div className="room-content">
              <h3>Panorama View Room</h3>
              <p>Floor-to-ceiling windows overlooking city skyline.</p>
              <span className="gold">$399 / Night</span>
            </div>
          </div>

        </div>

        <div className="rooms-btn">
          <Link to="/rooms">
            <button className="btn-primary">View All Rooms</button>
          </Link>
        </div>
      </section>

      <style>{`
        .rooms-section{
          padding:120px 60px;
          background:#0d0d0d;
          text-align:center;
        }

        .rooms-header h2{
          font-size:40px;
          margin:20px 0;
        }

        .rooms-header p{
          max-width:700px;
          margin:auto;
          opacity:.7;
        }

        .rooms-grid{
          margin-top:80px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:40px;
        }

        .room-card{
          background:#181818;
          border-radius:15px;
          overflow:hidden;
          transition:.4s;
        }

        .room-card:hover{
          transform:translateY(-10px);
        }

        .room-card img{
          width:100%;
          height:250px;
          object-fit:cover;
        }

        .room-content{
          padding:30px;
        }

        .room-content p{
          opacity:.7;
          margin:15px 0;
        }

        .rooms-btn{
          margin-top:60px;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .rooms-section{
            padding:100px 40px;
          }
          
          .rooms-header h2{
            font-size:36px;
          }
          
          .rooms-grid{
            margin-top:60px;
            gap:30px;
          }
          
          .room-card img{
            height:220px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .rooms-section{
            padding:80px 20px;
          }
          
          .rooms-header h2{
            font-size:32px;
          }
          
          .rooms-header p{
            font-size: 15px;
          }
          
          .rooms-grid{
            margin-top:50px;
            gap:25px;
          }
          
          .room-card img{
            height:200px;
          }
          
          .room-content{
            padding:20px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .rooms-section{
            padding:60px 15px;
          }
          
          .rooms-header h2{
            font-size:28px;
          }
          
          .rooms-header p{
            font-size: 14px;
          }
          
          .rooms-grid{
            margin-top:40px;
            gap:20px;
          }
          
          .room-card img{
            height:180px;
          }
          
          .room-content{
            padding:15px;
          }
          
          .room-content h3{
            font-size: 18px;
          }
          
          .room-content p{
            font-size: 13px;
          }
        }
      `}</style>
    </>
  );
};

export default RoomsPreview;