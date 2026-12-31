import { useState, type FormEvent } from "react";
import { useStoredList } from "./storage";

const APP_NAME = "Canary Starter App";

type Item = { id: number; text: string; done: boolean };

export function App() {
  const [items, setItems] = useStoredList<Item[]>("items", []);
  const [text, setText] = useState("");

  const add = (event: FormEvent) => {
    event.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setItems([{ id: Date.now(), text: clean, done: false }, ...items]);
    setText("");
  };
  const toggle = (id: number) => setItems(items.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  const remove = (id: number) => setItems(items.filter((item) => item.id !== id));

  const left = items.filter((item) => !item.done).length;
  const summary = items.length === 0 ? "Add your first thing below" : left === 0 ? "All done" : `${left} to go`;

  return (
    <main>
      <header>
        <h1>{APP_NAME}</h1>
        <p aria-live="polite">{summary}</p>
      </header>

      <form onSubmit={add}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add something"
          aria-label="Add something"
          enterKeyHint="done"
        />
        <button type="submit" disabled={!text.trim()}>
          Add
        </button>
      </form>

      {items.length === 0 ? (
        <p className="empty">Whatever you add stays on this phone, even after you close the app.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <label>
                <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
                <span>{item.text}</span>
              </label>
              <button type="button" className="remove" aria-label={`Remove ${item.text}`} onClick={() => remove(item.id)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 7l10 10M17 7L7 17" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
