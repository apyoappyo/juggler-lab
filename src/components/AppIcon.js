// 仮のアイコン（角丸の四角＋文字）。画像ができたら差し替える
export default function AppIcon({ text, color, size = 52 }) {
  return (
    <span
      className="app-icon"
      style={{ width: size, height: size, background: `linear-gradient(145deg, ${color[0]}, ${color[1]})`, fontSize: size * (text.length > 2 ? 0.3 : text.length > 1 ? 0.36 : 0.46) }}
      aria-hidden="true"
    >
      {text}
    </span>
  );
}
