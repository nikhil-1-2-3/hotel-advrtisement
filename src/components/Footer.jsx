import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3 className="gold">V4 GRAND</h3>
            <p>
              A premier destination in the developing semi-urban area offering quality hospitality,
              dining, and event spaces crafted for memorable experiences.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li>Rooms</li>
              <li>Suites</li>
              <li>Dining</li>
              <li>Experiences</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <p>Email: reservations@luxury.com</p>
            <p>Phone: +1 800 123 4567</p>
            <p>Downtown Skyline District</p>
          </div>

          <div>
            <h4>Newsletter</h4>
            <input placeholder="Your email" />
            <button className="btn-primary">Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 Luxury City Hotel. All Rights Reserved.
        </div>
      </footer>

      <style>{`
        .footer{
          background:#111;
          padding:120px 80px 40px;
          margin-top:100px;
        }

        .footer-grid{
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
          gap:60px;
        }

        .footer h4{
          margin-bottom:20px;
        }

        .footer p{
          opacity:.7;
          margin-bottom:10px;
        }

        .footer ul{
          list-style:none;
        }

        .footer li{
          margin-bottom:10px;
          cursor:pointer;
          transition:.3s;
        }

        .footer li:hover{
          color:#d4af37;
          transform:translateX(5px);
        }

        input{
          width:100%;
          padding:12px;
          margin-bottom:12px;
          border:none;
        }

        .footer-bottom{
          text-align:center;
          margin-top:60px;
          opacity:.6;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .footer{
            padding:100px 40px 40px;
          }
          
          .footer-grid{
            gap:40px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .footer{
            padding:80px 20px 30px;
          }
          
          .footer-grid{
            gap:30px;
          }
          
          .footer h4{
            font-size: 18px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .footer{
            padding:60px 15px 25px;
          }
          
          .footer-grid{
            grid-template-columns: 1fr;
            gap:25px;
          }
          
          .footer h4{
            font-size: 16px;
          }
          
          .footer input{
            font-size: 14px;
          }
          
          .footer-bottom{
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
};

export default Footer;