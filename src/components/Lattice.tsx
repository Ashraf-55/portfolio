/** Triangular lattice, after the mashrabiya-style window in the certificate photo. */
export function Lattice({ id }: { id: string }) {
  return (
    <svg className="lattice" aria-hidden="true">
      <defs>
        <pattern id={id} width="56" height="97" patternUnits="userSpaceOnUse">
          <path d="M0 0H56M0 48.5H56M0 97H56M0 0 28 48.5 0 97M56 0 28 48.5 56 97" />
          <circle cx="28" cy="48.5" r="4.5" />
          <circle cx="0" cy="0" r="4.5" />
          <circle cx="56" cy="0" r="4.5" />
          <circle cx="0" cy="97" r="4.5" />
          <circle cx="56" cy="97" r="4.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

const TEETH = 12;

/** Row of triangles that grows out of the next section's ground as it arrives. */
export function Teeth() {
  return (
    <svg className="teeth" viewBox={`0 0 ${TEETH * 100} 86`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: TEETH + 1 }, (_, i) => (
        <path key={i} d={`M${i * 100 - 50} 87h100l-50-87z`} />
      ))}
    </svg>
  );
}
