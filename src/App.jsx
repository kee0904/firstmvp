import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Minimalist Focus Timer — Web prototype (no external deps)
 * Fix: Removed React Native / Expo imports that caused Rollup bundling errors.
 * Single-file React DOM component with inline CSS to preview UX.
 * White background, thin sans-serif, subtle shadows, no borders.
 * Sections: task list, floating add button, dark mode toggle. Colorful accents.
 */

// ------- Utilities -------
function formatMMSS(totalSeconds) {
  const m = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const s = Math.floor(totalSeconds % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

// Pure helpers kept separate to enable tiny tests
function createTask(title) {
  return { id: Math.random().toString(36).slice(2), title, createdAt: Date.now() };
}

export default function App() {
  const [dark, setDark] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");

  // timer state
  const DEFAULT_SECS = 25 * 60;
  const [activeId, setActiveId] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_SECS);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // derived
  const activeTask = useMemo(
    () => tasks.find((t) => t.id === activeId) || null,
    [tasks, activeId]
  );

  // tick logic
  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running]);

  function startForTask(id, preset = DEFAULT_SECS) {
    setActiveId(id);
    setSecondsLeft(preset);
    setRunning(true);
  }
  function toggleRun() {
    setRunning((r) => !r);
  }
  function stop() {
    setRunning(false);
    setActiveId(null);
    setSecondsLeft(DEFAULT_SECS);
  }

  function addTask() {
    const t = title.trim();
    if (!t) return;
    setTasks((prev) => [createTask(t), ...prev]);
    setTitle("");
    setShowAdd(false);
  }
  function removeTask(id) {
    // If removing the active task, stop timer
    setTasks((prev) => prev.filter((x) => x.id !== id));
    if (activeId === id) stop();
  }

  // ------- UI -------
  return (
    <div data-theme={dark ? "dark" : "light"} style={styles.appRoot}>
      <StyleTag />

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.headerRow}>
          <div style={styles.title}>Focus</div>
          <button
            onClick={() => setDark(!dark)}
            style={{ ...styles.pill, ...(dark ? styles.pillDark : styles.pillLight) }}
            aria-label="Toggle theme"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {/* Timer Card with colorful accents */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ ...styles.card, position: "relative", height: 120 }}>
            <div style={styles.cardSubtleLabel}>{activeTask ? activeTask.title : "Ready"}</div>
            <div style={styles.timerText}>{formatMMSS(secondsLeft)}</div>
            {/* colorful circles */}
            <div style={{ ...styles.circle, right: 24, top: -8, width: 40, height: 40, background: "#F0ABFC" }} />
            <div style={{ ...styles.circle, left: -8, bottom: -10, width: 64, height: 64, background: "#67E8F9", opacity: 0.6 }} />
          </div>

          <div style={styles.centerRow}>
            <button
              onClick={() => (activeId ? toggleRun() : null)}
              disabled={!activeId}
              style={{ ...styles.cta, ...(activeId ? styles.ctaPrimary : styles.ctaDisabled) }}
            >
              {running ? "Pause" : "Start"}
            </button>
            <button onClick={stop} disabled={!activeId} style={{ ...styles.cta, ...(activeId ? styles.ctaNeutral : styles.ctaDisabled) }}>
              Stop
            </button>
          </div>
        </div>

        {/* Task list */}
        {tasks.length === 0 ? (
          <div style={styles.emptyText}>Add tasks to start a focus session.</div>
        ) : (
          <div>
            {tasks.map((item) => (
              <div key={item.id} style={styles.taskCard}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ flex: 1, paddingRight: 12, minWidth: 0 }}>
                    <div
                      title={item.title}
                      style={{
                        ...styles.taskTitle,
                        color: item.id === activeId ? "#C026D3" : varColor("--text-main", dark),
                      }}
                    >
                      {item.title}
                    </div>
                    <div style={styles.taskMeta}>{new Date(item.createdAt).toLocaleString()}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button onClick={() => startForTask(item.id)} style={{ ...styles.pill, ...(dark ? styles.pillDark : styles.pillLight) }}>
                      Focus
                    </button>
                    <button onClick={() => removeTask(item.id)} style={{ ...styles.pill, ...(dark ? styles.pillDark : styles.pillLight) }}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Floating add button */}
        <button
          onClick={() => setShowAdd(true)}
          style={{ ...styles.fab, background: dark ? "#F5F5F5" : "#111827", color: dark ? "#111827" : "#FFFFFF" }}
          aria-label="Add task"
        >
          ＋ Add
        </button>

        {/* Modal */}
        {showAdd && (
          <div role="dialog" aria-modal="true" style={styles.modalBackdrop} onClick={() => setShowAdd(false)}>
            <div style={{ ...styles.modalCard }} onClick={(e) => e.stopPropagation()}>
              <div style={styles.modalTitle}>New Task</div>
              <input
                autoFocus
                placeholder="What will you focus on?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addTask();
                }}
                style={styles.input}
              />
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 16 }}>
                <button onClick={() => setShowAdd(false)} style={{ ...styles.pill, ...(dark ? styles.pillDark : styles.pillLight) }}>
                  Cancel
                </button>
                <button onClick={addTask} style={{ ...styles.pill, background: varColor("--btn-primary", dark), color: varColor("--btn-primary-text", dark) }}>
                  Add
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ------- Styles and theming -------
function varColor(name, dark) {
  const lightVars = {
    "--bg": "#FFFFFF",
    "--text-main": "#111827",
    "--text-subtle": "#6B7280",
    "--card": "#FFFFFF",
    "--muted": "#F3F4F6",
    "--btn-primary": "#111827",
    "--btn-primary-text": "#FFFFFF",
    "--btn-neutral": "#E5E7EB",
  };
  const darkVars = {
    "--bg": "#111827",
    "--text-main": "#F3F4F6",
    "--text-subtle": "#9CA3AF",
    "--card": "#1F2937",
    "--muted": "#374151",
    "--btn-primary": "#F5F5F5",
    "--btn-primary-text": "#111827",
    "--btn-neutral": "#374151",
  };
  return (dark ? darkVars : lightVars)[name];
}

