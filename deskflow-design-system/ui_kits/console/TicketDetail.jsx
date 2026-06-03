/* ============================================================
   TicketDetail.jsx — 工单详情
   左: 对话流 + 回复框  |  中: 客户/工单信息  |  右: AI 辅助
   ============================================================ */

function StatusSteps({ current }) {
  const steps = ["已创建", "已分配", "处理中", "已解决", "已关闭"];
  const times = ["10:02", "10:05", "进行中", "—", "—"];
  return (
    <div className="steps">
      {steps.map((s, i) => (
        <React.Fragment key={s}>
          <div className={"step" + (i < current ? " is-done" : i === current ? " is-active" : "")}>
            <div className="step-node">{i < current ? <Icon name="check" /> : i + 1}</div>
            <div>
              <div className="step-label">{s}</div>
              <div className="step-sub">{times[i]}</div>
            </div>
          </div>
          {i < steps.length - 1 && <div className={"step-line" + (i < current ? " is-done" : "")}></div>}
        </React.Fragment>
      ))}
    </div>
  );
}

const MESSAGES = [
  { who: "cust", name: "林晓彤", time: "10:01", text: "你好，我刚才用微信支付下单，钱已经扣了，但订单状态还是显示「未支付」，这是怎么回事？" },
  { who: "agent", name: "周磊", time: "10:03", text: "您好，很抱歉给您带来不便。我帮您核实一下，请提供一下订单号好吗？" },
  { who: "cust", name: "林晓彤", time: "10:04", text: "订单号是 8869203145，麻烦尽快，我急着发货。" },
  { who: "agent", name: "周磊", time: "10:06", text: "好的，已经查到这笔订单，支付确实成功了，可能是回调延迟。我现在为您手动同步状态。" },
  { who: "cust", name: "林晓彤", time: "10:09", text: "好的，那大概多久能恢复正常？" },
];

const DRAFTS = [
  { tag: "推荐 · 安抚 + 解决", text: "您好，已为您核实，款项支付成功，是系统回调延迟导致状态未更新。我已手动为您同步，预计 1–2 分钟内订单状态将恢复正常，请您稍候，给您带来的不便我们深表歉意。" },
  { tag: "简洁版", text: "已确认支付成功，系统正在同步订单状态，约 2 分钟内恢复，感谢您的耐心等待。" },
  { tag: "附补偿", text: "已为您手动同步订单状态，稍后即可恢复。为表歉意，已向您账户发放 ¥10 无门槛优惠券，请注意查收。" },
];

