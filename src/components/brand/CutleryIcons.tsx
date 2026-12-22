
interface IconProps {
  className?: string;
}

/* Tightly cropped viewBoxes so the icons sit flush beside type like a wordmark. */

export function KnifeIcon({ className = 'h-6 w-[0.6rem]' }: IconProps) {
  return (
    <svg
      viewBox="9.5 2 7 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true">
      
      <path d="M15 3c-2.8 1.6-4.5 4.6-4.5 8.5V13H15V3z" />
      <path d="M12.75 13v8" strokeWidth={2.4} />
    </svg>);

}

export function ForkIcon({ className = 'h-6 w-[0.65rem]' }: IconProps) {
  return (
    <svg
      viewBox="8 2 8 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true">
      
      <path d="M9 3v5M12 3v5M15 3v5" />
      <path d="M9 8a3 3 0 0 0 6 0" />
      <path d="M12 11v10" strokeWidth={2.4} />
    </svg>);

}
