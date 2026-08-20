// Tab content components for the floating widget
const { useState, useRef, useEffect } = React;
const D = window.WIDGET_DATA;

// ─── Source pill ─────────────────────────────────────────────────────────
function SourcePill({ app, label, small }) {
  const Glyph = { slack: BSlack, teams: BTeams, github: BGitHub, notion: BNotion, outlook: BOutlook, jira: BJira, figma: BFigma }[app];
  const name = { slack: "Slack", teams: "Teams", github: "GitHub", notion: "Notion", outlook: "Outlook", jira: "Jira", figma: "Figma" }[app];
  return (
    <span className={`source-pill ${small ? "src-sm" : ""}`}>
      <Glyph size={small ? 12 : 14} />
      <span>{label ?? name}</span>
    </span>
  );
}

// ─── CHAT ────────────────────────────────────────────────────────────────
function ChatTab({ compact, chat }) {
  const [messages, setMessages] = chat.messages;
  const [input, setInput] = chat.input;
  const [thinking, setThinking] = chat.thinking;
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, thinking]);

  const idRef = useRef(1);

  const send = (txt) => {
    const text = (txt ?? input).trim();
    if (!text) return;
    const now = D.now;
    const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    setMessages((m) => [...m, { role: "user", time, text }]);
    setInput("");
    setThinking(true);
    const isReschedule = /resched/i.test(text) && /priya/i.test(text);
    const flowKey = /plate|what.s on my/i.test(text) ? "plate"
      : /progress check|schedule a/i.test(text) ? "progressCheck"
      : /blocker/i.test(text) ? "blockers"
      : /eng-455|why is/i.test(text) ? "blockedTicket"
      : /standup|stand-up/i.test(text) ? "standup"
      : /draft a reply|reply to marcus/i.test(text) ? "replyDraft"
      : null;
    setTimeout(() => {
      setThinking(false);
      if (isReschedule) {
        setMessages((m) => [...m, {
          id: idRef.current++,
          role: "assistant", time,
          text: "Here are two potential options:",
          reschedule: { options: D.rescheduleOptions, selected: null, confirmed: false },
        }]);
      } else if (flowKey) {
        const f = D.flows[flowKey];
        setMessages((m) => [...m, {
          role: "assistant", time,
          text: f.reply,
          cards: f.cards,
          followUps: f.followUps,
        }]);
      } else {
        setMessages((m) => [...m, {
          role: "assistant", time,
          text: "I can't reach that system in this demo. Try one of the suggested prompts to see a full flow.",
        }]);
      }
    }, 700);
  };

  const selectOption = (msgId, optId) => {
    setMessages((m) => m.map((msg) => msg.id === msgId
      ? { ...msg, reschedule: { ...msg.reschedule, selected: optId } }
      : msg));
  };

  const confirmOption = (msgId) => {
    const msg = messages.find((m) => m.id === msgId);
    if (!msg || !msg.reschedule.selected) return;
    const opt = msg.reschedule.options.find((o) => o.id === msg.reschedule.selected);
    setMessages((m) => m.map((mm) => mm.id === msgId
      ? { ...mm, reschedule: { ...mm.reschedule, confirmed: true } }
      : mm));
    setTimeout(() => {
      const now = D.now;
      const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      setMessages((m) => [...m, {
        role: "assistant", time,
        text: "Done — Priya's been notified. Here's your updated meeting:",
        confirmedOption: opt,
      }]);
    }, 600);
  };

  const lastFollowUps = messages.length && messages[messages.length - 1].followUps
    ? messages[messages.length - 1].followUps : null;

  return (
    <div className="chat-tab">
      <div className="chat-scroll" ref={scrollRef}>
      {messages.length === 0 && (
        <div className="chat-greeting">
          <span className="g-eyebrow">Today · {D.now.toLocaleDateString([], { month: "short", day: "numeric" })}</span>
          <h2 className="g-title">Good morning. What can I help with today?</h2>
        </div>
      )}
      {messages.map((m, i) => (
          <Message key={i} msg={m} onSelectOption={selectOption} onConfirm={confirmOption} />
        ))}
      {thinking && (
        <div className="msg msg-assistant">
          <div className="msg-header">
            <div className="msg-avatar"><ISparkle size={12} /></div>
            <span className="msg-name">Assistant</span>
          </div>
          <div className="thinking"><span /><span /><span /></div>
        </div>
      )}
      </div>
      {messages.length === 0 && (
        <div className="suggested-list">
          {D.suggestedPrompts.map((p) => (
            <button key={p} className="suggested-row" onClick={() => send(p)}>
              <span>{p}</span>
              <IArrowRight size={13} />
            </button>
          ))}
        </div>
      )}
      {messages.length > 0 && lastFollowUps && (
        <div className="followup-row">
          {lastFollowUps.map((p) => (
            <button key={p} className="followup-chip" onClick={() => send(p)}>{p}</button>
          ))}
        </div>
      )}
      <Composer value={input} onChange={setInput} onSend={() => send()} onPrompt={send} />
    </div>
  );
}