function TicketDetail({ ticket, back }) {
  const t = ticket || TICKETS[0];
  const [reply, setReply] = useState("");
  const [msgs, setMsgs] = useState(MESSAGES);
  const scrollRef = useRef(null);
  const [generating, setGenerating] = useState(false);
  const [drafts, setDrafts] = useState(DRAFTS);
  const [summary, setSummary] = useState(false);

  const send = () => {
    if (!reply.trim()) return;
    setMsgs((m) => [...m, { who: "agent", name: "周磊", time: "现在", text: reply }]);
    setReply("");
    setTimeout(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, 60);
  };
  const regen = () => { setGenerating(true); setTimeout(() => setGenerating(false), 900); };

  return (
    <div className="content scroll-thin">
      <div className="detail-top">
        <span className="back-btn" onClick={back}><Icon name="arrow-left" />返回列表</span>
        <span className="ds-num" style={{ fontWeight: 700, color: "var(--text-secondary)" }}>#{t.id}</span>
        <span style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.title}</span>
        <Tag priority={t.priority} />
        <Tag status={t.status} />
        <button className="btn btn-secondary btn-sm"><Icon name="user-plus" />转交</button>
        <button className="btn btn-primary btn-sm"><Icon name="check" />标记已解决</button>
      </div>

      <div className="card steps-card">
        <StatusSteps current={2} />
      </div>

      <div className="detail-grid">
        {/* conversation */}
        <div className="card conv">
          <div ref={scrollRef} className="conv-scroll scroll-thin">
            <div style={{ textAlign: "center" }}><span className="tag tag-neutral" style={{ height: 22 }}>今天 10:01</span></div>
            {msgs.map((m, i) => (
              <div key={i} className={"msg " + m.who}>
                <Avatar name={m.name} color={m.who === "agent" ? "var(--chart-4)" : avFor(m.name)} size={32} />
                <div className="msg-body">
                  <div className="msg-meta"><span>{m.name}</span><span>{m.time}</span></div>
                  <div className="bubble">{m.text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="conv-reply">
            <div className="reply-box">
              <textarea value={reply} onChange={(e) => setReply(e.target.value)} placeholder="输入回复内容，按 Enter 发送…"
                onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }} />
              <div className="reply-tools">
                <button className="icon-btn" style={{ width: 32, height: 32 }} title="表情"><Icon name="smile" /></button>
                <button className="icon-btn" style={{ width: 32, height: 32 }} title="附件"><Icon name="paperclip" /></button>
                <button className="icon-btn" style={{ width: 32, height: 32 }} title="知识库"><Icon name="book-open" /></button>
                <button className="icon-btn" style={{ width: 32, height: 32 }} title="快捷回复"><Icon name="zap" /></button>
                <div className="spacer"></div>
                <button className="btn btn-primary btn-sm" onClick={send}><Icon name="send" />发送</button>
              </div>
            </div>
          </div>
        </div>

        {/* info panel */}
        <div className="card info-card">
          <div className="cust-head">
            <Avatar name={t.cust} color={avFor(t.cust)} size={46} />
            <div>
              <div className="cust-name">{t.cust}</div>
              <div className="cust-meta">VIP 客户 · 注册 2 年</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
            <span className="tag tag-sq tag-primary">VIP</span>
            <span className="tag tag-sq tag-success">已实名</span>
          </div>

          <div className="info-section">
            <div className="info-row"><span className="info-key">联系电话</span><span className="info-val ds-num">138****6420</span></div>
            <div className="info-row"><span className="info-key">邮箱</span><span className="info-val" style={{ fontSize: 13 }}>lin****@qq.com</span></div>
            <div className="info-row"><span className="info-key">历史工单</span><span className="info-val ds-num">14 单</span></div>
            <div className="info-row"><span className="info-key">满意度</span><span className="info-val" style={{ color: "var(--color-warning)" }}>★★★★★</span></div>
          </div>

          <div className="info-section">
            <div className="info-row" style={{ marginBottom: 2 }}>
              <span className="panel-title" style={{ fontSize: 14 }}>工单信息</span>
              <span className="info-edit"><Icon name="pencil" cls="" /> 编辑</span>
            </div>
            <div className="info-row"><span className="info-key">优先级</span><span className="info-val"><Tag priority={t.priority} /></span></div>
            <div className="info-row"><span className="info-key">状态</span><span className="info-val"><Tag status={t.status} /></span></div>
            <div className="info-row"><span className="info-key">渠道</span><span className="info-val"><Channel ch={t.ch} /></span></div>
            <div className="info-row"><span className="info-key">负责人</span><span className="info-val"><Avatar name="周" color="var(--chart-4)" size={22} />周磊</span></div>
            <div className="info-row"><span className="info-key">分类</span><span className="info-val">支付问题</span></div>
            <div className="info-row"><span className="info-key">SLA 剩余</span><span className="info-val ds-num" style={{ color: "var(--color-warning)" }}>02:14:30</span></div>
            <div className="info-row"><span className="info-key">创建时间</span><span className="info-val ds-num" style={{ fontSize: 13 }}>06-03 10:01</span></div>
          </div>
        </div>

        {/* AI panel */}
        <div className="card ai-card">
          <div className="ai-head">
            <span className="ai-spark"><Icon name="sparkles" /></span>
            <span className="ai-title">AI 辅助</span>
            <button className="icon-btn" style={{ width: 30, height: 30, marginLeft: "auto" }} onClick={regen} title="重新生成"><Icon name="refresh-cw" /></button>
          </div>
          <div className="ai-body scroll-thin" style={{ maxHeight: "calc(100vh - 60px - 48px - 200px)", overflowY: "auto" }}>
            <div className="ai-block-label"><Icon name="wand-2" />生成回复建议</div>
            {generating ? (
              <div style={{ padding: "20px 0", textAlign: "center", color: "var(--text-placeholder)", fontSize: 13 }}>
                <Icon name="loader" /> 正在基于对话生成…
              </div>
            ) : drafts.map((d, i) => (
              <div key={i} className="draft">
                <div className="draft-tag">{d.tag}</div>
                <div className="draft-text">{d.text}</div>
                <div className="draft-foot">
                  <button className="btn btn-primary btn-sm" onClick={() => setReply(d.text)}><Icon name="corner-down-left" />采用</button>
                  <button className="btn btn-secondary btn-sm"><Icon name="copy" />复制</button>
                </div>
              </div>
            ))}

            <div style={{ height: 1, background: "var(--divider)", margin: "4px 0" }}></div>

            <div className="ai-block-label"><Icon name="text" />总结对话</div>
            {summary ? (
              <div className="draft" style={{ background: "var(--bg-subtle)", borderColor: "transparent" }}>
                <div className="draft-text">客户付款成功但订单显示未支付，疑似支付回调延迟。坐席已核实订单 8869203145 支付状态正常，正在手动同步，预计 1–2 分钟恢复。客户较为着急，需尽快确认结果。</div>
              </div>
            ) : (
              <button className="btn btn-secondary btn-sm" style={{ width: "100%" }} onClick={() => setSummary(true)}><Icon name="sparkles" />一键总结对话</button>
            )}

            <div style={{ height: 1, background: "var(--divider)", margin: "4px 0" }}></div>

            <div className="ai-block-label"><Icon name="book-open" />推荐知识库文章</div>
            {[
              { t: "支付成功但订单未更新怎么办", m: "支付问题 · 匹配度 96%" },
              { t: "手动同步订单状态操作指南", m: "操作手册 · 匹配度 91%" },
              { t: "微信支付回调延迟说明", m: "技术说明 · 匹配度 84%" },
            ].map((k, i) => (
              <div key={i} className="kb-item">
                <span className="kb-ic"><Icon name="file-text" /></span>
                <div>
                  <div className="kb-title">{k.t}</div>
                  <div className="kb-meta">{k.m}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TicketDetail });
