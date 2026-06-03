/* ============================================================
   Shared.jsx — icons, mock data, primitives, app chrome
   Exports to window for cross-file use.
   ============================================================ */
const { useState, useEffect, useRef, useMemo } = React;

/* ---------- Icon (Lucide, React-safe via ref injection) ---------- */
function Icon({ name, cls = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current;
    if (host && window.lucide) {
      host.innerHTML = "";
      const i = document.createElement("i");
      i.setAttribute("data-lucide", name);
      host.appendChild(i);
      window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
    }
  }, [name]);
  return <span ref={ref} className={"ic " + cls}></span>;
}

/* ---------- primitives ---------- */
function Avatar({ name, color, size = 32 }) {
  return (
    <span className="avatar" style={{ background: color, width: size, height: size, fontSize: size * 0.4 }}>
      {name.slice(0, 1)}
    </span>
  );
}

const STATUS = {
  pending:  { label: "待处理", cls: "tag-warning" },
  working:  { label: "处理中", cls: "tag-primary" },
  waiting:  { label: "待回复", cls: "tag-info" },
  resolved: { label: "已解决", cls: "tag-success" },
  closed:   { label: "已关闭", cls: "tag-neutral" },
};
const PRIORITY = {
  urgent: { label: "紧急", cls: "tag-danger" },
  high:   { label: "高",   cls: "tag-warning" },
  medium: { label: "中",   cls: "tag-info" },
  low:    { label: "低",   cls: "tag-neutral" },
};
const CHANNEL = {
  online: { label: "在线", icon: "message-circle", color: "var(--chart-channel-online)" },
  email:  { label: "邮件", icon: "mail",           color: "var(--chart-channel-email)" },
  phone:  { label: "电话", icon: "phone",          color: "var(--chart-channel-phone)" },
};

function Tag({ status, priority, children, cls }) {
  if (status) { const s = STATUS[status]; return <span className={"tag " + s.cls}><span className="dot"></span>{s.label}</span>; }
  if (priority) { const p = PRIORITY[priority]; return <span className={"tag " + p.cls}><span className="dot"></span>{p.label}</span>; }
  return <span className={"tag " + (cls || "tag-neutral")}>{children}</span>;
}

function Channel({ ch }) {
  const c = CHANNEL[ch];
  return <span className="cell-channel"><Icon name={c.icon} cls="" /><span style={{ color: c.color, fontWeight: 600 }}>{c.label}</span></span>;
}

/* ---------- mock data ---------- */
const AV = ["var(--chart-1)","var(--chart-2)","var(--chart-3)","var(--chart-4)","var(--chart-5)","var(--chart-6)","var(--chart-7)","var(--chart-8)"];
const TICKETS = [
  { id: "T-20486", title: "付款成功但订单显示未支付，急需处理", cust: "林晓彤", ch: "online", priority: "urgent", status: "working", owner: "周磊", sla: "02:14:30", slaState: "warn" },
  { id: "T-20485", title: "申请退款，商品与描述不符", cust: "陈宇航", ch: "email", priority: "high", status: "waiting", owner: "孙倩", sla: "05:42:10", slaState: "ok" },
  { id: "T-20484", title: "无法登录账号，提示验证码错误", cust: "王梓萱", ch: "phone", priority: "medium", status: "pending", owner: "—", sla: "已超时 00:42", slaState: "bad" },
  { id: "T-20483", title: "希望修改收货地址", cust: "刘子墨", ch: "online", priority: "low", status: "resolved", owner: "周磊", sla: "—", slaState: "done" },
  { id: "T-20482", title: "优惠券无法叠加使用", cust: "赵欣怡", ch: "email", priority: "medium", status: "working", owner: "孙倩", sla: "08:05:00", slaState: "ok" },
  { id: "T-20481", title: "物流信息长时间未更新", cust: "黄俊豪", ch: "phone", priority: "high", status: "waiting", owner: "李娜", sla: "01:38:22", slaState: "warn" },
  { id: "T-20480", title: "发票抬头需要修改为公司", cust: "吴佳怡", ch: "online", priority: "low", status: "resolved", owner: "李娜", sla: "—", slaState: "done" },
  { id: "T-20479", title: "会员权益未到账，付费已扣款", cust: "郑浩然", ch: "email", priority: "urgent", status: "working", owner: "周磊", sla: "00:54:11", slaState: "warn" },
  { id: "T-20478", title: "咨询批量采购的价格政策", cust: "冯雅婷", ch: "online", priority: "medium", status: "closed", owner: "孙倩", sla: "—", slaState: "done" },
  { id: "T-20477", title: "下单后想取消订单", cust: "蒋雨泽", ch: "phone", priority: "low", status: "closed", owner: "李娜", sla: "—", slaState: "done" },
];
function avFor(name) { let h = 0; for (const c of name) h += c.charCodeAt(0); return AV[h % AV.length]; }

function slaClass(state) {
  return state === "bad" ? "delta-bad-up" : state === "warn" ? "" : "muted";
}
function slaColor(state) {
  return state === "bad" ? "var(--color-danger)" : state === "warn" ? "var(--color-warning)" : state === "ok" ? "var(--color-success)" : "var(--text-secondary)";
}

Object.assign(window, { Icon, Avatar, Tag, Channel, STATUS, PRIORITY, CHANNEL, TICKETS, AV, avFor, slaColor });