function Message({ msg, onSelectOption, onConfirm }) {
  return (
    <div className={`msg msg-${msg.role}`}>
      {msg.role === "assistant" && (
        <div className="msg-header">
          <div className="msg-avatar"><ISparkle size={12} /></div>
          <span className="msg-name">Assistant</span>
          <span className="msg-time">{msg.time}</span>
        </div>
      )}
      {msg.text && <div className="msg-body">{msg.text}</div>}
      {msg.cards && (
        <div className="card-row">
          {msg.cards.map((c, i) => <AdaptiveCard key={i} card={c} />)}
        </div>
      )}
      {msg.reschedule && (
        <RescheduleOptions msg={msg} onSelectOption={onSelectOption} onConfirm={onConfirm} />
      )}
      {msg.confirmedOption && <ConfirmedCard opt={msg.confirmedOption} />}
      {msg.sources && (
        <div className="msg-sources">
          {msg.sources.map((s, i) => <SourcePill key={i} app={s.app} label={s.label} small />)}
        </div>
      )}
      {msg.role === "user" && <div className="msg-time msg-time-user">{msg.time}</div>}
    </div>
  );
}

// ─── RESCHEDULE FLOW ────────────────────────────────────────────────
function TimeTrack({ track }) {
  const { hours, busy, slot } = track;
  const start = hours[0], end = hours[hours.length - 1];
  const pct = (v) => ((v - start) / (end - start)) * 100;
  return (
    <div className="rs-track">
      <div className="rs-hours">{hours.map((h) => <span key={h}>{h}</span>)}</div>
      <div className="rs-lane">
        {busy && <div className="rs-busy" style={{ top: pct(busy.start) + "%", height: (pct(busy.end) - pct(busy.start)) + "%" }} />}
        {slot && <div className="rs-slot" style={{ top: pct(slot.start) + "%", height: (pct(slot.end) - pct(slot.start)) + "%" }} />}
      </div>
    </div>
  );
}

function RescheduleOptions({ msg, onSelectOption, onConfirm }) {
  const { options, selected, confirmed } = msg.reschedule;
  return (
    <div className="rs-wrap">
      <div className="card-row">
        {options.map((o) => {
          const isSel = selected === o.id;
          const dim = confirmed && !isSel;
          return (
            <div
              key={o.id}
              className={`rs-card ${isSel ? "selected" : ""} ${dim ? "dimmed" : ""}`}
              onClick={() => !confirmed && onSelectOption(msg.id, o.id)}
            >
              <span className="rs-option-label">{o.label}</span>
              <span className="rs-change">{o.change}</span>
              <div className="rs-head">
                <div className="rs-source"><BTeams size={14} /><span>Teams</span></div>
                <IChevronD size={13} />
              </div>
              <span className="rs-status">{confirmed && isSel ? "Confirmed" : o.status}</span>
              <div className="rs-title">{o.title}<ILink size={11} /></div>
              <TimeTrack track={o.track} />
              <div className="rs-time"><IClock size={11} /><span>{o.time}</span></div>
              <div className="rs-avatars">{o.avatars.map((a, i) => <span className="rs-avatar" key={i}>{a}</span>)}</div>
            </div>
          );
        })}
      </div>
      {!confirmed && (
        <div className="rs-confirm-bar">
          <button className="rs-confirm-btn" disabled={!selected} onClick={() => onConfirm(msg.id)}>Confirm reschedule</button>
        </div>
      )}
    </div>
  );
}

