// App mount + tweaks
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "name": "Synapse",
  "accentHex": "#76B900",
  "showBackdrop": true
}/*EDITMODE-END*/;

const ACCENT_MAP = {
  "#76B900": "green",
  "#6366F1": "indigo",
  "#F43F5E": "rose",
  "#D97706": "amber",
};

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const accent = ACCENT_MAP[tweaks.accentHex?.toUpperCase()] || "green";

  React.useEffect(() => {
    const desktop = document.querySelector(".desktop");
    const menu = document.querySelector(".menu-bar");
    if (desktop) desktop.style.display = tweaks.showBackdrop ? "" : "none";
    if (menu) menu.style.display = tweaks.showBackdrop ? "" : "none";
    document.body.style.background = tweaks.showBackdrop
      ? "linear-gradient(135deg, oklch(0.96 0.005 250) 0%, oklch(0.92 0.01 260) 100%)"
      : "oklch(0.97 0.005 250)";
  }, [tweaks.showBackdrop]);

  return (
    <React.Fragment>
      <FloatingWidget tweaks={{ ...tweaks, accent }} />
      <TweaksPanel title="Tweaks">
        <TweakSection label="Identity" />
        <TweakText label="Assistant name" value={tweaks.name}
                   onChange={(v) => setTweak("name", v)} />
        <TweakSection label="Appearance" />
        <TweakColor label="Accent" value={tweaks.accentHex}
                    options={["#76B900", "#6366F1", "#F43F5E", "#D97706"]}
                    onChange={(v) => setTweak("accentHex", v)} />
        <TweakToggle label="Desktop backdrop" value={tweaks.showBackdrop}
                     onChange={(v) => setTweak("showBackdrop", v)} />
        <TweakSection label="Try it" />
        <div style={{ fontSize: 12, color: "rgb(106,114,130)", lineHeight: 1.55, padding: "4px 2px" }}>
          • <strong>Drag</strong> the widget by its header.<br/>
          • Click <strong>×</strong> to collapse to a pill.<br/>
          • Click the <strong>expand</strong> icon for the two-pane workspace.<br/>
          • Switch tabs, check off priorities, filter calendar sources.
        </div>
      </TweaksPanel>
    </React.Fragment>
  );
}

const root = ReactDOM.createRoot(document.getElementById("app"));
root.render(<App />);
