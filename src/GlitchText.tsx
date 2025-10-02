import React from 'react';

interface GlitchTextProps {
  /**
   * Text to display with the glitch effect.
   */
  text: string;
}

/**
 * A simple glitch text component inspired by React Bits. It uses pseudo-elements
 * and keyframe animations to create a cyberpunk style glitch effect.
 *
 * @param text The string to display with the glitch effect.
 */
const GlitchText: React.FC<GlitchTextProps> = ({ text }) => {
  return (
    <h1
      className="glitch-text relative text-4xl md:text-5xl font-bold uppercase text-center select-none"
      data-text={text}
    >
      {text}
    </h1>
  );
};

export default GlitchText;