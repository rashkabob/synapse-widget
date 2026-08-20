// Main floating widget shell - drag, collapse, expand
const { useState, useRef, useEffect, useCallback } = React;

const D = window.WIDGET_DATA;
const TABS = [
  { id: "chat",  label: "Chat",          Icon: IChat },
  { id: "prio",  label: "Priorities",    Icon: IList },
  { id: "cal",   label: "Calendar",      Icon: ICalendar },
  { id: "notif", label: "Alerts", Icon: IBell, badge: D.notifications.length },
];

function FloatingWidget({ tweaks }) {
  const [tab, setTab] = useState("chat");
  const chat = {
    messages: useState(D.messages),
    input: useState(""),
    thinking: useState(false),
  };
  const newChat = () => {
    setTab("chat");
    chat.messages[1](D.messages);
    chat.input[1]("");
    chat.thinking[1](false);
  };
  const [collapsed, setCollapsed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [pos, setPos] = useState(() => {
    const w = window.innerWidth || 1200;
    return { x: Math.max(8, w - 440), y: 80 };
  });
  const dragRef = useRef(null);
  const startRef = useRef(null);

  // Recompute initial position once the viewport is known
  useEffect(() => {
    const w = window.innerWidth || 1200;
    setPos((p) => (p.x <= 0 ? { x: Math.max(8, w - 440), y: 80 } : p));
  }, []);

  // Drag handlers
  const onMouseDown = (e) => {
    if (e.target.closest("button, input, .no-drag")) return;
    startRef.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y };
    document.body.style.userSelect = "none";
  };
  useEffect(() => {
    const onMove = (e) => {
      if (!startRef.current) return;
      const dx = e.clientX - startRef.current.x;
      const dy = e.clientY - startRef.current.y;
      setPos({
        x: Math.max(8, Math.min(window.innerWidth - 100, startRef.current.px + dx)),
        y: Math.max(8, Math.min(window.innerHeight - 60, startRef.current.py + dy)),
      });
    };
    const onUp = () => { startRef.current = null; document.body.style.userSelect = ""; };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, []);

  // ─── Collapsed pill ───
  if (collapsed) {
    return (
      <div
        className="widget-pill"
        style={{ left: pos.x, top: pos.y }}
        onMouseDown={onMouseDown}
        onClick={() => setCollapsed(false)}
      >
        <div className="pill-glyph"><ISparkle size={14} /></div>
        <span className="pill-label">Assistant</span>
        <span className="pill-badge">{D.notifications.length}</span>
      </div>
    );
  }

  const width = expanded ? 780 : 380;

  return (
    <div
      className={`widget ${expanded ? "expanded" : ""} accent-${tweaks.accent} ${tweaks.dark ? "dark" : ""}`}
      style={{ left: pos.x, top: pos.y, width }}
      ref={dragRef}
    >
      {/* Header */}
      <div className="widget-header" onMouseDown={onMouseDown}>
        <div className="brand">
          <div className="brand-mark"><ISparkle size={13} /></div>
          <div className="brand-text">
            <span className="brand-name">{tweaks.name}</span>
            <span className="brand-status"><span className="status-dot" /> Online</span>
          </div>
        </div>
        <div className="header-actions no-drag">
          <button className="icon-btn inert" title="Search"><ISearch size={15} /></button>
          <button className="icon-btn inert" title="Pin"><IPin size={15} /></button>
          <button className="icon-btn" title={expanded ? "Collapse" : "Expand"} onClick={() => setExpanded((e) => !e)}>
            {expanded ? <ICollapse size={15} /> : <IExpand size={15} />}
          </button>
          <button className="icon-btn" title="Minimize" onClick={() => setCollapsed(true)}>
            <IClose size={15} />
          </button>
        </div>
      </div>

      {/* Tab strip */}
      <div className="tab-strip no-drag">
        {TABS.map((t) => {
          const isActive = tab === t.id;
          if (t.id === "chat" && isActive) return (
            <button key={t.id} className="tab tab-newchat" onClick={newChat} title="Start a new chat">
              <INewChat size={14} />
              <span>New chat</span>
            </button>
          );
          return (
            <button
              key={t.id}
              className={`tab ${isActive ? "active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              <t.Icon size={15} />
              <span>{t.label}</span>
              {t.badge && <span className="tab-badge">{t.badge}</span>}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {expanded ? (
        <div className="widget-body two-pane no-drag">
          <div className="pane">
            {renderTab(tab, true, chat)}
          </div>
          <div className="pane pane-side">
            {tab !== "prio" ? <PrioritiesTab /> : <NotificationsTab />}
          </div>
        </div>
      ) : (
        <div className="widget-body no-drag">
          {renderTab(tab, false, chat)}
        </div>
      )}
    </div>
  );
}

function renderTab(id, compact, chat) {
  if (id === "chat") return <ChatTab compact={compact} chat={chat} />;
  if (id === "prio") return <PrioritiesTab />;
  if (id === "cal")  return <CalendarTab />;
  if (id === "notif") return <NotificationsTab />;
  return null;
}

Object.assign(window, { FloatingWidget });
