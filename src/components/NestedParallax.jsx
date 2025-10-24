import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useNestedScrollAnimation } from '../hooks/useNestedScrollAnimation';
import '../styles/Parallax.css';

const CurtainLayer = ({ animation, backgroundColor, content, zIndex }) => (
  <div
    className="nested-reveal-container"
    style={{
      transform: `translateY(${animation.parallaxY}px)`,
      zIndex,
    }}
  >
    <div
      className="split-curtain top"
      style={{
        transform: `translateY(-${animation.curtainTranslate}vh)`,
        backgroundColor,
      }}
    >
      <div className="content-wrapper" style={{ opacity: animation.contentOpacity }}>
        {content}
      </div>
    </div>
    <div
      className="split-curtain bottom"
      style={{
        transform: `translateY(${animation.curtainTranslate}vh)`,
        backgroundColor,
      }}
    >
      <div className="content-wrapper" style={{ opacity: animation.contentOpacity }}>
        {content}
      </div>
    </div>
  </div>
);
const FinalContentLayer = ({ animation, backgroundColor, content, zIndex }) => (
  <div className="revealed-content" style={{ backgroundColor, zIndex }}>
    <div className="parallax-wrapper">
      <motion.div style={{ opacity: animation.contentOpacity, y: animation.contentY }}>
        {content}
      </motion.div>
    </div>
  </div>
);

function NestedParallax({ layers = [], totalAnimationDistance = 2000, scrollMultiplier = 1 }) {
  const containerRef = useRef(null);
  const layerAnimations = useNestedScrollAnimation({
    ref: containerRef,
    totalAnimationDistance,
    numLayers: layers.length,
    scrollMultiplier, 
  });

  if (layers.length === 0) return null;

  const scrollableHeight = totalAnimationDistance / scrollMultiplier;

  return (
    <div className="page-container" ref={containerRef}>
      <div className="sticky-animation-container">
        {layers
          .slice()
          .reverse()
          .map((layer, index) => {
            const originalIndex = layers.length - 1 - index;
            const animation = layerAnimations[originalIndex];
            const isLastLayerInArray = originalIndex === layers.length - 1;

            if (!animation) return null;

            if (isLastLayerInArray) {
              return (
                <FinalContentLayer
                  key={originalIndex}
                  animation={animation}
                  backgroundColor={layer.backgroundColor}
                  content={layer.content}
                  zIndex={index + 1}
                />
              );
            }

            return (
              <CurtainLayer
                key={originalIndex}
                animation={animation}
                backgroundColor={layer.backgroundColor}
                content={layer.content}
                zIndex={index + 1}
              />
            );
          })}
      </div>

      <div style={{ height: `calc(${scrollableHeight}px + 100vh)` }}></div>
    </div>
  );
}

export default NestedParallax;