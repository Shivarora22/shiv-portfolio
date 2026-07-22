import { useState, useRef } from "react";
import { profile, projects, skills } from "../data/profile";

// A small interactive terminal. Type a command, get a response.
// All commands live in the `run` function below — easy to add more.
export default function Terminal() {
  const [history, setHistory] = useState([
    { cmd: null, out: 'shiv-shell v2.0 — type "help" to see commands' },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef(null);

  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    // anyone trying to delete things gets the full experience
    if (cmd.startsWith("rm")) {
      return [
        "deleting portfolio...  3%",
        "deleting portfolio... 27%",
        "deleting portfolio... 68%",
        "",
        "⚠ AIWall intercepted the request. rollback complete. 🛡️",
        "",
        "fun fact: I literally built a prompt-injection firewall for a living.",
        "you thought a terminal on my OWN portfolio wouldn't have one?",
      ].join("\n");
    }
    switch (cmd) {
      case "help":
        return [
          "available commands:",
          "  whoami      — who is this guy",
          "  projects    — list github projects",
          "  skills      — dump the skill matrix",
          "  contact     — how to reach me",
          "  resume      — hire signal",
          "  sudo hire   — try it",
          "  clear       — wipe the screen",
        ].join("\n");
      case "whoami":
        return `${profile.name} — ${profile.role} @ ${profile.company}.\n${profile.tagline}`;
      case "projects":
        return projects.map((p) => `  ${p.name.padEnd(28)} [${p.lang}]`).join("\n");
      case "skills":
        return Object.entries(skills)
          .map(([k, v]) => `  ${k.padEnd(12)} ${v.join(", ")}`)
          .join("\n");
      case "contact":
        return `  email    ${profile.email}\n  github   ${profile.github}\n  linkedin ${profile.linkedin}`;
      case "resume":
        return "status: open to interesting problems. email me → " + profile.email;
      case "sudo hire":
        return "[sudo] permission granted. drafting offer letter... just kidding — email me.";
      case "clear":
        return "__CLEAR__";
      case "":
        return null;
      default:
        return `command not found: ${cmd} — type "help"`;
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    const out = run(input);
    if (out === "__CLEAR__") {
      setHistory([]);
    } else {
      setHistory([...history, { cmd: input, out: out ?? "" }]);
    }
    setInput("");
  }

  return (
    <div className="terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="terminal-title">shiv@local — interactive</span>
      </div>
      <div className="terminal-body">
        {history.map((h, i) => (
          <div key={i}>
            {h.cmd !== null && <div className="term-cmd"><span className="prompt">λ</span> {h.cmd}</div>}
            {h.out && <pre className="term-out">{h.out}</pre>}
          </div>
        ))}
        <form onSubmit={onSubmit} className="term-input-row">
          <span className="prompt">λ</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='try "help"'
            spellCheck="false"
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
