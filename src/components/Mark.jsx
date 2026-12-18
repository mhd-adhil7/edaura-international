/**
 * Highlighted word treatment: heavier weight with a hand-drawn gold stroke
 * underneath. Inside an AnimatedHeading the stroke draws in once the line
 * has revealed.
 */
export default function Mark({ children, plain = false }) {
  return <span className={`mark${plain ? ' mark--plain' : ''}`}>{children}</span>
}
