import { useState, useMemo, useCallback } from "react";
import { PHASES, TAG_CONFIG, RESOURCES, ALL_TASKS } from "./data";
import { useLocalStorage } from "./useLocalStorage";

function Pill({ label, active, color, count, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "6px 14px",
        fontSize: 12,
        borderRadius: 20,
        border: `1.5px solid ${active ? color : "#e2e5ea"}`,
        background: active ? `${color}12` : "#fff",
        color: active ? color : "#6b7280",
        cursor: "pointer",
        fontWeight: active ? 600 : 400,
        display: "flex",
        alignItems: "center",
        gap: 6,
        transition: "all 0.15s",
        whiteSpace: "nowrap",
      }}
    >
      {label}
      {count && (
        <span style={{ fontSize: 10, opacity: 0.7 }}>{count}</span>
      )}
    </button>
  );
}

function TaskRow({ task, done, note, onToggle, onNote }) {
  const [showNote, setShowNote] = useState(false);
  const tc = TAG_CONFIG[task.tag];
  return (
    <div style={{ marginBottom: 6 }}>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          gap: 12,
          padding: "10px 14px",
          borderRadius: 10,
          background: done ? "#f0fdf4" : "#fff",
          border: `1px solid ${done ? "#bbf7d0" : "#f0f0f0"}`,
          transition: "all 0.2s",
        }}
      >
        <div
          onClick={onToggle}
          style={{
            width: 22,
            height: 22,
            borderRadius: 7,
            flexShrink: 0,
            marginTop: 1,
            border: done ? "none" : "2px solid #d1d5db",
            background: done
              ? "linear-gradient(135deg, #3B82F6, #8B5CF6)"
              : "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          {done && (
            <span
              style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}
            >
              ✓
            </span>
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: 14,
              color: done ? "#6b7280" : "#1a1a2e",
              textDecoration: done ? "line-through" : "none",
              lineHeight: 1.55,
              transition: "color 0.15s",
            }}
          >
            {task.text}
          </div>
          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 6,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: 10,
                padding: "2px 10px",
                borderRadius: 20,
                background: tc.bg,
                color: tc.color,
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {tc.label}
            </span>
            <button
              onClick={() => setShowNote(!showNote)}
              style={{
                fontSize: 11,
                color: note ? "#3B82F6" : "#9ca3af",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            >
              {note ? "📝 edit note" : "+ add note"}
            </button>
          </div>
        </div>
      </div>
      {showNote && (
        <div style={{ marginLeft: 34, marginTop: 4, marginBottom: 4 }}>
          <textarea
            value={note}
            onChange={(e) => onNote(e.target.value)}
            placeholder="Your notes, links, solutions..."
            rows={2}
            style={{
              width: "100%",
              fontSize: 13,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1.5px solid #e2e5ea",
              resize: "vertical",
              fontFamily: "inherit",
              background: "#fafbfc",
              color: "#1a1a2e",
            }}
          />
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div
      style={{
        padding: "18px 20px",
        background: "#fff",
        borderRadius: 14,
        border: "1px solid #eef0f4",
        minWidth: 0,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: accent || "#1a1a2e",
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
        {sub}
      </div>
    </div>
  );
}

export default function App() {
  const [completed, setCompleted] = useLocalStorage("t3-completed", {});
  const [notes, setNotes] = useLocalStorage("t3-notes", {});
  const [startDate, setStartDate] = useLocalStorage("t3-start", null);
  const [activePhase, setActivePhase] = useState("foundation");
  const [view, setView] = useState("roadmap");
  const [filter, setFilter] = useState("all");

  const toggleTask = useCallback(
    (id) => {
      setCompleted((prev) => {
        const next = { ...prev };
        if (next[id]) delete next[id];
        else next[id] = Date.now();
        return next;
      });
      if (!startDate) setStartDate(new Date().toISOString());
    },
    [startDate, setCompleted, setStartDate]
  );

  const updateNote = useCallback(
    (id, val) => {
      setNotes((prev) => ({ ...prev, [id]: val }));
    },
    [setNotes]
  );

  const totalDone = Object.keys(completed).length;
  const totalTasks = ALL_TASKS.length;
  const pct = totalTasks > 0 ? Math.round((totalDone / totalTasks) * 100) : 0;

  const tagStats = useMemo(() => {
    const s = {};
    Object.keys(TAG_CONFIG).forEach((tag) => {
      const tasks = ALL_TASKS.filter((t) => t.tag === tag);
      s[tag] = { total: tasks.length, done: tasks.filter((t) => completed[t.id]).length };
    });
    return s;
  }, [completed]);

  const phaseStats = useMemo(() => {
    const s = {};
    PHASES.forEach((p) => {
      const tasks = p.items.flatMap((w) => w.tasks);
      const done = tasks.filter((t) => completed[t.id]).length;
      s[p.id] = { total: tasks.length, done, pct: Math.round((done / tasks.length) * 100) };
    });
    return s;
  }, [completed]);

  const weeksIn = startDate
    ? Math.max(1, Math.ceil((Date.now() - new Date(startDate).getTime()) / (7 * 86400000)))
    : 0;

  const resetAll = () => {
    if (window.confirm("Reset all progress? This cannot be undone.")) {
      setCompleted({});
      setNotes({});
      setStartDate(null);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f8f9fb" }}>
      {/* Top bar */}
      <div
        style={{
          background: "#fff",
          borderBottom: "1px solid #eef0f4",
          padding: "16px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: 860,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontWeight: 800,
              fontSize: 15,
              letterSpacing: "-0.03em",
              flexShrink: 0,
            }}
          >
            T3
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Tier 3 prep tracker
            </h1>
            <p style={{ margin: 0, fontSize: 12, color: "#9ca3af" }}>
              Google · Microsoft · Sarvam · Ola Krutrim · 16 weeks
            </p>
          </div>
          <div
            style={{
              display: "flex",
              gap: 2,
              background: "#f3f4f6",
              borderRadius: 10,
              padding: 3,
            }}
          >
            {["roadmap", "resources", "schedule"].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding: "7px 16px",
                  fontSize: 13,
                  fontWeight: view === v ? 600 : 400,
                  color: view === v ? "#1a1a2e" : "#6b7280",
                  background: view === v ? "#fff" : "transparent",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  textTransform: "capitalize",
                  transition: "all 0.15s",
                  boxShadow: view === v ? "0 1px 3px rgba(0,0,0,0.06)" : "none",
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "28px 24px 60px" }}>
        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <StatCard label="Overall" value={`${pct}%`} sub={`${totalDone} of ${totalTasks} tasks`} accent="#3B82F6" />
          <StatCard
            label="Week"
            value={weeksIn > 0 ? `${weeksIn}/16` : "—"}
            sub={weeksIn > 0 ? `Since ${new Date(startDate).toLocaleDateString("en-IN", { month: "short", day: "numeric" })}` : "Check a task to start"}
          />
          <StatCard label="DSA" value={`${tagStats.dsa?.done || 0}/${tagStats.dsa?.total || 0}`} sub="coding problems" accent="#3B82F6" />
          <StatCard label="System design" value={`${tagStats["system-design"]?.done || 0}/${tagStats["system-design"]?.total || 0}`} sub="architecture" accent="#10B981" />
          <StatCard label="AI / ML" value={`${tagStats["ai-ml"]?.done || 0}/${tagStats["ai-ml"]?.total || 0}`} sub="depth track" accent="#F59E0B" />
        </div>

        {/* Progress bar */}
        <div
          style={{
            height: 8,
            background: "#e5e7eb",
            borderRadius: 4,
            marginBottom: 28,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              background: "linear-gradient(90deg, #3B82F6, #8B5CF6)",
              borderRadius: 4,
              transition: "width 0.5s ease",
            }}
          />
        </div>

        {/* ===== ROADMAP VIEW ===== */}
        {view === "roadmap" && (
          <>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 22,
                flexWrap: "wrap",
              }}
            >
              <Pill label="All" active={filter === "all"} color="#6b7280" onClick={() => setFilter("all")} />
              {Object.entries(TAG_CONFIG).map(([k, v]) => (
                <Pill
                  key={k}
                  label={v.label}
                  active={filter === k}
                  color={v.color}
                  count={`${tagStats[k]?.done || 0}/${tagStats[k]?.total || 0}`}
                  onClick={() => setFilter(k)}
                />
              ))}
            </div>

            {PHASES.map((phase) => {
              const ps = phaseStats[phase.id];
              const isOpen = activePhase === phase.id;
              const filteredItems = phase.items
                .map((w) => ({
                  ...w,
                  tasks: filter === "all" ? w.tasks : w.tasks.filter((t) => t.tag === filter),
                }))
                .filter((w) => w.tasks.length > 0);

              return (
                <div
                  key={phase.id}
                  style={{
                    marginBottom: 14,
                    borderRadius: 16,
                    border: isOpen ? `2px solid ${phase.accent}25` : "1px solid #eef0f4",
                    overflow: "hidden",
                    background: "#fff",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    onClick={() => setActivePhase(isOpen ? null : phase.id)}
                    style={{
                      padding: "16px 20px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      cursor: "pointer",
                      background: isOpen ? `${phase.accentBg}80` : "#fff",
                      transition: "background 0.15s",
                    }}
                  >
                    <span style={{ fontSize: 20, color: phase.accent }}>{phase.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 15, fontWeight: 650, letterSpacing: "-0.01em" }}>{phase.title}</div>
                      <div style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>{phase.weeks}</div>
                    </div>
                    <div style={{ textAlign: "right", marginRight: 8 }}>
                      <div style={{ fontSize: 16, fontWeight: 700, color: phase.accent }}>{ps.pct}%</div>
                      <div style={{ fontSize: 11, color: "#9ca3af" }}>
                        {ps.done}/{ps.total}
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        color: "#9ca3af",
                        transform: isOpen ? "rotate(90deg)" : "none",
                        transition: "transform 0.2s",
                      }}
                    >
                      ▶
                    </span>
                  </div>

                  {isOpen && (
                    <div
                      style={{
                        borderTop: "1px solid #eef0f4",
                        padding: "20px",
                        background: "#fafbfc",
                      }}
                    >
                      {filteredItems.length === 0 && (
                        <div
                          style={{
                            fontSize: 13,
                            color: "#9ca3af",
                            textAlign: "center",
                            padding: 24,
                          }}
                        >
                          No tasks match this filter
                        </div>
                      )}
                      {filteredItems.map((w) => (
                        <div key={w.week} style={{ marginBottom: 24 }}>
                          <div
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: "#9ca3af",
                              marginBottom: 10,
                              textTransform: "uppercase",
                              letterSpacing: "0.06em",
                            }}
                          >
                            {w.week}
                          </div>
                          {w.tasks.map((task) => (
                            <TaskRow
                              key={task.id}
                              task={task}
                              done={!!completed[task.id]}
                              note={notes[task.id] || ""}
                              onToggle={() => toggleTask(task.id)}
                              onNote={(v) => updateNote(task.id, v)}
                            />
                          ))}
                        </div>
                      ))}
                      <div
                        style={{
                          height: 5,
                          background: "#e5e7eb",
                          borderRadius: 3,
                          overflow: "hidden",
                          marginTop: 8,
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${ps.pct}%`,
                            background: phase.accent,
                            borderRadius: 3,
                            transition: "width 0.4s",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {/* ===== RESOURCES VIEW ===== */}
        {view === "resources" && (
          <div>
            <p style={{ fontSize: 14, color: "#6b7280", marginBottom: 24 }}>
              Curated resources for each track. These are the ones that matter most — no fluff.
            </p>
            {Object.entries(RESOURCES).map(([tag, links]) => {
              const tc = TAG_CONFIG[tag];
              return (
                <div key={tag} style={{ marginBottom: 28 }}>
                  <div
                    style={{
                      display: "inline-block",
                      fontSize: 11,
                      padding: "4px 12px",
                      borderRadius: 20,
                      background: tc.bg,
                      color: tc.color,
                      fontWeight: 700,
                      letterSpacing: "0.03em",
                      marginBottom: 12,
                    }}
                  >
                    {tc.label}
                  </div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {links.map((l, i) => (
                      <a
                        key={i}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "14px 18px",
                          borderRadius: 12,
                          border: "1px solid #eef0f4",
                          background: "#fff",
                          textDecoration: "none",
                          color: "#1a1a2e",
                          fontSize: 14,
                          fontWeight: 500,
                          transition: "all 0.12s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = "#f9fafb";
                          e.currentTarget.style.borderColor = tc.color + "40";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = "#fff";
                          e.currentTarget.style.borderColor = "#eef0f4";
                        }}
                      >
                        <span style={{ fontSize: 18 }}>↗</span>
                        <span style={{ flex: 1 }}>{l.name}</span>
                        <span style={{ fontSize: 11, color: "#9ca3af" }}>
                          {new URL(l.url).hostname.replace("www.", "")}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ===== SCHEDULE VIEW ===== */}
        {view === "schedule" && (
          <div>
            <div
              style={{
                padding: 24,
                background: "#fff",
                borderRadius: 16,
                border: "1px solid #eef0f4",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 650, marginBottom: 16, letterSpacing: "-0.01em" }}>
                Weekday schedule
              </div>
              <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
                3–4 hours per day, split across morning and evening
              </div>
              {[
                { time: "Morning · 1.5 hr", task: "DSA: solve 2 LeetCode problems (1 easy + 1 medium)", color: "#3B82F6", detail: "Focus on pattern recognition. Time yourself — 20 min per easy, 35 min per medium." },
                { time: "Evening · 1 hr", task: "System design or AI/ML study (alternate days)", color: "#10B981", detail: "Mon/Wed/Fri → system design concepts. Tue/Thu → AI/ML theory + implementation." },
                { time: "Before bed · 30 min", task: "Review today's solutions, note patterns in a doc", color: "#8B5CF6", detail: "Write a one-liner for each problem: what pattern did it use? What was tricky?" },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 16,
                    marginBottom: 16,
                    padding: "14px 16px",
                    background: "#fafbfc",
                    borderRadius: 12,
                    borderLeft: `4px solid ${s.color}`,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.time}</div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#1a1a2e", marginBottom: 4 }}>{s.task}</div>
                    <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: 24,
                background: "#fff",
                borderRadius: 16,
                border: "1px solid #eef0f4",
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 650, marginBottom: 16, letterSpacing: "-0.01em" }}>
                Weekend schedule
              </div>
              {[
                { time: "Saturday · 3 hr", task: "Portfolio: build GitHub project, write blog post draft", color: "#8B5CF6", detail: "Dedicate unbroken time to your voice-agent starter project or blog writing." },
                { time: "Sunday · 3 hr", task: "Mock interview practice + weekly review", color: "#EF4444", detail: "1 mock on Pramp/Interviewing.io + review all problems you struggled with this week." },
              ].map((s, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 16,
                    marginBottom: 16,
                    padding: "14px 16px",
                    background: "#fafbfc",
                    borderRadius: 12,
                    borderLeft: `4px solid ${s.color}`,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: s.color, marginBottom: 4 }}>{s.time}</div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#1a1a2e", marginBottom: 4 }}>{s.task}</div>
                    <div style={{ fontSize: 12, color: "#6b7280", lineHeight: 1.5 }}>{s.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                padding: 20,
                background: "#FFFBEB",
                borderRadius: 14,
                border: "1.5px solid #FDE68A",
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 650, color: "#92400E", marginBottom: 8 }}>
                Weekly targets
              </div>
              <div style={{ fontSize: 13, color: "#78350F", lineHeight: 2 }}>
                ✦ 10–14 LeetCode problems solved
                <br />
                ✦ 1 system design problem practiced end-to-end
                <br />
                ✦ 1 AI/ML concept studied with implementation
                <br />
                ✦ 1 commit to your GitHub portfolio project
                <br />
                ✦ At least 1 mock interview after week 12
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            marginTop: 40,
            padding: "18px 0",
            borderTop: "1px solid #eef0f4",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <div style={{ fontSize: 12, color: "#9ca3af" }}>
            Ram's Tier 3 preparation · 16-week plan
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>Target: ₹25–45 LPA</span>
            <button
              onClick={resetAll}
              style={{
                padding: "5px 14px",
                fontSize: 11,
                color: "#EF4444",
                background: "#FEF2F2",
                border: "1px solid #FECACA",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Reset progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
