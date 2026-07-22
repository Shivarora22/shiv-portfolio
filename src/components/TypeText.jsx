import { useState, useEffect } from "react";

// Types out `text` character by character, like an LLM streaming tokens.
// Usage: <TypeText text="hello" speed={30} />
export default function TypeText({ text, speed = 25 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const timer = setTimeout(() => setCount(count + 1), speed);
    return () => clearTimeout(timer);
  }, [count, text, speed]);

  return (
    <span>
      {text.slice(0, count)}
      {count < text.length && <span className="caret">▋</span>}
    </span>
  );
}
