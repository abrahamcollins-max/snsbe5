import React, { useEffect, useRef, useState } from 'react';

interface InkTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const InkText: React.FC<InkTextProps> = ({ children, className = '', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div 
      ref={ref} 
      className={`${className} ${isVisible ? 'animate-ink-dry' : 'opacity-0'}`}
    >
      {children}
    </div>
  );
};

export default InkText;