// components/P5Sketch.js
import { useRef, useContext } from 'react';
import dynamic from 'next/dynamic';
import { Context } from '../context/BracketContext';
import bracket from '../services/bracketService';

// Dynamic import p5 to ensure it's loaded client-side
const Sketch = dynamic(() => import('react-p5'), {
  ssr: false, // This is crucial for p5.js as it needs the browser environment
});

const P5Sketch = ({ onSketchReady, width = 4200, height = 4000 }) => {
  const value = useContext(Context);
  const [state] = value;
  const p5InstanceRef = useRef(null); // Ref to store the p5 instance
  const artistImageRef = useRef(null);

  const preload = (p5) => {
    const imageUrl = state.values?.artist_image;
    if (typeof imageUrl === 'string' && imageUrl.length > 0) {
      // p5 waits on loadImage during preload so draw() gets a ready image
      artistImageRef.current = p5.loadImage(imageUrl);
    }
  };

  const setup = (p5, canvasParentRef) => {
    p5InstanceRef.current = p5; // Store the p5 instance
    p5.createCanvas(width, height).parent(canvasParentRef);
    p5.background(220);
    p5.noLoop();
    
    // Call the callback to pass the p5 instance to the parent component
    if (onSketchReady) {
      onSketchReady(p5);
    }
  };

  const draw = (p5) => {
    bracket(state, p5, 4000, artistImageRef.current);
  };

  return (
    <>
      <Sketch preload={preload} setup={setup} draw={draw} />
    </> 
  );
};

export default P5Sketch;
