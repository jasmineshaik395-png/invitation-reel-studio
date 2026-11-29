export default function SliderRow({ label, value, min, max, step, onChange, display }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">{label}</span>
        <span className="text-[10px] tabular-nums text-muted-foreground">{display}</span>
      </div>
      <input
        type="range"
        className="studio-range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}