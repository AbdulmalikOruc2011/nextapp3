"use client";

interface RatingProps {
  value: number;
  max?: number;
  interactive?: boolean;
  onChange?: (value: number) => void;
}

export default function Rating({
  value,
  max = 5,
  interactive = false,
  onChange,
}: RatingProps) {
  const stars = Array.from({ length: max }, (_, idx) => idx + 1);

  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rating ${value} of ${max}`}>
      {stars.map((star) => {
        const filled = star <= Math.round(value);
        if (interactive && onChange) {
          return (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              className={`rounded px-1 text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${
                filled ? "text-secondary" : "text-slate-400 hover:text-secondary/80"
              }`}
            >
              ★
            </button>
          );
        }
        return (
          <span
            key={star}
            className={`text-sm ${filled ? "text-secondary" : "text-slate-400"}`}
          >
            ★
          </span>
        );
      })}
      <span className="ml-1 text-xs font-semibold tabular-nums text-slate-600 dark:text-slate-300">
        {value.toFixed(1)}
      </span>
    </div>
  );
}