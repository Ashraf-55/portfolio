import type { ServiceArt as Kind } from "@/content";

const art: Record<Kind, string[]> = {
  site: ["M10 14h180v112H10z", "M10 34h180", "M26 56h74M26 72h56", "M26 90h36v16H26z", "M122 106V52h50v54zM122 92l18-20 14 14 8-8 10 10"],
  store: ["M30 52h140v74H30z", "M22 52 36 14h128l14 38z", "M22 52c0 22 39 22 39 0 0 22 39 22 39 0 0 22 39 22 39 0 0 22 39 22 39 0", "M46 84h44v42H46z", "M108 84h44v26h-44z"],
  system: ["M10 14h180v112H10z", "M54 14v112", "M20 34h24M20 50h24M20 66h24", "M68 28h34v26H68zM112 28h34v26h-34zM156 28h24v26h-24z", "M68 112l24-24 20 12 30-34 38 20"],
  speed: ["M24 118a78 78 0 1 1 152 0", "M100 40v14M45 63l10 9M155 63l-10 9", "M100 110l42-38", "M100 110m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0", "M60 130h80"],
};

export function ServiceArt({ kind }: { kind: Kind }) {
  return (
    <svg className="art" viewBox="0 0 200 140" aria-hidden="true">
      {art[kind].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
