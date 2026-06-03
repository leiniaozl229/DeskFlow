/* ============================================================
   TicketList.jsx — 工单列表
   ============================================================ */

function TicketList({ openTicket }) {
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [channel, setChannel] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => TICKETS.filter((t) =>
    (!status || t.status === status) &&
    (!priority || t.priority === priority) &&
    (!channel || t.ch === channel) &&
    (!q || (t.title + t.cust + t.id).toLowerCase().includes(q.toLowerCase()))
  ), [status, priority, channel, q]);

  const allOn = filtered.length > 0 && selected.length === filtered.length;
  const toggleAll = () => setSelected(allOn ? [] : filtered.map((t) => t.id));
  const toggle = (id) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
  const reset = () => { setStatus(""); setPriority(""); setChannel(""); setQ(""); };

  return (
    <div className="content scroll-thin">
      <div className="page-head">
        <div>
          <div className="page-title">工单列表</div>
          <div className="page-sub">共 {filtered.length} 条工单 · 实时同步</div>
        </div>
        <div className="head-actions">
          <button className="btn btn-secondary"><Icon name="download" />导出</button>
          <button className="btn btn-primary"><Icon name="plus" />新建工单</button>
        </div>
      </div>

      {/* filter bar */}
      <div className="card filter-bar">
        <label className="input filter-search" style={{ width: 240 }}>
          <span className="input-affix"><Icon name="search" /></span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索工单号、标题或客户"
            style={{ border: "none", outline: "none", background: "transparent", width: "100%" }} />
        </label>
        <Select value={status} onChange={setStatus} placeholder="状态" options={[
          { v: "", l: "全部状态" },
          { v: "pending", l: "待处理", dot: "var(--color-warning)" },
          { v: "working", l: "处理中", dot: "var(--color-primary)" },
          { v: "waiting", l: "待回复", dot: "var(--color-info)" },
          { v: "resolved", l: "已解决", dot: "var(--color-success)" },
          { v: "closed", l: "已关闭", dot: "var(--text-placeholder)" },
        ]} />
        <Select value={priority} onChange={setPriority} placeholder="优先级" options={[
          { v: "", l: "全部优先级" },
          { v: "urgent", l: "紧急", dot: "var(--color-danger)" },
          { v: "high", l: "高", dot: "var(--color-warning)" },
          { v: "medium", l: "中", dot: "var(--color-info)" },
          { v: "low", l: "低", dot: "var(--text-placeholder)" },
        ]} />
        <Select value={channel} onChange={setChannel} placeholder="渠道" options={[
          { v: "", l: "全部渠道" },
          { v: "online", l: "在线", dot: "var(--chart-channel-online)" },
          { v: "email", l: "邮件", dot: "var(--chart-channel-email)" },
          { v: "phone", l: "电话", dot: "var(--chart-channel-phone)" },
        ]} />
        <div className="spacer"></div>
        <button className="btn btn-text" onClick={reset}><Icon name="rotate-ccw" />重置</button>
      </div>

      {/* batch bar */}
      {selected.length > 0 && (
        <div className="batch-bar">
          <Checkbox on={allOn} onClick={toggleAll} />
          <span className="batch-count">已选 {selected.length} 项</span>
          <div className="batch-actions">
            <button className="btn btn-secondary btn-sm"><Icon name="user-plus" />批量分配</button>
            <button className="btn btn-secondary btn-sm"><Icon name="tag" />改优先级</button>
            <button className="btn btn-secondary btn-sm"><Icon name="check" />标记已解决</button>
            <button className="btn btn-text btn-sm" onClick={() => setSelected([])}>取消</button>
          </div>
        </div>
      )}

      {/* table */}
      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 44 }}><Checkbox on={allOn} onClick={toggleAll} /></th>
              <th>工单号</th>
              <th>标题</th>
              <th>客户</th>
              <th>渠道</th>
              <th>优先级</th>
              <th>状态</th>
              <th>负责人</th>
              <th>SLA 倒计时</th>
              <th style={{ width: 96 }}>操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id}>
                <td><Checkbox on={selected.includes(t.id)} onClick={() => toggle(t.id)} /></td>
                <td className="ds-num" style={{ fontWeight: 600 }}>#{t.id}</td>
                <td><span className="row-link" onClick={() => openTicket(t)} style={{ display: "block", maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span></td>
                <td><div className="cell-cust"><Avatar name={t.cust} color={avFor(t.cust)} size={28} /><span>{t.cust}</span></div></td>
                <td><Channel ch={t.ch} /></td>
                <td><Tag priority={t.priority} /></td>
                <td><Tag status={t.status} /></td>
                <td style={{ color: t.owner === "—" ? "var(--text-placeholder)" : "var(--text-primary)" }}>{t.owner}</td>
                <td className="ds-num" style={{ fontWeight: 700, color: slaColor(t.slaState) }}>{t.slaState !== "done" ? t.sla : "—"}</td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" style={{ width: 30, height: 30 }} title="查看" onClick={() => openTicket(t)}><Icon name="eye" /></button>
                    <button className="icon-btn" style={{ width: 30, height: 30 }} title="分配给我"><Icon name="user-plus" /></button>
                    <button className="icon-btn" style={{ width: 30, height: 30 }} title="更多"><Icon name="more-horizontal" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* pagination */}
        <div className="pagination">
          <span className="page-info">共 {filtered.length} 条 · 每页 10 条</span>
          <div className="pager">
            <button disabled><Icon name="chevron-left" /></button>
            <button className="on">1</button>
            <button>2</button>
            <button>3</button>
            <button>…</button>
            <button>13</button>
            <button><Icon name="chevron-right" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TicketList });
