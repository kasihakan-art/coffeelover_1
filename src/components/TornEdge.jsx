/** Torn-paper section divider — draws the NEXT section's colour as a jagged edge. */
export default function TornEdge({ color = "#f4f1e8", className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-[0] ${className}`}
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="block h-9 w-full sm:h-12"
      >
        <path
          fill={color}
          opacity="0.45"
          transform="translate(0 -8)"
          d="M0 38 L45 26 L90 40 L135 18 L180 32 L225 24 L270 42 L315 20 L360 30 L405 16 L450 34 L495 22 L540 38 L585 14 L630 28 L675 20 L720 40 L765 18 L810 30 L855 24 L900 42 L945 16 L990 32 L1035 22 L1080 38 L1125 14 L1170 28 L1215 20 L1260 36 L1305 24 L1350 30 L1395 16 L1440 26 L1440 60 L0 60 Z"
        />
        <path
          fill={color}
          d="M0 38 L45 26 L90 40 L135 18 L180 32 L225 24 L270 42 L315 20 L360 30 L405 16 L450 34 L495 22 L540 38 L585 14 L630 28 L675 20 L720 40 L765 18 L810 30 L855 24 L900 42 L945 16 L990 32 L1035 22 L1080 38 L1125 14 L1170 28 L1215 20 L1260 36 L1305 24 L1350 30 L1395 16 L1440 26 L1440 60 L0 60 Z"
        />
      </svg>
    </div>
  );
}
