import { motion } from 'framer-motion';

interface AnimatedProgressProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  color?: string;
}

export function AnimatedProgress({
  value,
  size = 80,
  strokeWidth = 6,
  label,
  color = 'hsl(220 70% 50%)',
}: AnimatedProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="hsl(220 20% 20%)"
            strokeWidth={strokeWidth}
          />
          {/* Progress circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
          />
        </svg>
        {/* Value text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.8 }}
            className="text-sm font-semibold text-white"
          >
            {value}%
          </motion.span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground text-center">{label}</span>
    </div>
  );
}

interface StarRatingProps {
  stars: number;
  maxStars?: number;
}

export function StarRating({ stars, maxStars = 5 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: maxStars }).map((_, i) => {
        const filled = i < Math.floor(stars);
        const halfFilled = !filled && i < stars;
        
        return (
          <svg
            key={i}
            className={`w-4 h-4 ${
              filled
                ? 'text-yellow-400 fill-yellow-400'
                : halfFilled
                ? 'text-yellow-400'
                : 'text-gray-600'
            }`}
            viewBox="0 0 20 20"
          >
            <defs>
              {halfFilled && (
                <linearGradient id={`half-star-${i}`}>
                  <stop offset="50%" stopColor="currentColor" />
                  <stop offset="50%" stopColor="transparent" />
                </linearGradient>
              )}
            </defs>
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
              fill={halfFilled ? `url(#half-star-${i})` : filled ? 'currentColor' : 'none'}
              stroke="currentColor"
              strokeWidth="1"
            />
          </svg>
        );
      })}
      <span className="ml-2 text-sm text-muted-foreground">{stars.toFixed(1)}</span>
    </div>
  );
}
