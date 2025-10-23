import React, { useState, useEffect } from 'react';
import { motion } from "framer-motion";
import './App.css';



const useScrollAnimation = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []); 

  const animationDistance = 600; 


  const animationProgress = Math.min(scrollY / animationDistance, 1);

  const curtainTranslate = animationProgress * 50;
  
  const textOpacity = 1 - Math.min(scrollY / (animationDistance / 2), 1);
  
  const parallaxOffset = (1 - animationProgress) * (window.innerHeight / 2);

  return { curtainTranslate, textOpacity, parallaxOffset };
};



function App() {
  const { curtainTranslate, textOpacity, parallaxOffset } = useScrollAnimation();

  return (
    <>
    <div className="page-container">
      <div className="sticky-animation-container">
        
        <div className="revealed-content">
          <div 
            className="parallax-wrapper" 
            style={{ transform: `translateY(${parallaxOffset}px)` }}
          >
    <motion.div
      className="about-me-text"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
      >
        Parallax Animation
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
      >
        This content is revealed as you scroll and moves at a different speed,
        creating a parallax effect.
      </motion.p>
    </motion.div>
          </div>
        </div>


        <div 
          className="split-curtain top"
          style={{ transform: `translateY(-${curtainTranslate}vh)` }}
        >
          <h1 className="parallax-text" style={{ opacity: textOpacity }}>&gt;Parallax</h1>
        </div>
        
        <div 
          className="split-curtain bottom"
          style={{ transform: `translateY(${curtainTranslate}vh)` }}
        >
          <h1 className="parallax-text" style={{ opacity: textOpacity }}>&gt;Parallax</h1>
        </div>

      </div>
      <div className="scroll-spacer"></div>
    </div>
    </>
  );
}

export default App;