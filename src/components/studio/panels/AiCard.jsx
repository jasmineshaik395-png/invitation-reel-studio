import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles } from "lucide-react";
import Field from "@/components/studio/Field";
import { useAuth } from "@/lib/AuthContext";
import { generateInvitationMessage } from "@/lib/server-fns";
import { t } from "@/lib/i18n";

const TONES = [
  { id: "romantic", key: "toneRomantic" },
  { id: "warm", key: "toneWarm" },
  { id: "formal", key: "toneFormal" },
  { id: "playful", key: "tonePlayful" },
  { id: "poetic", key: "tonePoetic" },
];

export default function AiCard({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const { isAuthenticated, navigateToLogin } = useAuth();
  const generate = useServerFn(generateInvitationMessage);
  const [tone, setTone] = useState("warm");
  const [extra, setExtra] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [needsSignIn, setNeedsSignIn] = useState(false);

  const run = async () => {
    setBusy(true);
    setError("");
    setNeedsSignIn(false);
    try {
      const result = await generate({
        data: {
          occasion: design.occasion,
          language: design.language,
          tone,
          partner1: design.partner1,
          partner2: design.partner2,
          date: design.date,
          venue: design.venue,
          extra,
        },
      });
      if (result?.message) update({ message: result.message });
    } catch (err) {
      if (err?.status === 401 || err?.status === 403) setNeedsSignIn(true);
      else setError(t(lang, "aiError"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="border border-gold/40 bg-gold/[0.06] p-3.5">
      <div className="flex items-start gap-2">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <div>
          <h4 className="font-heading text-[16px] font-semibold leading-tight text-ink">{t(lang, "aiTitle")}</h4>
          <p className="mt-1 text-[10.5px] leading-snug text-muted-foreground">{t(lang, "aiNote")}</p>
        </div>
      </div>

      <div className="mt-3 space-y-2.5">
        <Field label={t(lang, "tone")}>
          <select className="studio-field studio-select" value={tone} onChange={(event) => setTone(event.target.value)}>
            {TONES.map((item) => (
              <option key={item.id} value={item.id}>
                {t(lang, item.key)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t(lang, "extra")}>
          <input
            className="studio-field"
            value={extra}
            placeholder={t(lang, "extraPlaceholder")}
            onChange={(event) => setExtra(event.target.value)}
            maxLength={200}
          />
        </Field>

        {needsSignIn ? (
          <button
            type="button"
            onClick={navigateToLogin}
            className="inline-flex w-full items-center justify-center gap-2 bg-ink px-3 py-2.5 text-[11px] font-medium text-cream"
          >
            {t(lang, "signInToGenerate")}
          </button>
        ) : (
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 bg-ink px-3 py-2.5 text-[11px] font-medium text-cream transition-colors hover:bg-[#43332a] disabled:opacity-60"
          >
            {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-gold-soft" />}
            {busy ? t(lang, "generating") : t(lang, "generate")}
          </button>
        )}

        {error && <p className="text-[10.5px] leading-snug text-destructive">{error}</p>}
        {!isAuthenticated && !needsSignIn && (
          <p className="text-[10px] leading-snug text-muted-foreground">{t(lang, "aiNote2")}</p>
        )}
      </div>
    </div>
  );
}