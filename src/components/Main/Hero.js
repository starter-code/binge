import React, { useEffect, useRef, useState } from 'react';

export const Hero = () => {
  const heroRef = useRef(null);
  const [animationIndex, setAnimationIndex] = useState(0);
  const onAnimationEnd = () => {
    if (animationIndex + 1 < heroRef.current.childNodes.length) {
      setAnimationIndex(animationIndex + 1);
    }
  };

  useEffect(() => {
    heroRef.current.childNodes[animationIndex].className =
      'hero-text fading-in';
  });

  return (
    <div id="hero" className="hero" ref={heroRef}>
      <h1 className="hero-text" onAnimationEnd={onAnimationEnd}>
        Welcome to Binge
      </h1>
      <h1 className="hero-text" onAnimationEnd={onAnimationEnd}>
        Find your favorite TV shows
      </h1>
      <h1 className="hero-text" onAnimationEnd={onAnimationEnd}>
        View historical ratings in a chart
      </h1>
      <h1 className="hero-text" onAnimationEnd={onAnimationEnd}>
        Compare TV show ratings
      </h1>
    </div>
  );
};
