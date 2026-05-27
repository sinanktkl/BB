import React, { useRef, useEffect, useState } from 'react';
import './DotMatrix.css';

const DotMatrix = () => {
  const canvasRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const numParticles = 800; // ഡോട്ടുകളുടെ എണ്ണം
    const targetPoints = []; // 'B' രൂപീകരിക്കാനുള്ള പോയിന്റുകൾ

    // 'B' അക്ഷരത്തിന്റെ ജിയോമെട്രിക് പോയിന്റുകൾ ക്രിയേറ്റ് ചെയ്യുന്നു
    const createBPoints = () => {
      const points = [];
      const centerX = width / 2;
      const centerY = height / 2;
      const size = 200; // 'B'-യുടെ വലിപ്പം

      // ലളിതമായ ഒരു ജിയോമെട്രിക് 'B' രൂപരേഖ
      for (let i = 0; i < numParticles; i++) {
        let tx, ty;
        if (i < 300) { // Vertical line of B
          tx = centerX - size / 3;
          ty = centerY - size / 2 + (i / 300) * size;
        } else if (i < 550) { // Top curve
          const angle = ((i - 300) / 250) * Math.PI - Math.PI / 2;
          tx = centerX - size / 3 + Math.cos(angle) * (size / 2.5);
          ty = centerY - size / 4 + Math.sin(angle) * (size / 4);
        } else { // Bottom curve
          const angle = ((i - 550) / 250) * Math.PI - Math.PI / 2;
          tx = centerX - size / 3 + Math.cos(angle) * (size / 2.5);
          ty = centerY + size / 4 + Math.sin(angle) * (size / 4);
        }
        points.push({ x: tx, y: ty });
      }
      return points;
    };

    const bPoints = createBPoints();

    // പാർട്ടിക്കിൾസ് സെറ്റപ്പ്
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        originX: Math.random() * width,
        originY: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        size: Math.random() * 2 + 1,
        color: i % 2 === 0 ? '#D4AF37' : '#C0C0C0' // Gold and Silver
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        if (isHovered) {
          // 'B' രൂപത്തിലേക്ക് നീങ്ങുന്നു
          const target = bPoints[i];
          p.x += (target.x - p.x) * 0.08;
          p.y += (target.y - p.y) * 0.08;
          ctx.fillStyle = '#D4AF37'; // 'B' ആകുമ്പോൾ Gold നിറം
        } else {
          // സാധാരണ മൂവ്മെന്റ്
          p.x += p.vx;
          p.y += p.vy;

          // ബോർഡർ ഹിറ്റ് ചെയ്താൽ തിരിച്ചുവിടാൻ
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          
          ctx.fillStyle = p.color;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isHovered]);

  return (
    <div 
      className="dot-matrix-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};

export default DotMatrix;