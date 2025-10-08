import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  rating: number;
  totalStars?: number;
  className?: string;
  starClassName?: string;
}

export default function StarRating({ rating, totalStars = 5, className, starClassName }: StarRatingProps) {
  return (
    <div className={cn("flex items-center", className)}>
      {[...Array(totalStars)].map((_, index) => {
        const starValue = index + 1;
        return (
          <Star
            key={index}
            className={cn(
              "h-5 w-5",
              starValue <= Math.round(rating) ? "text-primary fill-primary" : "text-muted-foreground/50",
              starClassName
            )}
          />
        );
      })}
    </div>
  );
}
