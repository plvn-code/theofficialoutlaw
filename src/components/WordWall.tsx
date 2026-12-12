/** Background like the OUTLAW jacquard beanie: rows of the word, alternating direction. Decorative. */
export function WordWall({ rows = 9 }: { rows?: number }) {
  const line = Array.from({ length: 14 }, () => "OUTLAW").join(" ");
  return (
    <div className="wall" aria-hidden>
      {Array.from({ length: rows }, (_, i) => (
        <span key={i} className={i % 2 ? "wall__row wall__row--flip" : "wall__row"}>
          {line}
        </span>
      ))}
    </div>
  );
}
