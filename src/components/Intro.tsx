import type { CSSProperties } from "react";

/**
 * "Welcome to gladwinstudio" splash, shown once per browser session on a full page load.
 *
 * It runs on plain CSS plus a tiny inline script, so it plays immediately and doesn't wait
 * for React to hydrate. The page renders underneath the whole time. Skipped for
 * reduced-motion users; any tap or key press dismisses it early.
 */

// English first so the opening frame reads instantly, then the loop, then back to English to land on.
const GREETINGS = [
  { text: "Welcome to", lang: "en" },
  { text: "நல்வரவு", lang: "ta" },
  { text: "സ്വാഗതം", lang: "ml" },
  { text: "स्वागत है", lang: "hi" },
  { text: "Bienvenue chez", lang: "fr" },
  { text: "Bienvenido a", lang: "es" },
  { text: "Welcome to", lang: "en" },
];

const WORD_MS = 300;
const HOLD_MS = 450; // time on the final word before the curtain lifts
const EXIT_MS = 650;
const TOTAL_MS = WORD_MS * (GREETINGS.length - 1) + HOLD_MS;

const script = `(function(){
var d=document.documentElement,t0=performance.now();
try{
  if(sessionStorage.getItem("intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  sessionStorage.setItem("intro-seen","1");
}catch(e){return}
d.dataset.intro="on";
d.style.setProperty("--intro-delay","${TOTAL_MS}ms");
function end(){
  if(d.dataset.intro!=="on")return;
  d.dataset.intro="out";
  d.style.setProperty("--intro-delay",Math.round(performance.now()-t0)+"ms");
  setTimeout(function(){d.dataset.intro="done"},${EXIT_MS});
}
setTimeout(end,${TOTAL_MS});
addEventListener("pointerdown",end,{once:true});
addEventListener("keydown",end,{once:true});
})()`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <div
        className="intro"
        aria-hidden="true"
        style={{ "--word-ms": `${WORD_MS}ms`, "--exit-ms": `${EXIT_MS}ms` } as CSSProperties}
      >
        <div className="intro-inner">
          <p className="intro-greeting">
            {GREETINGS.map((g, i) => (
              <span
                key={i}
                lang={g.lang}
                className={i === GREETINGS.length - 1 ? "intro-word is-last" : "intro-word"}
                style={{ "--w": i } as CSSProperties}
              >
                {g.text}
              </span>
            ))}
          </p>
          <p className="intro-brand">
            gladwinstudio
            <span className="intro-dot" />
          </p>
        </div>
      </div>
    </>
  );
}
