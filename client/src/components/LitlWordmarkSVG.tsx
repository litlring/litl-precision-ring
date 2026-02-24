/**
 * LITL Wordmark SVG Component
 * 
 * Art Deco style "litl" wordmark with small dot above the "i"
 * Rendered as inline SVG for perfect transparency and no background artifacts
 * Warm bronze color (#b8860b)
 */

export default function LitlWordmarkSVG({ className = "w-12 h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 80"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMinYMin meet"
    >
      {/* "l" - first letter */}
      <text x="10" y="65" fontFamily="Georgia, serif" fontSize="60" fontWeight="700" fill="#b8860b">l</text>
      
      {/* "i" - custom drawn with refined line (no font character) */}
      {/* Dot above the i */}
      <circle cx="50" cy="12" r="4" fill="#b8860b" />
      {/* Stem of the i - refined vertical line matching letter weight */}
      <line x1="50" y1="25" x2="50" y2="62" stroke="#b8860b" strokeWidth="7" strokeLinecap="round" />
      
      {/* "t" - third letter */}
      <text x="70" y="65" fontFamily="Georgia, serif" fontSize="60" fontWeight="700" fill="#b8860b">t</text>
      
      {/* "l" - fourth letter */}
      <text x="105" y="65" fontFamily="Georgia, serif" fontSize="60" fontWeight="700" fill="#b8860b">l</text>
    </svg>
  );
}
