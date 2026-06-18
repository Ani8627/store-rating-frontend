import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface RatingStarsProps {
  rating: number;
  max?: number;
  readOnly?: boolean;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function RatingStars({
  rating,
  max = 5,
  readOnly = true,
  onRatingChange,
  size = 'md',
  className
}: RatingStarsProps) {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
  };

  const handleMouseEnter = (index: number) => {
    if (!readOnly) setHoverRating(index);
  };

  const handleMouseLeave = () => {
    if (!readOnly) setHoverRating(null);
  };

  const handleClick = (index: number) => {
    if (!readOnly && onRatingChange) onRatingChange(index);
  };

  const currentRating = hoverRating !== null ? hoverRating : rating;

  return (
    <div className={cn("flex items-center gap-1", className)} onMouseLeave={handleMouseLeave}>
      {Array.from({ length: max }).map((_, i) => {
        const index = i + 1;
        const isFilled = index <= currentRating;
        const isPartial = !isFilled && index - 0.5 <= currentRating;

        return (
          <motion.button
            key={i}
            type="button"
            disabled={readOnly}
            onClick={() => handleClick(index)}
            onMouseEnter={() => handleMouseEnter(index)}
            whileHover={!readOnly ? { scale: 1.1 } : {}}
            whileTap={!readOnly ? { scale: 0.9 } : {}}
            className={cn(
              "focus:outline-none transition-colors",
              readOnly ? "cursor-default" : "cursor-pointer"
            )}
          >
            <Star
              className={cn(
                sizes[size],
                isFilled || isPartial ? "fill-amber-400 text-amber-400" : "fill-muted text-muted-foreground",
                isPartial && "opacity-50" // Simple hack for half-star
              )}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
