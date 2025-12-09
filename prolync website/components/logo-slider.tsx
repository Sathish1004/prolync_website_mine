"use client";

export default function LogoSlider() {
  return (
    <section className="logo-section">
      {/* Section Heading */}
      <div className="text-content">
        <h1 className="main-title">
          <span className="highlight">Institutional</span> Collaboration
          Partners
        </h1>
        <h2 className="sub-heading">
          Partnering with leading institutions through signed LoIs.
        </h2>
      </div>

      {/* Centered Small Slider Box with 3D effect */}
      <div className="logo-wrapper">
        <div className="logo-track">
          {/* Only 3 unique logos */}
          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro1.jpg" alt="Prolync Logo" />
            </div>
          </div>
          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro21.jpg" alt="Prolync Logo" />
            </div>
          </div>
          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro3 (2).jpg" alt="Prolync Logo" />
            </div>
          </div>
          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro1.jpg" alt="Prolync Logo" />
            </div>
          </div>

          {/* Duplicate for seamless infinite sliding */}

          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro21.jpg" alt="Prolync Logo" />
            </div>
          </div>

          <div className="logo-item">
            <div className="logo-3d-effect">
              <img src="/images/imgpro3 (2).jpg" alt="Prolync Logo" />
            </div>
          </div>
        </div>

        {/* Subtle gradient overlays for smooth edges */}
        <div className="gradient-overlay left-overlay"></div>
        <div className="gradient-overlay right-overlay"></div>
      </div>

      <style jsx>{`
        /* Section */

        /* BACK-AND-FORTH LOGO SLIDER */
        .logo-track {
          display: flex;
          align-items: center;
          width: fit-content;
          animation: slide-bounce 10s ease-in-out infinite;
          gap: 0; /* No spacing between logos */
        }

        .logo-item {
          flex: 0 0 auto;
          margin: 0;
          padding: 0;
        }

        /* BACKWARD → FORWARD → BACKWARD LOOP */
        @keyframes slide-bounce {
          0% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-50%); /* move left midpoint */
          }
          100% {
            transform: translateX(0); /* come back right */
          }
        }

        .logo-section {
          width: 100%;
          padding: 60px 20px;
          text-align: center;
          background: linear-gradient(180deg, #ffffff 0%, #f8fafc 100%);
          position: relative;
          overflow: hidden;
        }

        .main-title {
          font-size: 36px;
          font-weight: 800;
          color: #111827;
          margin-bottom: 10px;
          line-height: 1.2;
        }

        .highlight {
          color: #f6c625;
          position: relative;
          display: inline-block;
        }

        .highlight::after {
          content: "";
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, transparent, #f6c625, transparent);
          border-radius: 2px;
        }

        .sub-heading {
          font-size: 18px;
          font-weight: 500;
          color: #4b5563;
          margin: 0 0 40px 0;
          opacity: 0.9;
        }

        /* SMALL CENTER BOX with 3D effect */
        .logo-wrapper {
          width: 50%;
          max-width: 800px;
          margin: 0 auto;
          background: linear-gradient(145deg, #ffffff, #f0f2f7);
          padding: 30px 40px;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          box-shadow:
            0 10px 40px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.6),
            0 0 0 1px rgba(255, 255, 255, 0.2);
          transform-style: preserve-3d;
          perspective: 1000px;
        }

        .logo-wrapper::before {
          content: "";
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
          background: linear-gradient(45deg, #f6c625, #3b82f6, #f6c625);
          border-radius: 26px;
          z-index: -1;
          opacity: 0.1;
          filter: blur(10px);
        }

        /* LOGOS CONTAINER */
        .logo-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: slide-left 20s linear infinite;
          gap: 40px;
        }

        /* LOGO ITEM */
        .logo-item {
          flex: 0 0 auto;
          padding: 0 15px;
        }

        /* 3D EFFECT CONTAINER */
        .logo-3d-effect {
          position: relative;
          padding: 15px;
          background: linear-gradient(145deg, #ffffff, #f8f9fc);
          border-radius: 16px;
          box-shadow:
            0 4px 20px rgba(0, 0, 0, 0.05),
            0 2px 8px rgba(0, 0, 0, 0.03),
            inset 0 1px 0 rgba(255, 255, 255, 0.8);
          transform-style: preserve-3d;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }

        .logo-3d-effect::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 50%;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.8),
            transparent
          );
          border-radius: 16px 16px 0 0;
          z-index: 1;
          pointer-events: none;
        }

        .logo-3d-effect::after {
          content: "";
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, #f6c62522, #3b82f622);
          border-radius: 18px;
          z-index: -1;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .logo-3d-effect:hover {
          transform: translateY(-5px) rotateX(5deg) rotateY(5deg);
          box-shadow:
            0 20px 40px rgba(0, 0, 0, 0.12),
            0 8px 20px rgba(0, 0, 0, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .logo-3d-effect:hover::after {
          opacity: 1;
        }

        .logo-track img {
          height: 50px;
          width: auto;
          object-fit: contain;
          filter: grayscale(30%) brightness(1.05);
          transition: all 0.4s ease;
          position: relative;
          z-index: 2;
        }

        .logo-3d-effect:hover img {
          filter: grayscale(0%) brightness(1.1);
          transform: scale(1.05);
        }

        /* GRADIENT OVERLAYS */
        .gradient-overlay {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 100px;
          z-index: 3;
          pointer-events: none;
        }

        .left-overlay {
          left: 0;
          background: linear-gradient(90deg, #ffffff 20%, transparent);
        }

        .right-overlay {
          right: 0;
          background: linear-gradient(270deg, #ffffff 20%, transparent);
        }

        /* SLIDE ANIMATION */
        @keyframes slide-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 20px));
          }
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .logo-wrapper {
            width: 85%;
            padding: 25px 30px;
          }

          .main-title {
            font-size: 32px;
          }

          .sub-heading {
            font-size: 16px;
          }
        }

        @media (max-width: 768px) {
          .logo-wrapper {
            width: 90%;
            padding: 20px 15px;
          }

          .main-title {
            font-size: 28px;
          }

          .logo-track {
            gap: 30px;
          }

          .logo-3d-effect {
            padding: 12px;
          }

          .logo-track img {
            height: 40px;
          }

          .gradient-overlay {
            width: 50px;
          }
        }

        @media (max-width: 480px) {
          .logo-section {
            padding: 40px 15px;
          }

          .main-title {
            font-size: 24px;
          }

          .sub-heading {
            font-size: 14px;
            margin-bottom: 30px;
          }

          .logo-wrapper {
            width: 95%;
            padding: 15px 10px;
          }

          .logo-track {
            gap: 20px;
          }

          .logo-track img {
            height: 35px;
          }
        }
      `}</style>
    </section>
  );
}
