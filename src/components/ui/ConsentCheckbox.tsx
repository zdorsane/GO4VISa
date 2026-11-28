import type { Dict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/**
 * Required consent checkbox shown with every form, with a link to the Privacy Policy
 * (opened in a new tab so a half-filled form is not lost).
 */
export function ConsentCheckbox({
  id,
  lang,
  t,
  kind,
  checked,
  onChange,
  error,
  tone = "light",
}: {
  id: string;
  lang: Locale;
  t: Dict["consent"];
  kind: "booking" | "feedback" | "newsletter";
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: boolean;
  tone?: "light" | "dark";
}) {
  const [before, after] = t[kind].split("{privacy}");
  const dark = tone === "dark";
  return (
    <div>
      <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${dark ? "text-mist" : "text-slate"}`}>
        <input
          id={id}
          name="consent"
          type="checkbox"
          required
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`mt-0.5 h-4 w-4 shrink-0 cursor-pointer ${dark ? "accent-gold" : "accent-ocean"}`}
        />
        <span>
          {before}
          <a
            href={`/${lang}/privacy`}
            target="_blank"
            rel="noopener"
            className={`font-semibold underline underline-offset-2 ${dark ? "text-gold hover:text-amber" : "text-ocean hover:text-midnight"}`}
          >
            {t.privacy}
          </a>
          {after}
        </span>
      </label>
      {error && (
        <p id={`${id}-error`} role="alert" className={`mt-1.5 text-sm font-medium ${dark ? "text-orange-300" : "text-[#B42318]"}`}>
          {t.required}
        </p>
      )}
    </div>
  );
}
