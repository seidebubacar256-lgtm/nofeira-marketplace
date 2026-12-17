interface Props {
  /** Which side of the flag is red: 'left' band with star on green, real flag layout */
  className?: string;
}

/** Simplified Guiné-Bissau flag: red vertical band left with black star, green top / yellow bottom right */
export default function Flag({ className = 'h-4 w-6' }: Props) {
  return (
    <span
      className={`relative inline-flex overflow-hidden rounded-[3px] shadow-sm ${className}`}
      aria-label="Bandeira da Guiné-Bissau"
      role="img"
      style={{ width: '1.5em', height: '1em' }}
    >
      <span className="absolute inset-y-0 left-0 w-[37%] bg-nfred" />
      <span className="absolute right-0 top-0 h-1/2 w-[63%] bg-nfgreen" />
      <span className="absolute bottom-0 right-0 h-1/2 w-[63%] bg-nfyellow" />
      <span className="absolute left-[10%] top-1/2 -translate-y-1/2 text-[0.6em] leading-none text-black">★</span>
    </span>
  );
}