function ConfirmedCard({ opt }) {
  return (
    <div className="confirmed-card">
      <span className="confirmed-pill">Confirmed</span>
      <div className="rs-source"><BTeams size={14} /><span>Teams</span></div>
      <div className="rs-title">{opt.title}<ILink size={11} /></div>
      <div className="rs-time"><IClock size={11} /><span>{opt.time}</span></div>
      <div className="rs-avatars">{opt.avatars.map((a, i) => <span className="rs-avatar" key={i}>{a}</span>)}</div>
    </div>
  );
}

function Composer({ value, onChange, onSend, onPrompt }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="composer">
      {menuOpen && (
        <div className="prompt-menu">
          {D.suggestedPrompts.map((p) => (
            <button key={p} className="prompt-menu-row" onClick={() => { onPrompt(p); setMenuOpen(false); }}>
              <span>{p}</span>
            </button>
          ))}
        </div>
      )}
      <button className="composer-btn" onClick={() => setMenuOpen((o) => !o)}>
        <IPlus size={18} style={{ transform: menuOpen ? "rotate(45deg)" : "none", transition: "transform .12s ease" }} />
      </button>
      <input
        className="composer-input"
        placeholder="Ask about projects, team updates, or schedule..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") onSend(); }}
      />
      <button className="composer-btn"><IMic size={18} /></button>
      <button className={`composer-send ${value.trim() ? "active" : ""}`} onClick={onSend}>
        <ISend size={16} />
      </button>
    </div>
  );
}

// ─── PRIORITIES ──────────────────────────────────────────────────────────
function PrioritiesTab() {
  const [items, setItems] = useState(D.priorities);
  const [filter, setFilter] = useState("Today");

  const toggle = (id) => setItems((it) => it.map((i) => i.id === id ? { ...i, done: !i.done } : i));
  const remaining = items.filter((i) => !i.done).length;

  const filtered = filter === "Done"
    ? items.filter((i) => i.done)
    : filter === "Today"
      ? items.filter((i) => i.due === "Today")
      : items;

  return (
    <div className="prio-tab">
      <div className="prio-header">
        <div className="prio-title">
          <IList size={16} />
          <span>Priorities</span>
          <span className="prio-badge">{remaining}</span>
        </div>
        <button className="ghost-btn"><IPlus size={14} /> Add</button>
      </div>
      <div className="seg-tabs">
        {["Today","This week","Done"].map((t) => (
          <button key={t} className={`seg ${filter === t ? "on" : ""}`} onClick={() => setFilter(t)}>{t}</button>
        ))}
      </div>
      <div className="prio-list">
        {filtered.map((item) => <PriorityItem key={item.id} item={item} onToggle={toggle} />)}
        {filtered.length === 0 && <div className="empty">Nothing here. Clean inbox 🌿</div>}
      </div>
      <button className="prio-manage">
        <span>Manage all priorities</span>
        <IArrowRight size={14} />
      </button>
    </div>
  );
}

function PriorityItem({ item, onToggle }) {
  const tone = { P0: "p0", P1: "p1", P2: "p2" }[item.priority];
  return (
    <div className={`prio-item ${item.done ? "done" : ""}`}>
      <button className={`check ${item.done ? "checked" : ""}`} onClick={() => onToggle(item.id)}>
        {item.done && <ICheck size={12} stroke={3} />}
      </button>
      <div className="prio-text">
        <div className="prio-label">{item.title}</div>
        <div className="prio-meta">
          <span className={`pri-pill ${tone}`}>{item.priority}</span>
          <span className="prio-project">{item.project}</span>
          <span className="dot">·</span>
          <span className="prio-due">{item.due}</span>
        </div>
      </div>
      <button className="row-more"><IMore size={14} /></button>
    </div>
  );
}

