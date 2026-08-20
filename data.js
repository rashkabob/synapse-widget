// Sample data for the assistant widget
window.WIDGET_DATA = {
  priorities: [
    { id: 1, title: "Review Q4 budget proposal", project: "Finance", priority: "P0", done: false, due: "Today" },
    { id: 2, title: "Finalize sprint planning", project: "Engineering", priority: "P1", done: true, due: "Today" },
    { id: 3, title: "Update project roadmap", project: "Product", priority: "P1", done: false, due: "Tomorrow" },
    { id: 4, title: "Team 1-on-1 meetings", project: "People", priority: "P2", done: false, due: "Wed" },
    { id: 5, title: "Review auth deployment PR", project: "Engineering", priority: "P2", done: false, due: "Thu" },
  ],
  suggestedPrompts: [
    "What's on my plate today?",
    "Schedule a progress check",
    "Summarize this week's blockers",
    "Draft a standup update",
  ],
  // Zero state: no messages until the user sends the first one.
  messages: [],
  planCards: {
    meetings: [
      { id: 1, title: "Team Standup", time: "9:30 AM", app: "teams", live: true },
      { id: 2, title: "Design Review", time: "11:00 - 11:45 AM", app: "teams", conflict: true },
      { id: 3, title: "1:1 with Priya Nair", time: "11:30 AM - 12:00 PM", app: "outlook", conflict: true },
    ],
    jira: [
      { id: 1, ticket: "ENG-482", title: "Auth token refresh flow", status: "In Review" },
      { id: 2, ticket: "ENG-455", title: "Design tokens v2 migration", status: "Blocked" },
      { id: 3, ticket: "ENG-501", title: "Onboarding checklist API", status: "Done" },
    ],
    people: [
      { id: 1, name: "Marcus Webb", app: "slack", context: "Asked about Q4 budget numbers", time: "2h ago" },
      { id: 2, name: "Priya Nair", app: "outlook", context: "Needs sign-off on vendor contract", time: "4h ago" },
      { id: 3, name: "Devon Park", app: "teams", context: "Flagged blocker on tokens v2", time: "45m ago" },
    ],
  },
  // Per-day linear events for the calendar tab (keyed by day-of-month, current month only)
  dayEvents: {
    2:  [{ title: "Marketing sync", time: "10:00 AM", app: "teams", kind: "Meeting" }, { title: "Content calendar due", time: "5:00 PM", app: "notion", kind: "Deadline" }],
    7:  [{ title: "Sprint retro", time: "2:00 PM", app: "teams", kind: "Meeting" }],
    10: [{ title: "Budget review", time: "9:30 AM", app: "outlook", kind: "Meeting" }, { title: "Vendor contract deadline", time: "EOD", app: "notion", kind: "Deadline" }],
    15: [{ title: "1:1 with Priya Nair", time: "10:00 AM", app: "outlook", kind: "Meeting" }],
    16: [{ title: "Team Standup", time: "9:30 AM", app: "teams", kind: "Meeting", live: true }, { title: "Design Review", time: "11:00 - 11:45 AM", app: "teams", kind: "Meeting", conflict: true }, { title: "1:1 with Priya Nair", time: "11:30 AM - 12:00 PM", app: "outlook", kind: "Meeting", conflict: true }, { title: "Design System deadline", time: "5:00 PM", app: "figma", kind: "Deadline" }],
    21: [{ title: "Roadmap planning", time: "1:00 PM", app: "teams", kind: "Meeting" }],
    24: [{ title: "Capstone draft due", time: "EOD", app: "notion", kind: "Deadline" }],
    30: [{ title: "Quarterly all-hands", time: "10:00 AM", app: "teams", kind: "Meeting" }],
  },
  // Enterprise notifications feed
  notifications: [
    { id: 1, title: "ENG-482 moved to In Review", time: "12m ago", app: "jira", kind: "Update" },
    { id: 2, title: "Mentioned in #design-system", time: "45m ago", app: "slack", kind: "Mention" },
    { id: 3, title: "PR #218 approved by Alicia Chen", time: "1h ago", app: "github", kind: "Review" },
    { id: 4, title: "Q4 roadmap doc shared with you", time: "3h ago", app: "notion", kind: "Share" },
    { id: 5, title: "Meeting invite: Vendor renewal", time: "5h ago", app: "outlook", kind: "Invite" },
    { id: 6, title: "Design Review recording available", time: "Yesterday", app: "teams", kind: "Update" },
  ],
  // Fixture moment every surface reads from, so chat, calendar and menu bar agree
  now: new Date(2026, 2, 16, 9, 24),
  // March 2026 grid - matches the source design's reference month
  calendar: {
    month: "March 2026",
    today: 16,
    // [day, isCurrentMonth, hasEvent]
    days: [
      [29,false,false],[30,false,false],[31,false,false],[1,true,false],[2,true,true],[3,true,false],[4,true,false],
      [5,true,false],[6,true,false],[7,true,true],[8,true,false],[9,true,false],[10,true,true],[11,true,false],
      [12,true,false],[13,true,false],[14,true,false],[15,true,true],[16,true,true],[17,true,false],[18,true,false],
      [19,true,false],[20,true,false],[21,true,true],[22,true,false],[23,true,false],[24,true,true],[25,true,false],
      [26,true,false],[27,true,false],[28,true,false],[29,true,false],[30,true,true],[31,true,false],[1,false,false],
    ],
  },
  // Reschedule flow: comparing time-slot options, then a confirmed result
  rescheduleOptions: [
    {
      id: 1, label: "Option 1", change: "Move 1:1 to 10:30 AM",
      title: "1:1 with Priya Nair", app: "teams", status: "Proposed",
      time: "10:30 - 11:00 AM EST", avatars: ["PN", "YO"],
      track: { hours: [9, 10, 11], busy: { start: 9, end: 10 }, slot: { start: 10.5, end: 11 } },
    },
    {
      id: 2, label: "Option 2", change: "Shorten sprint sync",
      title: "Sprint Sync - Team", app: "teams", status: "Proposed",
      time: "9:00 - 9:45 AM EST", avatars: ["PN", "DP", "YO"],
      track: { hours: [9, 10, 11], slot: { start: 9, end: 9.75 }, busy: { start: 9.75, end: 10.5 } },
    },
  ],
  // Proactive follow-ups shown after the "what's on my plate" answer
  followUpPrompts: [
    "Reschedule my meeting with Priya",
    "Why is ENG-455 blocked?",
    "Draft a reply to Marcus",
  ],
  // Card sets keyed by suggested prompt flow. Each card follows the 5-part anatomy;
  // cards that only report state omit the decision gate.
  flows: {
    plate: {
      reply: "Here's what's on your plate today:",
      cards: [
        {
          source: "teams", priority: "High", outlink: true,
          rationale: "Pulled from your Outlook and Teams calendars; flagged the 11:00 overlap.",
          headline: "3 meetings today, one 15m overlap.",
          payload: { type: "list", label: "Today's schedule", meta: "3 events", items: [
            { title: "Team Standup", time: "9:30 AM", badge: "Live", tone: "live" },
            { title: "Design Review", time: "11:00 - 11:45 AM", badge: "Conflict", tone: "bad" },
            { title: "1:1 with Priya Nair", time: "11:30 AM - 12:00 PM", badge: "Conflict", tone: "bad" },
          ]},
        },
        {
          source: "jira", priority: "Medium", outlink: true,
          rationale: "Tickets assigned to you that changed status in the last 24 hours.",
          headline: "3 of your tickets moved since yesterday.",
          payload: { type: "list", label: "Jira activity", meta: "PROJ", items: [
            { title: "Auth token refresh flow", sub: "ENG-482", badge: "In Review", tone: "info" },
            { title: "Design tokens v2 migration", sub: "ENG-455", badge: "Blocked", tone: "bad" },
            { title: "Onboarding checklist API", sub: "ENG-501", badge: "Done", tone: "good" },
          ]},
        },
        {
          source: "slack", priority: "Medium", outlink: true,
          rationale: "Unanswered messages where you were named directly or asked a question.",
          headline: "3 people are waiting on you.",
          payload: { type: "list", label: "Awaiting your reply", meta: "3 threads", items: [
            { avatar: "MW", title: "Marcus Webb", sub: "Q4 budget numbers", badge: "2h", tone: "" },
            { avatar: "PN", title: "Priya Nair", sub: "Vendor contract sign-off", badge: "4h", tone: "" },
            { avatar: "DP", title: "Devon Park", sub: "Blocker on tokens v2", badge: "45m", tone: "" },
          ]},
        },
      ],
      followUps: ["Reschedule my meeting with Priya", "Why is ENG-455 blocked?", "Draft a reply to Marcus"],
    },
    progressCheck: {
      reply: "I found one window that works for all four attendees this week:",
      cards: [
        {
          source: "teams", priority: "Medium", outlink: true,
          rationale: "Checked free/busy for Priya, Devon, Marcus and you across Thu-Fri; only two 30m windows are open.",
          headline: "Thursday 2:00 PM is open for all 4 attendees.",
          payload: { type: "slots", label: "Proposed window", meta: "Option 1 of 2", rows: [
            { time: "1:30 PM", title: "Devon: Sprint sync", tone: "busy" },
            { time: "2:00 PM", title: "Progress check", tone: "open", badge: "Open" },
          ]},
          gate: { label: "Send invite", doneLabel: "Invite sent" },
        },
      ],
    },
    blockers: {
      reply: "Three things are blocking work this week:",
      cards: [
        {
          source: "jira", priority: "High", outlink: true,
          rationale: "Tickets in Blocked status for more than 48h, ranked by downstream dependencies.",
          headline: "ENG-455 has blocked 4 downstream tickets.",
          payload: { type: "list", label: "Blocked tickets", meta: "3 blocked", items: [
            { title: "Design tokens v2 migration", sub: "ENG-455", badge: "6 days", tone: "bad" },
            { title: "Data table refactor", sub: "ENG-470", badge: "3 days", tone: "bad" },
            { title: "Auth middleware review", sub: "ENG-482", badge: "2 days", tone: "info" },
          ]},
        },
        {
          source: "slack", tag: "#design-system", outlink: true,
          rationale: "Condensed 15 replies into the decisions and open questions that changed status.",
          headline: "15 replies in #design-system condensed to milestones.",
          payload: { type: "receipts", label: "Summary receipts", meta: "4 participants", bullets: [
            { lead: "75% complete:", text: "Button and form tokens signed off" },
            { lead: "3-4 days:", text: "Data table token refactor remaining" },
          ]},
          gate: { label: "View 15 source messages", secondary: true, doneLabel: "Opened in Slack" },
        },
      ],
    },
    standup: {
      reply: "Here's a draft standup update from your activity:",
      cards: [
        {
          source: "teams", priority: "Low", outlink: true,
          rationale: "Assembled from your merged PRs, Jira transitions and yesterday's meeting notes.",
          headline: "Draft ready — 2 shipped, 1 blocker.",
          payload: { type: "draft", label: "Standup draft", meta: "3 lines", lines: [
            "Yesterday: shipped ENG-501 onboarding checklist API; auth token refresh in review.",
            "Today: finishing Q4 budget review, 1:1s with Priya and Devon.",
            "Blocker: ENG-455 tokens v2 still waiting on the data table refactor.",
          ]},
          gate: { label: "Post to Teams", doneLabel: "Posted to Teams" },
        },
      ],
    },
    replyDraft: {
      reply: "Here's a reply drafted from the thread:",
      cards: [
        {
          source: "slack", priority: "Medium", outlink: true,
          rationale: "Pulled the Q4 budget figures Marcus asked about from the Finance sheet you reviewed yesterday.",
          headline: "Draft reply to Marcus Webb.",
          payload: { type: "draft", label: "Draft message", meta: "2 lines", lines: [
            "Hey Marcus — Q4 headcount lands at $1.24M, 4% under plan.",
            "Full breakdown is in the budget sheet; happy to walk through it after standup.",
          ]},
          gate: { label: "Send in Slack", doneLabel: "Sent to Marcus" },
        },
      ],
    },
    blockedTicket: {
      reply: "ENG-455 is waiting on an upstream dependency:",
      cards: [
        {
          source: "jira", tag: "ENG-455", outlink: true,
          rationale: "Traced the blocker to ENG-470; Devon Park flagged it in #design-system six days ago and it hasn't moved since.",
          headline: "Blocked by ENG-470 for 6 days.",
          payload: { type: "status", label: "Blocker", tone: "bad", value: "Needs Devon", text: "Design tokens v2 can't merge until the data table refactor lands. Devon Park owns ENG-470, last updated 6 days ago." },
        },
      ],
    },
  },
  sources: ["slack","teams","github","notion","outlook","jira","figma"],
};
