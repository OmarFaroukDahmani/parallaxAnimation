import React, { useRef } from 'react'; 
import { motion } from "framer-motion";
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/Parallax.css';

function Parallax({ children, curtainText = "Parallax", animationDistance = 600 }) {
  const containerRef = useRef(null);

  const { 
    curtainTranslate, 
    textOpacity, 
    parallaxOffset,
    animationProgress
  } = useScrollAnimation({ ref: containerRef, animationDistance });

  return (
    <div className="page-container" ref={containerRef}>
      <div className="sticky-animation-container">
        
        <div className="revealed-content">
          <div
            className="parallax-wrapper"
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          >
            <motion.div
              style={{
                opacity: animationProgress,
                y: (1 - animationProgress) * 50
              }}
            >
              {children}
            </motion.div>
          </div>
        </div>

        <div
          className="split-curtain top"
          style={{ transform: `translateY(-${curtainTranslate}vh)` }}
        >
          <h1 className="parallax-text" style={{ opacity: textOpacity }}>
            {curtainText}z
          </h1>
        </div>
        
        <div
          className="split-curtain bottom"
          style={{ transform: `translateY(${curtainTranslate}vh)` }}
        >
          <h1 className="parallax-text" style={{ opacity: textOpacity }}>
            {curtainText}
          </h1>
        </div>

      </div>
      
      <div style={{ height: `calc(${animationDistance}px + 50vh)` }}></div>
    </div>
  );
}

export default Parallax;