// ─── CALENDAR ────────────────────────────────────────────────────────────
function CalendarTab() {
  const [selectedDay, setSelectedDay] = useState(D.calendar.today);
  const [filters, setFilters] = useState(new Set(D.sources));
  const [filterOpen, setFilterOpen] = useState(false);
  const toggleFilter = (s) => {
    const n = new Set(filters);
    n.has(s) ? n.delete(s) : n.add(s);
    setFilters(n);
  };
  const dayItems = (D.dayEvents[selectedDay] || []).filter((ev) => filters.has(ev.app));
  const isToday = selectedDay === D.calendar.today;

  return (
    <div className="cal-tab">
      <div className="cal-nav">
        <button className="icon-btn"><IChevronL size={16} /></button>
        <span className="cal-month">{D.calendar.month}</span>
        <button className="icon-btn"><IChevronR size={16} /></button>
      </div>
      <div className="cal-filter-row">
        <div className="cal-filter-wrap">
          <button className="cal-filter-btn" onClick={() => setFilterOpen((o) => !o)}>
            <IFilter size={12} /><span>Sources</span><span className="filter-count">{filters.size}/{D.sources.length}</span>
          </button>
          {filterOpen && (
            <div className="filter-dropdown">
              <div className="filter-pills">
                {D.sources.map((s) => (
                  <button
                    key={s}
                    className={`filter-pill ${filters.has(s) ? "on" : ""}`}
                    onClick={() => toggleFilter(s)}
                  >
                    <SourcePill app={s} small />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="cal-weekdays">
        {["SUN","MON","TUE","WED","THU","FRI","SAT"].map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="cal-grid">
        {D.calendar.days.map(([day, isCur, hasEvent], i) => {
          const isTodayCell = isCur && day === D.calendar.today;
          const isSelected = isCur && day === selectedDay;
          return (
            <button
              key={i}
              className={`cal-day ${!isCur ? "muted" : ""} ${isTodayCell ? "today" : ""} ${isSelected && !isTodayCell ? "selected" : ""}`}
              onClick={() => isCur && setSelectedDay(day)}
            >
              <span>{day}</span>
              {hasEvent && isCur && <span className="day-dot" />}
            </button>
          );
        })}
      </div>
      <div className="day-detail">
        <div className="day-detail-head">
          <span>{D.calendar.month.split(" ")[0]} {selectedDay}{isToday ? " · Today" : ""}</span>
          <span className="filter-count">{dayItems.length} item{dayItems.length === 1 ? "" : "s"}</span>
        </div>
        <div className="events-list">
          {dayItems.map((ev, i) => <EventCard key={i} ev={ev} />)}
          {dayItems.length === 0 && <div className="empty">Nothing scheduled this day.</div>}
        </div>
      </div>
    </div>
  );
}

// ─── NOTIFICATIONS ───────────────────────────────────────────────────────
function NotificationsTab() {
  return (
    <div className="events-tab">
      <div className="events-head">
        <div className="prio-title"><IBell size={16} /><span>Notifications</span><span className="prio-badge">{D.notifications.length}</span></div>
        <button className="ghost-btn">Mark all read</button>
      </div>
      <div className="events-list">
        {D.notifications.map((n) => <NotificationCard key={n.id} n={n} />)}
      </div>
    </div>
  );
}

function NotificationCard({ n }) {
  const Glyph = { slack: BSlack, teams: BTeams, github: BGitHub, notion: BNotion, outlook: BOutlook, jira: BJira, figma: BFigma }[n.app];
  return (
    <div className="event-card">
      <div className="event-glyph"><Glyph size={16} /></div>
      <div className="event-body">
        <div className="event-title">{n.title}</div>
        <div className="event-meta"><IClock size={11} /><span>{n.time}</span></div>
      </div>
      <span className={`event-kind kind-${n.kind.toLowerCase()}`}>{n.kind}</span>
    </div>
  );
}

function EventCard({ ev }) {
  const Glyph = { slack: BSlack, teams: BTeams, github: BGitHub, notion: BNotion, outlook: BOutlook, jira: BJira, figma: BFigma }[ev.app];
  return (
    <div className={`event-card ${ev.live ? "live" : ""} ${ev.conflict ? "conflict" : ""}`}>
      <div className="event-glyph"><Glyph size={16} /></div>
      <div className="event-body">
        <div className="event-title">
          {ev.title}
        </div>
        <div className="event-meta">
          <IClock size={11} /><span>{ev.time}</span>
        </div>
      </div>
      <span className={`event-kind kind-${ev.kind.toLowerCase()}`}>{ev.conflict ? "Conflict" : ev.live ? "Now" : ev.kind}</span>
    </div>
  );
}

Object.assign(window, { ChatTab, PrioritiesTab, CalendarTab, NotificationsTab, SourcePill });
