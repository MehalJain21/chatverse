const colors = { k: "#6b2d5c", y: "#ffe58a", o: "#ff9f5a", p: "#ff8fb8", g: "#b8e6a3", w: "#ffffff" };

export const chick = [
  "....kkkk....",
  "..kkyyyykk..",
  ".kyyyyyyyyk.",
  "kyykyyyykyyk",
  "kyykyyyykyyk",
  "kypyyooyypyk",
  "kyyyyooyyyyk",
  ".kyyyyyyyyk.",
  "..kkkkkkkk..",
];

export const frog = [
  "..kk....kk..",
  ".kwwk..kwwk.",
  ".kwkkkkkkwk.",
  "kggggggggggk",
  "kgpggggggpgk",
  "kggkggggkggk",
  "kgggkkkkgggk",
  ".kggggggggk.",
  "..kkkkkkkk..",
];

export default function Pixel({ art, size = 60 }) {
  return (
    <svg width={size} viewBox={`0 0 ${art[0].length} ${art.length}`} shapeRendering="crispEdges">
      {art.map((row, y) =>
        [...row].map((letter, x) =>
          letter === "." ? null : (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={colors[letter]} />
          )
        )
      )}
    </svg>
  );
}