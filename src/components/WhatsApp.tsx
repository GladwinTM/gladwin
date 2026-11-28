"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { contact, profile, studio, studioMailto, telLink, whatsappLink } from "@/data/site";

/* ── Shared ──────────────────────────────────────────────
   Any button on the site can open the chat panel (optionally on a preset)
   by dispatching this event. Without JS, the button's href still goes to WhatsApp. */
const OPEN_EVENT = "whatsapp:open";
type OpenDetail = { preset?: string };

export function openWhatsApp(preset?: string) {
  window.dispatchEvent(new CustomEvent<OpenDetail>(OPEN_EVENT, { detail: { preset } }));
}

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** A link to WhatsApp that opens the on-site chat panel instead when JS is running. */
export function WhatsAppButton({
  preset,
  className = "btn btn-wa",
  children,
}: {
  preset?: string;
  className?: string;
  children: ReactNode;
}) {
  const message = contact.presets.find((p) => p.label === preset)?.message ?? "";
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        openWhatsApp(preset);
      }}
    >
      {children}
    </a>
  );
}

/* ── Nudge timing ────────────────────────────────────── */
const FIRST_NUDGE_MS = 9_000; // first time, shortly after landing
const LATER_NUDGE_MS = 30_000; // on later page views
const NUDGE_VISIBLE_MS = 14_000; // hide again on its own if ignored
const MAX_NUDGES = 3; // per browser session
const KEY_COUNT = "wa:nudges";
const KEY_STOP = "wa:stop";

function store(key: string, value?: string) {
  try {
    if (value === undefined) return sessionStorage.getItem(key);
    sessionStorage.setItem(key, value);
  } catch {
    /* storage blocked — fine, nudges just won't be capped */
  }
  return null;
}

function nudgeCopy(pathname: string) {
  if (pathname.startsWith("/studio")) return "Need a website or AI tool? Get a quick quote on WhatsApp.";
  if (pathname.startsWith("/work")) return "Like what you see? Let's build yours. Message me on WhatsApp.";
  if (pathname.startsWith("/about")) return "Hiring or have a project? I'm one message away on WhatsApp.";
  return "Hi 👋 Have a project in mind? Chat with me on WhatsApp. I reply fast.";
}

