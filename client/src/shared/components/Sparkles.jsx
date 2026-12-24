import "../../styles/sparkles.css";

const sparkles = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  animationDelay: `${(i % 6) * 0.4}s`,
}));

export default function Sparkles() {
  return (
    <div className="sparkles" aria-hidden="true">
      {sparkles.map((style, i) => (
        <span key={i} style={style}>✦</span>
      ))}
    </div>
  );
}