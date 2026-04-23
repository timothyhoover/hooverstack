import { useEffect, useReducer, useRef } from 'react';
import { runCommand } from '~/lib/terminal/commands';
import type { CommandOutput } from '~/lib/terminal/types';

type Entry =
  | { kind: 'input'; text: string }
  | { kind: 'output'; lines: string[] };

type State = {
  buffer: Entry[];
  history: string[];
  historyIdx: number | null;
  current: string;
};

type Action =
  | { type: 'type'; value: string }
  | { type: 'submit'; input: string; result: CommandOutput }
  | { type: 'historyPrev' }
  | { type: 'historyNext' }
  | { type: 'clear' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'type':
      return { ...state, current: action.value, historyIdx: null };
    case 'submit': {
      const trimmed = action.input.trim();
      const nextHistory = trimmed ? [...state.history, trimmed] : state.history;

      const echo: Entry = { kind: 'input', text: action.input };
      let nextBuffer: Entry[] = [...state.buffer, echo];

      if (action.result.kind === 'text') {
        nextBuffer.push({ kind: 'output', lines: action.result.lines });
      } else if (action.result.kind === 'clear') {
        nextBuffer = [];
      }
      // navigate + exit handled in the submit handler

      return {
        buffer: nextBuffer,
        history: nextHistory,
        historyIdx: null,
        current: '',
      };
    }
    case 'historyPrev': {
      if (state.history.length === 0) return state;
      const idx =
        state.historyIdx === null
          ? state.history.length - 1
          : Math.max(0, state.historyIdx - 1);
      return { ...state, historyIdx: idx, current: state.history[idx] };
    }
    case 'historyNext': {
      if (state.historyIdx === null) return state;
      const idx = state.historyIdx + 1;
      if (idx >= state.history.length) {
        return { ...state, historyIdx: null, current: '' };
      }
      return { ...state, historyIdx: idx, current: state.history[idx] };
    }
    case 'clear':
      return { ...state, buffer: [] };
  }
}

const initial: State = {
  buffer: [{ kind: 'output', lines: ['Type "help" for commands. Esc to close.'] }],
  history: [],
  historyIdx: null,
  current: '',
};

export function Terminal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [state, dispatch] = useReducer(reducer, initial);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [state.buffer]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = state.current;
    const result = runCommand(input);
    dispatch({ type: 'submit', input, result });

    if (result.kind === 'navigate') {
      if (result.external) {
        window.open(result.url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = result.url;
      }
    } else if (result.kind === 'exit') {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      aria-modal="true"
      className="terminal-root"
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
    >
      <div ref={bodyRef} className="terminal-body">
        {state.buffer.map((entry, i) =>
          entry.kind === 'input' ? (
            <div key={i} className="terminal-line">
              <span className="terminal-prompt">~$</span> {entry.text}
            </div>
          ) : (
            entry.lines.map((line, j) => (
              <div key={`${i}-${j}`} className="terminal-line terminal-output">
                {line}
              </div>
            ))
          ),
        )}
      </div>
      <form onSubmit={handleSubmit} className="terminal-form">
        <span className="terminal-prompt">~$</span>
        <input
          ref={inputRef}
          type="text"
          role="textbox"
          aria-label="Command input"
          className="terminal-input"
          value={state.current}
          onChange={(e) => dispatch({ type: 'type', value: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              dispatch({ type: 'historyPrev' });
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              dispatch({ type: 'historyNext' });
            }
          }}
          autoComplete="off"
          spellCheck={false}
        />
      </form>
      <style>{`
        .terminal-root {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          height: 40vh;
          background: var(--bg-2);
          border-top: 2px solid var(--accent-hot);
          color: var(--text);
          font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', monospace;
          font-size: 13px;
          z-index: 9998;
          display: flex;
          flex-direction: column;
        }
        .terminal-body {
          flex: 1;
          overflow-y: auto;
          padding: 16px 20px;
          line-height: 1.55;
        }
        .terminal-line { white-space: pre; }
        .terminal-output { color: var(--muted); }
        .terminal-prompt { color: var(--accent-cool); }
        .terminal-form {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-top: 1px solid var(--border);
        }
        .terminal-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          font-family: inherit;
          font-size: inherit;
        }
      `}</style>
    </div>
  );
}
