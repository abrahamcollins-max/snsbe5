import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarShardProps {
  id: string;
  onCollect: (id: string) => void;
  className?: string;
}

const StarShard: React.FC<StarShardProps> = ({ id, onCollect, className = '' }) => {
  const [collected, setCollected] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!collected) {
        setCollected(true);
        onCollect(id);
    }
  };

  if (collected) return null;

  return (
    <div 
        className={`absolute cursor-pointer animate-twinkle group z-50 ${className}`} 
        onClick={handleClick}
        title="A Shard of Wisdom?"
    >
       <Star className="w-4 h-4 text-magical-gold/30 group-hover:text-magical-gold transition-colors drop-shadow-[0_0_5px_gold]" />
    </div>
  );
};

export default StarShard;