export default function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1 block text-[10px] leading-snug text-muted-foreground">{hint}</span>}
    </label>
  );
}