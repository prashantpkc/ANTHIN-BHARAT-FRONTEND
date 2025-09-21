import React, { useState, useEffect } from 'react';
import Diya from '../../assets/diya.jpg';

const Background = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = Diya;
  }, []);

  return (
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 transition-opacity duration-300"
      style={{
        backgroundImage: imageLoaded ? `url(${Diya})` : 'none',
        willChange: 'auto',
        transform: 'translateZ(0)', // Force hardware acceleration
        backfaceVisibility: 'hidden'
      }}
    />
  );
};

export default Background;
