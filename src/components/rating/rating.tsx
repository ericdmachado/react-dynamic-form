import { useState } from "react";
import { Star } from "lucide-react";

type RatingProps = {
  value?: number;
  max?: number;
  onChange?: (value: number) => void;
  size?: number;
  color?: string;
};

export function Rating({
  value = 0,
  max = 5,
  onChange,
  size = 24,
  color = "#f5b50a",
}: RatingProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const current = hoverValue ?? value;

  return (
    <div className="flex gap-0 items-center">
      {Array.from({ length: max }, (_, i) => {
        const index = i + 1;
        const filled = index <= current;

        return (
          <Star
            key={index}
            size={size}
            color={filled ? color : "rgba(255, 255, 255, 0.3)"}
            fill={filled ? color : "none"}
            className="cursor-pointer transition-all duration-150"
            onMouseEnter={() => setHoverValue(index)}
            onMouseLeave={() => setHoverValue(null)}
            onClick={() => {
              if (value === index) onChange?.(0);
              else onChange?.(index);
            }}
          />
        );
      })}
      <span className="text-sm ml-2">( {value} )</span>
    </div>
  );
}
