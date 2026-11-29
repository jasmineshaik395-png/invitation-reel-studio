import { useMemo } from "react";
import { buildSvg } from "@/lib/svg";
import { cn } from "@/lib/utils";

// Renders the invitation artwork. The SVG is the single source of truth, so the
// preview and every export stay identical.
export default function InvitationCard({ design, className, onPointerDown, cardRef }) {
  const markup = useMemo(() => buildSvg(design), [design]);

  return (
    <div
      ref={cardRef}
      className={cn("invitation-svg w-full select-none", className)}
      onPointerDown={onPointerDown}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}