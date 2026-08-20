// Generic adaptive card — implements the 5-part card anatomy:
// 1 Source & Priority · 2 AI Rationale · 3 Source Outlink · 4 Dynamic Payload · 5 Decision Gate
const { useState: useCardState } = React;

const GLYPHS = { slack: BSlack, teams: BTeams, github: BGitHub, notion: BNotion, outlook: BOutlook, jira: BJira, figma: BFigma };
const SOURCE_LABELS = { slack: "Slack", teams: "MS Teams", github: "GitHub", notion: "Notion", outlook: "Outlook", jira: "Jira", figma: "Figma" };

function AdaptiveCard({ card }) {
  const [showWhy, setShowWhy] = useCardState(false);
  const [acted, setActed] = useCardState(false);
  const Glyph = GLYPHS[card.source];
  const p = card.payload;

  return (
    <div className="ac">
      {/* 1 · Source & priority */}
      <div className="ac-top">
        <div className="ac-src"><Glyph size={13} /><span>{SOURCE_LABELS[card.source]}</span></div>
        {card.priority && <span className={`ac-pri pri-${card.priority.toLowerCase()}`}>{card.priority}</span>}
        {card.tag && <span className="ac-tag">{card.tag}</span>}
        <div className="ac-top-actions">
          {/* 2 · AI rationale */}
          {card.rationale && (
            <button className={`ac-iconbtn ${showWhy ? "on" : ""}`} onClick={() => setShowWhy((v) => !v)} title="Why this?"><IInfo size={13} /></button>
          )}
          {/* 3 · Source outlink */}
          {card.outlink && <button className="ac-iconbtn" title={`Open in ${SOURCE_LABELS[card.source]}`}><ILink size={13} /></button>}
        </div>
      </div>
      {showWhy && <div className="ac-why"><ISparkle size={11} /><span>{card.rationale}</span></div>}
      {card.headline && <div className="ac-headline">{card.headline}</div>}
      {/* 4 · Dynamic payload */}
      {p && <div className="ac-payload"><Payload p={p} /></div>}
      {/* 5 · Decision gate */}
      {card.gate && (
        <button className={`ac-gate ${acted ? "done" : ""} ${card.gate.secondary ? "secondary" : ""}`} onClick={() => setActed(true)} disabled={acted}>
          {acted ? <><ICheck size={14} />{card.gate.doneLabel || "Done"}</> : card.gate.label}
        </button>
      )}
    </div>
  );
}

function Payload({ p }) {
  if (p.type === "slots") return (
    <>
      <div className="pl-head"><span>{p.label}</span>{p.meta && <span className="pl-meta">{p.meta}</span>}</div>
      <div className="pl-slots">
        {p.rows.map((r, i) => (
          <div className="pl-slot-row" key={i}>
            <span className="pl-slot-time">{r.time}</span>
            <div className={`pl-slot ${r.tone || ""}`}>
              <span>{r.title}</span>
              {r.badge && <span className="pl-slot-badge">{r.badge}</span>}
            </div>
          </div>
        ))}
      </div>
    </>
  );
  if (p.type === "receipts") return (
    <>
      <div className="pl-head"><span>{p.label}</span>{p.meta && <span className="pl-meta">{p.meta}</span>}</div>
      <ul className="pl-bullets">
        {p.bullets.map((b, i) => <li key={i}><b>{b.lead}</b> {b.text}</li>)}
      </ul>
    </>
  );
  if (p.type === "status") return (
    <>
      <div className="pl-head"><span>{p.label}</span><span className={`pl-status ${p.tone || ""}`}>{p.value} {p.tone === "bad" ? <IAlert size={11} /> : <ICheck size={11} />}</span></div>
      <div className="pl-text">{p.text}</div>
    </>
  );
  if (p.type === "draft") return (
    <>
      <div className="pl-head"><span>{p.label}</span>{p.meta && <span className="pl-meta">{p.meta}</span>}</div>
      <div className="pl-draft">{p.lines.map((l, i) => <div key={i}>{l}</div>)}</div>
    </>
  );
  if (p.type === "list") return (
    <>
      <div className="pl-head"><span>{p.label}</span>{p.meta && <span className="pl-meta">{p.meta}</span>}</div>
      <div className="pl-list">
        {p.items.map((it, i) => (
          <div className="pl-item" key={i}>
            {it.avatar && <span className="pl-avatar">{it.avatar}</span>}
            <div className="pl-item-body">
              <div className="pl-item-title">{it.title}</div>
              <div className="pl-item-meta">
                {it.time && <><IClock size={10} /><span>{it.time}</span></>}
                {it.sub && <span>{it.sub}</span>}
                {it.badge && <span className={`pl-badge ${it.tone || ""}`}>{it.badge}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
  return null;
}

Object.assign(window, { AdaptiveCard });