const styles = {
  appRoot: {
    fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
    fontWeight: 300,
    background: "var(--bg)",
    minHeight: "100vh",
  },
  container: {
    maxWidth: 560,
    margin: "0 auto",
    padding: "24px 20px 80px",
  },
  headerRow: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  title: { fontSize: 28, letterSpacing: 0.5, color: "var(--text-main)" },
  card: {
    background: "var(--card)",
    borderRadius: 16,
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardSubtleLabel: { fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "var(--text-subtle)", marginBottom: 4 },
  timerText: { fontSize: 40, color: "var(--text-main)", fontWeight: 300 },
  circle: { position: "absolute", borderRadius: 9999, opacity: 0.8 },
  centerRow: { display: "flex", justifyContent: "center", gap: 16, marginTop: 12 },
  cta: {
    padding: "8px 20px",
    borderRadius: 9999,
    boxShadow: "0 8px 20px rgba(0,0,0,0.10)",
    fontSize: 14,
    letterSpacing: 0.5,
  },
  ctaPrimary: { background: "var(--btn-primary)", color: "var(--btn-primary-text)" },
  ctaNeutral: { background: "var(--btn-neutral)", color: "var(--text-main)" },
  ctaDisabled: { background: "#D1D5DB", color: "#6B7280", cursor: "not-allowed" },
  emptyText: { textAlign: "center", color: "var(--text-subtle)", marginTop: 40 },
  taskCard: { background: "var(--card)", borderRadius: 16, boxShadow: "0 8px 20px rgba(0,0,0,0.08)", padding: "12px 16px", marginBottom: 12 },
  taskTitle: {
    fontSize: 16,
    fontWeight: 300,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  taskMeta: { fontSize: 12, color: "var(--text-subtle)" },
  pill: {
    padding: "6px 12px",
    borderRadius: 9999,
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    fontSize: 12,
    letterSpacing: 0.5,
  },
  pillLight: { background: "#F3F4F6", color: "#111827" },
  pillDark: { background: "#374151", color: "#F3F4F6" },
  fab: {
    position: "fixed",
    right: 24,
    bottom: 24,
    padding: "14px 20px",
    borderRadius: 9999,
    boxShadow: "0 14px 30px rgba(0,0,0,0.18)",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  modalBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  modalCard: { background: "var(--card)", color: "var(--text-main)", borderRadius: 20, boxShadow: "0 16px 40px rgba(0,0,0,0.25)", padding: 20, width: "min(560px, 92vw)" },
  modalTitle: { fontSize: 18, fontWeight: 300, marginBottom: 12 },
  input: { width: "100%", padding: "12px 14px", borderRadius: 14, background: "var(--muted)", color: "var(--text-main)", outline: "none" },
};

function StyleTag() {
  // binds CSS variables to data-theme
  return (
    <style>{`
      :root { --bg:#FFFFFF; --text-main:#111827; --text-subtle:#6B7280; --card:#FFFFFF; --muted:#F3F4F6; --btn-primary:#111827; --btn-primary-text:#FFFFFF; --btn-neutral:#E5E7EB; }
      [data-theme="dark"] { --bg:#111827; --text-main:#F3F4F6; --text-subtle:#9CA3AF; --card:#1F2937; --muted:#374151; --btn-primary:#F5F5F5; --btn-primary-text:#111827; --btn-neutral:#374151; }
      * { box-sizing: border-box; }
      body { margin: 0; }
      button { border: none; background: transparent; cursor: pointer; }
      button:disabled { cursor: not-allowed; }
    `}</style>
  );
}

// ------- Micro tests (no frameworks) -------
if (typeof window !== "undefined") {
  console.assert(formatMMSS(0) === "00:00", "formatMMSS(0) should be 00:00");
  console.assert(formatMMSS(65) === "01:05", "formatMMSS(65) should be 01:05");
  const t = createTask("Test");
  console.assert(!!t.id && t.title === "Test", "createTask should set id and title");
}
