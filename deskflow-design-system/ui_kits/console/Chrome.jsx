/* ============================================================
   Chrome.jsx — Sidebar, Topbar, Select, Checkbox
   ============================================================ */

function Sidebar({ view, setView }) {
  const main = [
    { id: "dashboard", label: "工作台", icon: "layout-dashboard" },
    { id: "list", label: "工单", icon: "ticket", badge: 128 },
    { id: "kb", label: "知识库", icon: "book-open" },
    { id: "customers", label: "客户", icon: "users" },
    { id: "reports", label: "报表", icon: "bar-chart-3" },
  ];
  const sys = [
    { id: "team", label: "团队", icon: "user-cog" },
    { id: "settings", label: "设置", icon: "settings" },
  ];
  const Item = (it) => (
    <div key={it.id}
      className={"nav-item" + ((view === it.id || (it.id === "list" && view === "detail")) ? " is-active" : "")}
      onClick={() => setView(it.id === "kb" || it.id === "customers" || it.id === "reports" || it.id === "team" || it.id === "settings" ? view : it.id)}>
      <Icon name={it.icon} />
      <span>{it.label}</span>
      {it.badge ? <span className="nav-badge">{it.badge}</span> : null}
    </div>
  );
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="headphones" /></div>
        <div>
          <div className="brand-name">DeskFlow</div>
          <div className="brand-sub">智能客服工单中台</div>
        </div>
      </div>
      {main.map(Item)}
      <div className="nav-group-label">系统</div>
      {sys.map(Item)}
      <div className="sidebar-spacer"></div>
      <div className="sidebar-foot">
        <Avatar name="周" color="var(--chart-4)" size={34} />
        <div style={{ minWidth: 0 }}>
          <div className="user-name" style={{ fontSize: 13 }}>周磊</div>
          <div className="user-role">高级客服坐席</div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ theme, setTheme }) {
  return (
    <header className="topbar">
      <div className="topsearch">
        <label className="input input-search" style={{ position: "relative" }}>
          <span className="input-affix" style={{ position: "absolute", left: 12 }}><Icon name="search" /></span>
          <input style={{ border: "none", outline: "none", background: "transparent", width: "100%", paddingLeft: 24 }} placeholder="搜索工单号、客户或关键词" />
          <kbd style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-placeholder)", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 6, padding: "2px 6px", fontFamily: "var(--font-num)" }}>⌘K</kbd>
        </label>
      </div>
      <div className="top-actions">
        <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="切换主题">
          <Icon name={theme === "dark" ? "sun" : "moon"} />
        </button>
        <button className="icon-btn" title="帮助"><Icon name="help-circle" /></button>
        <button className="icon-btn" title="通知"><Icon name="bell" /><span className="dot-badge"></span></button>
        <div style={{ width: 1, height: 24, background: "var(--divider)", margin: "0 6px" }}></div>
        <div className="user-chip">
          <Avatar name="周" color="var(--chart-4)" size={34} />
          <div>
            <div className="user-name">周磊</div>
            <div className="user-role">在线 · 接待中</div>
          </div>
          <Icon name="chevron-down" cls="muted" />
        </div>
      </div>
    </header>
  );
}

/* reusable select dropdown */
function Select({ value, options, onChange, placeholder, width }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  const cur = options.find((o) => o.v === value);
  return (
    <div ref={ref} style={{ position: "relative", width }}>
      <div className={"select-trigger" + (open ? " is-open" : "")} onClick={() => setOpen(!open)}>
        <span style={{ color: cur ? "var(--text-primary)" : "var(--text-placeholder)" }}>{cur ? cur.l : placeholder}</span>
        <Icon name="chevron-down" cls="chevron" />
      </div>
      {open && (
        <div className="select-menu" style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 30, width: "max-content", minWidth: "100%" }}>
          {options.map((o) => (
            <div key={o.v} className={"select-option" + (o.v === value ? " is-selected" : "")}
              onClick={() => { onChange(o.v); setOpen(false); }}>
              {o.dot && <span className="dot" style={{ width: 7, height: 7, borderRadius: "50%", background: o.dot }}></span>}
              {o.l}
              {o.v === value && <Icon name="check" cls="" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Checkbox({ on, onClick }) {
  return <span className={"checkbox" + (on ? " on" : "")} onClick={onClick}>{on && <Icon name="check" />}</span>;
}

Object.assign(window, { Sidebar, Topbar, Select, Checkbox });
