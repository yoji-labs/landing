import type { CSSProperties } from "react";
import { YojiLabsLoader } from "@/components/brand/YojiLabsLoader";
import styles from "@/components/brand/yojilabs-loader.module.css";

export const INTRO_ELEMENT_ID = "yojilabs-intro";
export const INTRO_STORAGE_KEY = "yojilabs:intro-seen";

/** Milliseconds. The overlay is gone at most CAP + FADE after it appears. */
const INTRO_TIMING = {
  /** Long enough for the mark and wordmark to land and be noticed. */
  min: 900,
  /** The fade starts no later than this, whatever the page is doing. */
  cap: 1100,
  fade: 250,
} as const;

// Runs while the document is still being parsed, so the decision is made before the
// first paint: no flash of the page, and no overlay at all on later loads. The page
// underneath is already server-rendered; the fade starts once it has painted.
const introScript = `(function(){
var el=document.getElementById(${JSON.stringify(INTRO_ELEMENT_ID)});
if(!el)return;
try{
if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
if(sessionStorage.getItem(${JSON.stringify(INTRO_STORAGE_KEY)}))return;
sessionStorage.setItem(${JSON.stringify(INTRO_STORAGE_KEY)},"1");
}catch(e){return}
var MIN=${INTRO_TIMING.min},CAP=${INTRO_TIMING.cap},FADE=${INTRO_TIMING.fade},start=performance.now();
el.setAttribute("data-state","play");
function done(){el.setAttribute("data-state","done")}
var capTimer=setTimeout(done,CAP+FADE+20);
function leave(){
if(performance.now()-start>=CAP)return;
clearTimeout(capTimer);
el.setAttribute("data-state","leave");
setTimeout(done,FADE+20);
}
function painted(){
requestAnimationFrame(function(){requestAnimationFrame(function(){
setTimeout(leave,Math.max(0,MIN-(performance.now()-start)));
})});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",painted,{once:true});
else painted();
})();`;

/**
 * The brand entrance. It is hidden by default and only the inline script can show it,
 * so it plays once per browser session, never without scripts, never with reduced
 * motion, and never on client-side navigation (the root layout does not re-render).
 */
export function YojiLabsLoaderOverlay() {
  const timing = {
    "--intro-cap": `${INTRO_TIMING.cap}ms`,
    "--intro-fade": `${INTRO_TIMING.fade}ms`,
  } as CSSProperties;

  return (
    <>
      <div
        id={INTRO_ELEMENT_ID}
        className={styles.overlay}
        style={timing}
        aria-hidden="true"
        // The script sets data-state before React hydrates.
        suppressHydrationWarning
      >
        <YojiLabsLoader size="md" variant="full" className={styles.intro} />
      </div>
      <script dangerouslySetInnerHTML={{ __html: introScript }} />
    </>
  );
}
