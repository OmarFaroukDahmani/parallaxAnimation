import { useState, useLayoutEffect } from 'react';

export const useNestedScrollAnimation = ({ ref, totalAnimationDistance = 2000, numLayers, scrollMultiplier = 1 }) => {
  const [scrollY, setScrollY] = useState(0);
  const [elementTop, setElementTop] = useState(0);

  useLayoutEffect(() => {
    const getElementPosition = () => {
      const top = ref.current ? ref.current.offsetTop : 0;
      setElementTop(top);
    };
    getElementPosition();
    window.addEventListener('resize', getElementPosition);
    return () => window.removeEventListener('resize', getElementPosition);
  }, [ref]);

  useLayoutEffect(() => {
    const handleScroll = () => setScrollY(window.pageYOffset);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (numLayers < 2) {
    return [];
  }

  const amplifiedScrollPosition = (scrollY - elementTop) * scrollMultiplier;
  
  const numStages = numLayers - 1;
  const stageDistance = totalAnimationDistance / numStages;

  const progresses = Array.from({ length: numStages }, (_, i) => {
    const stageStartScroll = i * stageDistance;
    return Math.max(0, Math.min((amplifiedScrollPosition - stageStartScroll) / stageDistance, 1));
  });

  const layerAnimations = Array.from({ length: numLayers }, (_, i) => {
    const isLastLayer = i === numLayers - 1;
    const revealingProgress = i === 0 ? progresses[0] : progresses[i - 1];
    const openingProgress = isLastLayer ? 1 : progresses[i];

    return {
      curtainTranslate: isLastLayer ? 0 : openingProgress * 50,
      contentOpacity: isLastLayer ? revealingProgress : 1 - openingProgress,
      parallaxY: i > 0 ? (1 - revealingProgress) * 100 : 0,
      contentY: isLastLayer ? (1 - revealingProgress) * 50 : 0,
    };
  });

  return layerAnimations;
};