/* ── Floating widget ─────────────────────────────────── */
export function WhatsAppWidget() {
  const pathname = usePathname();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [preset, setPreset] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  const choosePreset = useCallback((label: string) => {
    const p = contact.presets.find((x) => x.label === label);
    if (!p) return;
    setPreset(p.label);
    setMessage(p.message);
    // Put the cursor at the first blank so they can start typing straight away.
    requestAnimationFrame(() => {
      const el = textRef.current;
      if (!el) return;
      const firstBlank = p.message.indexOf(": \n");
      const pos = firstBlank === -1 ? p.message.length : firstBlank + 2;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }, []);

  const show = useCallback(
    (withPreset?: string) => {
      setOpen(true);
      setNudge(false);
      store(KEY_STOP, "1"); // they've found it, stop nudging
      if (withPreset) choosePreset(withPreset);
      else requestAnimationFrame(() => textRef.current?.focus());
    },
    [choosePreset],
  );

  const close = useCallback(() => {
    setOpen(false);
    fabRef.current?.focus();
  }, []);

  // Open from anywhere on the site.
  useEffect(() => {
    const onOpen = (e: Event) => show((e as CustomEvent<OpenDetail>).detail?.preset);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [show]);

  // Nudge now and then: once soon after landing, then occasionally on later pages.
  useEffect(() => {
    if (open || store(KEY_STOP)) return;
    const count = Number(store(KEY_COUNT) ?? 0);
    if (count >= MAX_NUDGES) return;
    let hideTimer: ReturnType<typeof setTimeout>;
    const showTimer = setTimeout(
      () => {
        setNudge(true);
        store(KEY_COUNT, String(count + 1));
        hideTimer = setTimeout(() => setNudge(false), NUDGE_VISIBLE_MS);
      },
      count === 0 ? FIRST_NUDGE_MS : LATER_NUDGE_MS,
    );
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [pathname, open]);

  // Escape and click-outside close the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !fabRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const body = message.trim();
  const finalText = body
    ? `${body}${name.trim() ? `\n\n— ${name.trim()}` : ""}\n\n(Sent from ${studio.name} website)`
    : "";

  return (
    <div className="wa-root" data-open={open || undefined}>
      {/* Nudge bubble */}
      {nudge && !open && (
        <div className="wa-nudge" role="status">
          <button type="button" className="wa-nudge-body" onClick={() => show()}>
            <span className="label !text-[0.62rem] text-wa">{profile.shortName} · online</span>
            <span className="mt-1 block text-sm leading-snug text-fg">{nudgeCopy(pathname)}</span>
          </button>
          <button
            type="button"
            aria-label="Dismiss"
            className="wa-nudge-close"
            onClick={() => {
              setNudge(false);
              store(KEY_STOP, "1");
            }}
          >
            ×
          </button>
        </div>
      )}

      {/* Chat panel */}
      {open && (
        <div ref={panelRef} role="dialog" aria-modal="false" aria-labelledby={titleId} className="wa-panel">
          <header className="flex items-center gap-3 bg-wa-deep px-4 py-3.5 text-white">
            <span className="relative h-10 w-10 shrink-0">
              {profile.photo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={profile.photo} alt="" className="h-10 w-10 rounded-full bg-white/15 object-cover object-top" />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 font-semibold">G</span>
              )}
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-wa-deep bg-wa" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span id={titleId} className="block truncate font-semibold leading-tight">
                {profile.shortName} · {studio.name}
              </span>
              <span className="block truncate text-xs text-white/75">{contact.replyTime}</span>
            </span>
            <button type="button" onClick={close} aria-label="Close chat" className="flex h-9 w-9 items-center justify-center rounded-full text-xl leading-none hover:bg-white/15">
              ×
            </button>
          </header>

          <div className="wa-body">
            <p className="wa-bubble">{contact.greeting}</p>

            <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Quick topics">
              {contact.presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  aria-pressed={preset === p.label}
                  onClick={() => choosePreset(p.label)}
                  className="wa-chip"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <label className="mt-5 block">
              <span className="label !text-[0.62rem]">Your name (optional)</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                placeholder="e.g. Priya, Riya Oils"
                className="wa-input mt-1.5"
              />
            </label>
            <label className="mt-3 block">
              <span className="label !text-[0.62rem]">Message</span>
              <textarea
                ref={textRef}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (!e.target.value) setPreset(null);
                }}
                rows={6}
                placeholder="Type your message, or pick a topic above…"
                className="wa-input mt-1.5 resize-none leading-relaxed"
              />
            </label>
          </div>

          <footer className="border-t border-line p-4">
            <a
              href={finalText ? whatsappLink(finalText) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!finalText}
              onClick={(e) => {
                if (!finalText) {
                  e.preventDefault();
                  textRef.current?.focus();
                }
              }}
              className="btn btn-wa w-full"
            >
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" /> Send on WhatsApp
            </a>
            <div className="mt-3 flex items-center justify-center gap-4 text-xs text-muted">
              <a href={telLink} className="link-u hover:text-fg">Call {contact.phone}</a>
              <span aria-hidden="true" className="text-faint">·</span>
              <a href={studioMailto} className="link-u hover:text-fg">Email instead</a>
            </div>
          </footer>
        </div>
      )}

      {/* Floating button */}
      <button
        ref={fabRef}
        type="button"
        onClick={() => (open ? close() : show())}
        aria-expanded={open}
        aria-label={open ? "Close WhatsApp chat" : "Chat with Gladwin on WhatsApp"}
        className="wa-fab"
      >
        <WhatsAppIcon className="h-7 w-7" />
        {nudge && !open && <span className="wa-badge" aria-hidden="true">1</span>}
      </button>
    </div>
  );
}
