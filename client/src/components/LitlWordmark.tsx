/**
 * LITL Wordmark SVG Component
 * 
 * Clean, geometric design with small "i" dot positioned PRECISELY on the horizontal bar of the first "L"
 * Bold circle border
 * Warm bronze color (#b8860b)
 * 
 * Geometry:
 * - Circle: center (100, 100), radius 85
 * - First L: vertical line from (40, 40) to (40, 140), horizontal bar from (40, 140) to (65, 140)
 * - i dot: circle at (55, 140) - sitting ON the horizontal bar
 * - i stem: vertical line from (53, 148) to (53, 165)
 * - T: vertical line from (75, 50) to (75, 140), horizontal bar from (65, 50) to (85, 50)
 * - Second L: vertical line from (95, 40) to (95, 140), horizontal bar from (95, 140) to (120, 140)
 */

export default function LitlWordmark({ className = "w-32 h-auto" }: { className?: string }) {
  const bronzeColor = "#b8860b";
  const strokeWidth = 5;
  const dotRadius = 5;

  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Bold circle border */}
      <circle
        cx="100"
        cy="100"
        r="85"
        fill="none"
        stroke={bronzeColor}
        strokeWidth="8"
      />

      {/* First "L" */}
      {/* Vertical line */}
      <line x1="40" y1="40" x2="40" y2="140" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Horizontal bar */}
      <line x1="40" y1="140" x2="65" y2="140" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />

      {/* Small "i" dot - SITTING ON the horizontal bar of the L */}
      <circle cx="55" cy="140" r={dotRadius} fill={bronzeColor} />

      {/* Small "i" stem - extends downward from the dot */}
      <line x1="53" y1="148" x2="53" y2="165" stroke={bronzeColor} strokeWidth="3" strokeLinecap="round" />

      {/* "T" */}
      {/* Horizontal bar at top */}
      <line x1="65" y1="50" x2="85" y2="50" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Vertical line */}
      <line x1="75" y1="50" x2="75" y2="140" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />

      {/* Second "L" */}
      {/* Vertical line */}
      <line x1="95" y1="40" x2="95" y2="140" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
      {/* Horizontal bar */}
      <line x1="95" y1="140" x2="120" y2="140" stroke={bronzeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}
