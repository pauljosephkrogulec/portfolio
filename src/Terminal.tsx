import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Banner, ExecContext, complete, run } from "./commands";

type Entry = { id: number; input?: string; output?: ReactNode };

const SUGGESTIONS = ["help", "about", "skills", "experience", "projects", "contact", "cv"];

function Prompt() {
  return (
    <span className="prompt" aria-hidden="true">
      <span className="user">visiteur@pjk</span>:<span className="path">~</span>$
    </span>
  );
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, output: <Banner /> }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);

  const push = (entry: Omit<Entry, "id">) =>
    setEntries((e) => [...e, { id: nextId.current++, ...entry }]);

  const exec = useCallback(
    (raw: string) => {
      const line = raw.trim();
      const nextHistory = line ? [...history, line] : history;
      setHistory(nextHistory);
      setValue("");
      setCursor(null);
      const result = run(line, nextHistory);
      if (result.clear) setEntries([]);
      else setEntries((e) => [...e, { id: nextId.current++, input: raw, output: result.output }]);
      inputRef.current?.focus({ preventScroll: true });
    },
    [history],
  );

  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      exec(value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const i = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === null) return;
      const i = cursor + 1;
      if (i >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(i);
        setValue(history[i]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (!value.trim()) return;
      const matches = complete(value);
      if (matches.length === 1) setValue(matches[0] + " ");
      else if (matches.length > 1) {
        push({ input: value, output: <p className="muted">{matches.map((m) => m.split(" ").pop()).join("   ")}</p> });
      }
    } else if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setEntries([]);
    } else if (e.ctrlKey && e.key.toLowerCase() === "c") {
      if (window.getSelection()?.toString()) return; // let the user copy text
      e.preventDefault();
      push({ input: value + "^C" });
      setValue("");
      setCursor(null);
    }
  };

  // Clicking anywhere on the screen focuses the prompt, unless the user is selecting text.
  const focusInput = () => {
    if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <ExecContext.Provider value={exec}>
      <div className="window">
        <header className="titlebar">
          <span className="dot r" />
          <span className="dot y" />
          <span className="dot g" />
          <span className="title">visiteur@pjk: ~</span>
        </header>

        <main className="screen" ref={screenRef} onClick={focusInput}>
          {entries.map((entry) => (
            <section key={entry.id} className="entry">
              {entry.input !== undefined && (
                <div className="line">
                  <Prompt /> <span>{entry.input}</span>
                </div>
              )}
              {entry.output && <div className="out">{entry.output}</div>}
            </section>
          ))}

          <div className="line input-line">
            <Prompt />
            <input
              ref={inputRef}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setCursor(null);
              }}
              onKeyDown={onKeyDown}
              aria-label="Saisir une commande"
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
            />
          </div>
        </main>

        <nav className="chips" aria-label="Commandes rapides">
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => exec(s)}>
              {s}
            </button>
          ))}
        </nav>
      </div>
    </ExecContext.Provider>
  );
}
