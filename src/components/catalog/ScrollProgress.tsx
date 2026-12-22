
interface ScrollProgressProps {
  ratio: number;
  progress: number;
  label: string;
}

export function ScrollProgress({ ratio, progress, label }: ScrollProgressProps) {
  const thumbWidth = Math.max(ratio, 0.12);
  const left = progress * (1 - thumbWidth);
  const percent = Math.round(ratio >= 1 ? 100 : progress * 100);

  return (
    <div
      role="progressbar"
      aria-label={`${label} scroll position`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="relative h-1 w-full overflow-hidden rounded-full bg-white/10">
      
      <div
        className="absolute inset-y-0 rounded-full bg-tochi-green transition-[left] duration-100 ease-out"
        style={{ width: `${thumbWidth * 100}%`, left: `${left * 100}%` }} />
      
    </div>);

}
