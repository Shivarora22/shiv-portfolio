import { useState, useEffect } from "react";

// Fake model-boot loading screen. Lines appear one by one, then the
// overlay fades out. Click or press any key to skip instantly.
const LINES = [
  "$ ./shiv-arora --serve",
  "> loading my safetensors... shiv-arora-v2.safetensors ████████ 100%",
  "> allocating KV cache... done",
  "> warming up attention layers... done",
  "> serving /v1/portfolio/shiv — ready",
];

const LINE_DELAY = 350; // ms between lines
const EXIT_DELAY = 500; // pause after last line before fading

export default function Boot({ onDone }) {
  const [shown, setShown] = useState(1); // how many lines are visible
  const [fading, setFading] = useState(false);

  // Reveal lines one by one, then start the fade-out.
  useEffect(() => {
    if (fading) return;
    const timer = setTimeout(() => {
      if (shown < LINES.length) setShown(shown + 1);
      else setFading(true);
    }, shown < LINES.length ? LINE_DELAY : EXIT_DELAY);
    return () => clearTimeout(timer);
  }, [shown, fading]);

  // Once fading, unmount after the CSS transition finishes.
  useEffect(() => {
    if (!fading) return;
    const timer = setTimeout(onDone, 400);
    return () => clearTimeout(timer);
  }, [fading, onDone]);

  // Any key or click skips straight to the fade.
  useEffect(() => {
    const skip = () => setFading(true);
    window.addEventListener("keydown", skip);
    window.addEventListener("click", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      window.removeEventListener("click", skip);
    };
  }, []);

  return (
    <div className={fading ? "boot-overlay fading" : "boot-overlay"}>
      <div className="boot-lines">
        {LINES.slice(0, shown).map((line, i) => (
          <p key={i} className={i === 0 ? "boot-cmd" : "boot-log"}>
            {line}
            {i === shown - 1 && !fading && <span className="caret">▋</span>}
          </p>
        ))}
      </div>
      <p className="boot-skip">press any key to skip</p>
    </div>
  );
}
