/* ============================================================
   Dashboard.jsx — 工作台
   ============================================================ */

function MetricCard({ glyph, glyphBg, glyphColor, label, value, unit, delta, deltaDir, deltaNote, spark, sparkColor }) {
  const cls = deltaDir === "up" ? "delta-up" : deltaDir === "down" ? "delta-down" : "delta-bad-up";
  return (
    <div className="card metric card-hover">
      <div className="metric-top">
        <span className="metric-glyph" style={{ background: glyphBg, color: glyphColor }}><Icon name={glyph} /></span>
        {spark && <Spark data={spark} color={sparkColor} />}
      </div>
      <div className="metric-label">{label}</div>
      <div className="metric-value ds-metric">{value}{unit && <span style={{ fontSize: 20, marginLeft: 1 }}>{unit}</span>}</div>
      <div className={"metric-delta " + cls}>
        <Icon name={deltaDir === "down" ? "arrow-down-right" : "arrow-up-right"} />
        {delta} <span className="delta-note">{deltaNote}</span>
      </div>
    </div>
  );
}

function Dashboard({ openTicket }) {
  const labels = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  const created = [62, 78, 71, 95, 88, 54, 86];
  const resolved = [55, 70, 68, 82, 90, 60, 79];

  const channelData = [
    { label: "在线", value: 642, color: "var(--chart-channel-online)" },
    { label: "邮件", value: 318, color: "var(--chart-channel-email)" },
    { label: "电话", value: 196, color: "var(--chart-channel-phone)" },
  ];
  const chTotal = channelData.reduce((a, b) => a + b.value, 0);

  const todos = TICKETS.filter((t) => ["working", "pending", "waiting"].includes(t.status)).slice(0, 6);

  return (
    <div className="content scroll-thin">
      <div className="page-head">
        <div>
          <div className="page-title">工作台</div>
          <div className="page-sub">早上好，周磊 · 今天是 6 月 3 日，你有 12 条待办工单</div>
        </div>
        <div className="head-actions">
          <button className="btn btn-secondary"><Icon name="refresh-cw" />刷新</button>
          <button className="btn btn-primary"><Icon name="plus" />新建工单</button>
        </div>
      </div>

      {/* metrics */}
      <div className="metric-row">
        <MetricCard glyph="plus-circle" glyphBg="var(--color-primary-bg)" glyphColor="var(--color-primary)"
          label="今日新增工单" value="86" delta="12%" deltaDir="up" deltaNote="环比昨日"
          spark={created} sparkColor="var(--chart-1)" />
        <MetricCard glyph="inbox" glyphBg="var(--color-warning-bg)" glyphColor="var(--color-warning)"
          label="待处理" value="128" delta="8%" deltaDir="bad" deltaNote="环比昨日"
          spark={[40,52,48,61,58,70,74]} sparkColor="var(--chart-3)" />
        <MetricCard glyph="check-circle-2" glyphBg="var(--color-success-bg)" glyphColor="var(--color-success)"
          label="今日已解决" value="73" delta="15%" deltaDir="up" deltaNote="环比昨日"
          spark={resolved} sparkColor="var(--chart-7)" />
        <MetricCard glyph="timer" glyphBg="var(--color-info-bg)" glyphColor="var(--color-info)"
          label="平均响应时长" value="2m14s" delta="6%" deltaDir="down" deltaNote="更快了"
          spark={[180,165,158,150,142,138,134]} sparkColor="var(--chart-6)" />
        <MetricCard glyph="shield-check" glyphBg="var(--color-success-bg)" glyphColor="var(--color-success)"
          label="SLA 达成率" value="98.6" unit="%" delta="1.2%" deltaDir="up" deltaNote="环比"
          spark={[96,97,96.5,98,97.5,98.2,98.6]} sparkColor="var(--chart-7)" />
      </div>

      {/* charts */}
      <div className="dash-grid">
        <div className="card card-pad">
          <div className="panel-head">
            <div>
              <div className="panel-title">近 7 日工单量趋势</div>
              <div className="page-sub" style={{ marginTop: 4 }}>新增与已解决对比</div>
            </div>
            <div className="chip-toggle">
              <button className="on">7 天</button>
              <button>30 天</button>
            </div>
          </div>
          <div style={{ margin: "10px 0 14px" }}>
            <LineChart series={[
              { name: "新增", data: created, color: "var(--chart-1)" },
              { name: "已解决", data: resolved, color: "var(--chart-7)" },
            ]} labels={labels} />
          </div>
          <div className="legend">
            <div className="legend-item"><span className="sw" style={{ background: "var(--chart-1)" }}></span>新增工单</div>
            <div className="legend-item"><span className="sw" style={{ background: "var(--chart-7)" }}></span>已解决工单</div>
          </div>
        </div>

        <div className="card card-pad">
          <div className="panel-head">
            <div className="panel-title">渠道占比</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 8 }}>
            <div style={{ position: "relative", width: 180, height: 180 }}>
              <DonutChart data={channelData} />
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <div className="ds-num" style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)" }}>{chTotal.toLocaleString()}</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>本周工单</div>
              </div>
            </div>
            <div style={{ width: "100%", marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              {channelData.map((c) => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className="sw" style={{ width: 10, height: 10, borderRadius: 3, background: c.color }}></span>
                  <span style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500 }}>{c.label}</span>
                  <span className="ds-num" style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>{c.value}</span>
                  <span className="ds-num" style={{ fontSize: 12, color: "var(--text-placeholder)", width: 40, textAlign: "right" }}>{Math.round((c.value / chTotal) * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* todo */}
      <div className="card card-pad">
        <div className="panel-head" style={{ marginBottom: 8 }}>
          <div className="panel-title">我的待办</div>
          <button className="btn btn-text" onClick={() => openTicket(TICKETS[0])}>查看全部<Icon name="chevron-right" /></button>
        </div>
        <div>
          {todos.map((t) => (
            <div key={t.id} className="todo-item" onClick={() => openTicket(t)}>
              <Tag priority={t.priority} />
              <span className="todo-id ds-num">#{t.id}</span>
              <span className="todo-title">{t.title}</span>
              <Tag status={t.status} />
              <span className="todo-sla ds-num" style={{ color: slaColor(t.slaState), width: 96, textAlign: "right" }}>
                {t.slaState !== "done" ? t.sla : "—"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Dashboard });
