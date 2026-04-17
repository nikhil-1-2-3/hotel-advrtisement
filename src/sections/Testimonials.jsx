import React from "react";

const Testimonials = () => {
  return (
    <>
      <section className="testimonials-section">
        <div className="testimonials-header fade-up">
          <h5 className="gold">GUEST REVIEWS</h5>
          <h2>What Our Guests Say</h2>
        </div>

        <div className="testimonial-grid">

          <div className="testimonial-card fade-up">
            <p>
              “An exceptional stay. The service, ambiance, and dining were
              beyond five-star expectations.”
            </p>
            <h4 className="gold">— Michael Thompson</h4>
          </div>

          <div className="testimonial-card fade-up">
            <p>
              “Perfect venue for our corporate summit. Flawless organization
              and world-class facilities.”
            </p>
            <h4 className="gold">— Sarah Williams</h4>
          </div>

          <div className="testimonial-card fade-up">
            <p>
              “The suite experience was extraordinary. Truly unforgettable.”
            </p>
            <h4 className="gold">— Daniel Rodriguez</h4>
          </div>

        </div>
      </section>

      <style>{`
        .testimonials-section{
          padding:120px 60px;
          background:#111;
          text-align:center;
        }

        .testimonial-grid{
          margin-top:80px;
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
          gap:40px;
        }

        .testimonial-card{
          background:#181818;
          padding:40px;
          border-radius:15px;
          transition:.3s;
        }

        .testimonial-card:hover{
          transform:translateY(-8px);
        }

        .testimonial-card p{
          opacity:.75;
          line-height:1.8;
          font-style:italic;
        }

        .testimonial-card h4{
          margin-top:20px;
        }

        /* Tablet responsiveness */
        @media(max-width:1024px){
          .testimonials-section{
            padding:100px 40px;
          }
          
          .testimonial-grid{
            margin-top:60px;
            gap:30px;
          }
          
          .testimonial-card{
            padding:35px;
          }
        }

        /* Mobile responsiveness */
        @media(max-width:768px){
          .testimonials-section{
            padding:80px 20px;
          }
          
          .testimonial-grid{
            margin-top:50px;
            gap:25px;
          }
          
          .testimonial-card{
            padding:30px;
          }
        }
        
        /* Small mobile responsiveness */
        @media(max-width:576px){
          .testimonials-section{
            padding:60px 15px;
          }
          
          .testimonial-grid{
            margin-top:40px;
            gap:20px;
          }
          
          .testimonial-card{
            padding:25px;
          }
          
          .testimonial-card p{
            font-size: 15px;
          }
          
          .testimonial-card h4{
            font-size: 16px;
          }
        }
      `}</style>
    </>
  );
};

export default Testimonials;