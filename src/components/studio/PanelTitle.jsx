export default function PanelTitle({ title, note }) {
  return (
    <div className="border-b border-line pb-3">
      <h3 className="font-heading text-[19px] font-semibold leading-tight text-ink">{title}</h3>
      {note && <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{note}</p>}
    </div>
  );
}