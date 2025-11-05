/** @paper-design/shaders-react@0.0.60 */

import { GrainGradient } from '@paper-design/shaders-react';

/**
 * Code exported from Paper
 * https://app.paper.design/file/01K9A1XM6N7QDKYCVCS6Y2ZVGG?node=01K9A1Z98F8KZJ65VCMQZ3HC7Q
 * on Nov 5, 2025 at 5:22 AM.
 */

export default function GradientBackground() {
  return (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100vw', 
      height: '100vh', 
      zIndex: -1,
      overflow: 'hidden'
    }}>
      <GrainGradient 
        colors={['#FE13EE', '#EFBBFF', '#00F9FF', '#9D00AA']} 
        colorBack="#00000000" 
        speed={1} 
        scale={1} 
        rotation={0} 
        offsetX={0} 
        offsetY={0} 
        softness={0.5} 
        intensity={0.5} 
        noise={0.25} 
        shape="corners" 
        style={{ 
          backgroundColor: '#000000', 
          height: '100%', 
          width: '100%' 
        }} 
      />
    </div>
  );
}

