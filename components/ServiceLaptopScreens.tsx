import type { ReactNode } from "react";
import Icon from "./Icon";

// Fictional product demos, composed at the mockup's fixed 960 × 564 design size.
function Badge({ children, amber = false }: { children: ReactNode; amber?: boolean }) {
  return <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-medium ${amber ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}><span className={`h-1 w-1 rounded-full ${amber ? "bg-amber-500" : "bg-emerald-500"}`} />{children}</span>;
}

function Avatar({ initials, dark = false }: { initials: string; dark?: boolean }) {
  return <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${dark ? "bg-[#27382F] text-white" : "bg-orange-100 text-orange-800"}`}>{initials}</span>;
}

function DemoMap() {
  return (
    <div className="relative h-[195px] overflow-hidden bg-[#F0EEE8]">
      <svg viewBox="0 0 400 195" className="absolute inset-0 h-full w-full" fill="none">
        <path d="M0 0H400V195H0Z" fill="#ECEAE3" />
        <path d="M265 0H400V48L345 73H275Z M15 118H85V178H15Z" fill="#D2E4CC" />
        <path d="M0 40L400 130 M0 110L400 200 M70 0L25 195 M160 0L110 195 M255 0L200 195 M350 0L295 195" stroke="white" strokeWidth="12" />
        <path d="M0 20L400 105" stroke="#E6D4AD" strokeWidth="21" />
        <path d="M0 20L400 105" stroke="#FFF4D6" strokeWidth="15" />
        <path d="M210 0L160 195" stroke="#E6D4AD" strokeWidth="18" />
        <path d="M210 0L160 195" stroke="#FFF4D6" strokeWidth="12" />
        <g fill="#8D9489" fontSize="9" fontFamily="sans-serif"><text x="275" y="28">AYALA TRIANGLE</text><text x="275" y="40">GARDENS</text><text x="15" y="144">Legazpi Park</text><text x="245" y="170">SAN LORENZO</text><text x="33" y="75" transform="rotate(12 33 75)">Ayala Avenue</text></g>
      </svg>
      <span className="absolute left-[43%] top-[42%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-300/60 bg-orange-200/30" />
      <span className="absolute left-[43%] top-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF5E1A] p-2 text-white shadow-lg"><Icon icon="solar:map-point-bold" size={21} /></span>
      <span className="absolute left-[52%] top-[40%] rounded-lg bg-white px-2 py-1.5 text-[10px] font-bold shadow-sm">Bloom Dental ★ 4.9</span>
      <span className="absolute bottom-3 right-3 rounded-lg bg-white px-3 py-1.5 text-[10px] text-slate-500 shadow-sm">Makati · Map preview</span>
    </div>
  );
}

export function SeoLaptop() {
  return (
    <div className="h-full bg-white px-8 pt-5">
      <div className="flex items-center gap-5">
        <span className="text-[21px] font-semibold tracking-tight text-slate-700">Search<span className="text-orange-500">.</span></span>
        <div className="flex h-11 flex-1 items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-5 text-[13px] shadow-sm"><Icon icon="solar:magnifer-linear" size={17} />best dentist in makati open today<Icon icon="solar:microphone-3-linear" size={17} className="ml-auto text-slate-400" /></div>
        <Avatar initials="JD" />
      </div>
      <div className="mt-4 flex items-center gap-6 border-b border-slate-200 pb-3 pl-[99px] text-[11px] text-slate-500"><span className="font-semibold text-orange-600">All results</span><span>Maps</span><span>Images</span><span>Reviews</span><span className="ml-auto text-[9px] text-slate-400">Illustrative search results</span></div>
      <div className="mt-5 grid grid-cols-[1.15fr_1fr] gap-5">
        <div>
          <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-5">
            <p className="flex items-center gap-2 text-[13px] font-semibold"><Icon icon="solar:stars-bold" size={18} className="text-orange-500" />AI Overview</p>
            <p className="mt-3 text-[13px] leading-[1.7] text-slate-600"><b className="text-slate-900">Bloom Dental Studio</b> offers same-day cleanings and online booking in Makati. With a <b className="text-slate-900">4.9-star rating</b>, it is a local option for gentle, family-friendly dental care.</p>
            <div className="mt-4 flex gap-2">
              {["Clinic & services", "Prices & booking"].map((label) => <div key={label} className="flex-1 rounded-lg border border-orange-100 bg-white p-2.5"><p className="text-[10px] font-semibold">{label} ↗</p><p className="mt-1 text-[9px] text-slate-400">bloomdental.ph</p></div>)}
            </div>
          </div>
          <div className="mt-4 flex items-start gap-3 px-1">
            <img src="/images/bloom-dental-clinic.webp" alt="" width={84} height={72} className="h-[72px] w-[84px] rounded-xl object-cover" />
            <div><p className="text-[10px] text-slate-500">bloomdental.ph › appointments</p><p className="mt-1 text-[15px] font-medium text-blue-800">Bloom Dental · Care that feels personal</p><p className="mt-1 text-[11px] leading-relaxed text-slate-500">Cleanings, whitening & braces. View prices and reserve your visit online.</p></div>
          </div>
          <p className="mt-4 flex items-center gap-2 text-[10px] text-slate-400"><Icon icon="solar:verified-check-bold" size={14} className="text-emerald-500" />Structured data · Local listings · AI-ready content</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <DemoMap />
          <div className="flex items-center gap-3 border-b border-slate-100 p-3"><img src="/images/bloom-dental-clinic.webp" alt="" width={54} height={54} className="h-[54px] w-[54px] rounded-lg object-cover" /><div><p className="text-[13px] font-semibold">Bloom Dental Studio</p><p className="mt-0.5 text-[10px] text-amber-600">★★★★★ <span className="text-slate-500">4.9 (312)</span></p><p className="mt-0.5 text-[10px] text-emerald-600">Open · Online appointments</p></div><span className="ml-auto text-orange-500">↗</span></div>
          {[["Ayala Smile Clinic", "4.6", "158"], ["Legaspi Dental Care", "4.4", "97"]].map(([name, rating, count]) => <div key={name} className="flex items-center justify-between border-b border-slate-100 px-4 py-3"><div><p className="text-[12px] font-medium">{name}</p><p className="mt-0.5 text-[10px] text-slate-400">{rating} ★ ({count}) · Dental clinic</p></div><Icon icon="solar:map-point-linear" size={17} className="text-slate-400" /></div>)}
        </div>
      </div>
    </div>
  );
}

export function AgentsLaptop() {
  return (
    <div className="flex h-full bg-[#F6F7F9]">
      <aside className="flex w-[62px] shrink-0 flex-col items-center gap-6 bg-[#20212B] py-5 text-slate-400"><span className="rounded-xl bg-[#FF5E1A] p-2 text-white"><Icon icon="solar:bolt-bold" size={21} /></span>{["solar:widget-linear", "solar:chat-round-dots-linear", "solar:users-group-rounded-linear", "solar:calendar-linear", "solar:chart-linear"].map((icon, i) => <span key={icon} className={`rounded-lg p-2 ${i === 1 ? "bg-white/10 text-white" : ""}`}><Icon icon={icon} size={20} /></span>)}<span className="mt-auto"><Avatar initials="PF" /></span></aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-[59px] items-center justify-between border-b border-slate-200 bg-white px-6"><p className="text-[13px] font-bold">Pulse Fitness <span className="ml-3 font-normal text-slate-400">/ Inbox</span></p><div className="flex items-center gap-3"><span className="text-[9px] text-slate-400">Demo workspace</span><Badge>AI agent online</Badge></div></div>
        <div className="px-6 pt-4">
          <div className="flex items-end justify-between"><div><h3 className="text-[23px] font-bold tracking-tight">Every conversation. One inbox.</h3><p className="mt-1 text-[11px] text-slate-500">Your agent handles the follow-up. Your team stays in control.</p></div><span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-[10px]">Today ▾</span></div>
          <div className="mt-3 grid grid-cols-4 gap-3">{[["New leads", "48", "+18% this week"], ["Response time", "6s", "Across 3 channels"], ["Deposits collected", "₱24,500", "GCash · Maya"], ["Confirmed bookings", "31", "Synced to calendar"]].map(([label, value, detail]) => <div key={label} className="rounded-xl border border-slate-200/70 bg-white px-4 py-2"><p className="text-[10px] text-slate-500">{label}</p><p className="mt-1 text-[24px] font-bold tracking-tight">{value}</p><p className="mt-1 text-[9px] text-emerald-600">{detail}</p></div>)}</div>
          <div className="mt-3 grid grid-cols-[1fr_250px] overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-r border-slate-200">
              <div className="flex items-center gap-5 border-b border-slate-100 px-4 py-2 text-[10px]"><b className="text-orange-600">All conversations <span className="ml-1 rounded bg-orange-50 px-1">48</span></b><span className="text-slate-400">Needs attention · 3</span></div>
              {[["AS", "Andrea Santos", "Messenger", "Deposit received. See you tomorrow!", "2m", true], ["MV", "Marco Villanueva", "WhatsApp", "Your PT package is confirmed.", "8m", false], ["JL", "Jasmine Lim", "Instagram", "Can I move my trial to Friday?", "12m", false], ["PR", "Paolo Reyes", "Messenger", "Monthly membership details sent.", "18m", false]].map(([initials, name, channel, message, time, selected]) => <div key={String(name)} className={`flex items-center gap-3 border-b border-slate-100 px-4 py-2 ${selected ? "bg-orange-50/70" : ""}`}><Avatar initials={String(initials)} /><div className="min-w-0 flex-1"><div className="flex justify-between text-[11px]"><b>{name}</b><span className="text-[9px] text-slate-400">{time}</span></div><p className="mt-1 truncate text-[10px] text-slate-500">{message}</p><p className="mt-1 text-[9px] text-slate-400">{channel} · AI handled</p></div></div>)}
            </div>
            <div className="bg-[#FBFCFD] p-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Live activity</p><div className="mt-3 rounded-xl border border-emerald-100 bg-white p-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Icon icon="solar:check-circle-bold" size={23} /></span><h4 className="mt-3 text-[14px] font-bold">Booking secured</h4><p className="mt-1 text-[10px] text-slate-500">Andrea Santos · Trial class</p><p className="mt-3 text-[24px] font-bold">₱350 <span className="text-[10px] font-normal text-slate-400">via GCash</span></p><div className="mt-3 space-y-2 border-t border-slate-100 pt-3">{["Payment verified", "Tue 6:00 PM reserved", "Lead synced to Sheets"].map(label => <p key={label} className="flex items-center gap-2 text-[10px] text-slate-600"><Icon icon="solar:check-circle-bold" size={12} className="text-emerald-500" />{label}</p>)}</div></div><p className="mt-3 text-center text-[9px] text-slate-400">Agent → Payment → Calendar → CRM</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const reportRows = [
  { title: "Lead capture & AI agent", owner: "Sales", start: 0, length: 3, color: "#FF5E1A" },
  { title: "CRM & data consolidation", owner: "Operations", start: 2, length: 4, color: "#DA8B50" },
  { title: "Quote & invoice automation", owner: "Finance", start: 5, length: 4, color: "#4C7C72" },
  { title: "Reporting & team handover", owner: "All teams", start: 8, length: 4, color: "#364D47" },
];

export function ConsultingLaptop() {
  return (
    <div className="flex h-full flex-col bg-[#E8EAED]">
      <div className="flex h-11 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-5 text-[11px]"><Icon icon="solar:document-text-linear" size={17} className="text-orange-500" /><b>Northpoint · Digital roadmap.pdf</b><span className="ml-auto text-slate-400">6 / 15</span><span className="border-x border-slate-200 px-4 text-slate-500">100%</span><Icon icon="solar:file-download-linear" size={16} /></div>
      <div className="flex min-h-0 flex-1">
        <aside className="w-[124px] shrink-0 space-y-4 border-r border-slate-300/50 bg-[#F1F2F4] p-4">{[4, 5, 6].map((page) => <div key={page}><div className={`h-[108px] bg-white p-3 shadow-sm ${page === 6 ? "ring-2 ring-orange-400" : ""}`}><div className="mb-3 h-1.5 w-12 bg-slate-600" /><div className="space-y-1.5">{[100, 80, 90].map((width) => <div key={width} className="h-1 bg-slate-200" style={{width: `${width}%`}} />)}</div><div className="mt-3 flex h-8 items-end gap-1">{[45, 80, 65, 100, 85].map((height, i) => <div key={i} className={`flex-1 ${page === 6 ? "bg-orange-200" : "bg-slate-200"}`} style={{height: `${height}%`}} />)}</div></div><p className="mt-2 text-center text-[9px] text-slate-400">{page}</p></div>)}</aside>
        <div className="min-w-0 flex-1 px-6 py-4">
          <div className="h-full bg-white px-7 py-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3"><span className="text-[10px] font-bold tracking-[0.16em] text-orange-600">ALIPATO / ADVISORY</span><span className="text-[9px] text-slate-400">NORTHPOINT LOGISTICS · SAMPLE REPORT</span></div>
            <div className="mt-4 flex items-start justify-between"><div><p className="text-[10px] text-slate-400">06 / IMPLEMENTATION STRATEGY</p><h3 className="mt-1 text-[25px] font-bold tracking-tight">A clearer path to connected operations.</h3></div><span className="ml-4 rounded-full bg-orange-50 px-3 py-1 text-[9px] text-orange-600">12-week plan</span></div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">Connect your data first. Automate the handoffs. Give your team a single view of the business.</p>
            <div className="mt-4 grid grid-cols-3 gap-3">{[["Current maturity", "42 / 100", "Fragmented tools"], ["Target maturity", "78 / 100", "Connected workflows"], ["Projected time saved", "18 hrs / week", "Illustrative audit estimate"]].map(([label, value, detail]) => <div key={label} className="border-l-2 border-orange-300 bg-[#FAF8F4] px-3 py-2"><p className="text-[9px] text-slate-500">{label}</p><p className="mt-1 text-[18px] font-bold">{value}</p><p className="mt-0.5 text-[8px] text-slate-400">{detail}</p></div>)}</div>
            <div className="mt-4 grid grid-cols-[190px_1fr] items-center border-b border-slate-200 pb-2"><p className="text-[11px] font-semibold">Priority workstreams</p><div className="grid grid-cols-12 text-center text-[8px] text-slate-400">{Array.from({length:12},(_,i)=><span key={i}>W{i+1}</span>)}</div></div>
            {reportRows.map((row) => <div key={row.title} className="grid grid-cols-[190px_1fr] items-center border-b border-slate-100 py-2"><div><p className="text-[10px] font-medium">{row.title}</p><p className="text-[8px] text-slate-400">{row.owner}</p></div><div className="grid grid-cols-12 gap-0.5 bg-[linear-gradient(90deg,#f1f5f9_1px,transparent_1px)] bg-[size:8.333%_100%]"><div className="flex h-5 items-center justify-end rounded px-1" style={{gridColumn:`${row.start + 1} / span ${row.length}`,background:row.color}}><span className="h-1.5 w-1.5 rotate-45 bg-white/80" /></div></div></div>)}
            <div className="mt-3 flex items-center justify-between text-[9px] text-slate-400"><p>Discovery → Architecture → Build → Handover</p><p>Confidential · 06</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SoftwareLaptop() {
  return (
    <div className="flex h-full bg-[#F4F6F3]">
      <aside className="flex w-[166px] shrink-0 flex-col bg-[#20352D] px-4 py-5 text-white"><p className="flex items-center gap-2 whitespace-nowrap text-[13px] font-semibold"><Icon icon="solar:widget-bold" size={23} className="text-[#D9E8BB]" />Northpoint OS</p><p className="mt-2 text-[9px] text-white/40">BUSINESS WORKSPACE</p><div className="mt-6 space-y-2">{[["solar:chart-linear","Overview"],["solar:box-linear","Orders"],["solar:layers-linear","Inventory"],["solar:users-group-rounded-linear","Customers"],["solar:document-text-linear","Reports"],["solar:shield-check-linear","Team & access"]].map(([icon,label],i)=><div key={label} className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-[11px] ${i===1 ? "bg-[#D9E8BB] font-semibold text-[#20352D]" : "text-white/55"}`}><Icon icon={icon} size={16} />{label}{i===1 && <span className="ml-auto text-[9px]">24</span>}</div>)}</div><div className="mt-auto rounded-xl border border-white/10 p-3"><p className="flex items-center gap-2 text-[10px]"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />All systems connected</p><p className="mt-1 text-[9px] text-white/40">Inventory · Accounting · CRM</p></div></aside>
      <div className="min-w-0 flex-1">
        <div className="flex h-[54px] items-center justify-between border-b border-slate-200 bg-white px-6 text-[10px]"><span className="text-slate-400">Workspace / <b className="font-medium text-slate-700">Orders</b></span><div className="flex items-center gap-4"><span className="text-slate-400">⌕ Search orders, customers…</span><Avatar initials="MC" dark /></div></div>
        <div className="px-6 pt-4">
          <div className="flex items-center justify-between"><div><p className="text-[9px] text-slate-400">OPERATIONS / DEMO WORKSPACE</p><h3 className="mt-1 text-[24px] font-bold tracking-tight">Your operations, in sync.</h3></div><span className="rounded-lg bg-[#20352D] px-4 py-2.5 text-[11px] font-medium text-white">+ Create order</span></div>
          <div className="mt-4 grid grid-cols-3 gap-3">{[["Open orders", "24", "Ready for fulfillment",[25,45,35,65,55,80,95]],["Awaiting approval", "06", "2 need your attention",[65,50,60,40,55,30,25]],["Stock availability", "98%", "Across all branches",[40,55,50,70,65,85,90]]].map(([label,value,detail,bars])=><div key={String(label)} className="rounded-xl border border-slate-200 bg-white p-3"><p className="text-[10px] text-slate-500">{label}</p><div className="mt-1 flex items-end justify-between"><p className="text-[26px] font-bold">{value}</p><div className="flex h-7 items-end gap-1">{(bars as number[]).map((height,i)=><span key={i} className="w-1.5 rounded-t-sm bg-[#A9BD97]" style={{height:`${height}%`}} />)}</div></div><p className="mt-1 text-[9px] text-slate-400">{detail}</p></div>)}</div>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-5 border-b border-slate-200 px-4 py-3 text-[10px]"><b className="text-[#20352D]">All orders <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5">24</span></b><span className="text-slate-400">Pending approval</span><span className="text-slate-400">Completed</span><span className="ml-auto rounded border border-slate-200 px-2 py-1">All branches ▾</span></div>
            <div className="grid grid-cols-[1fr_1.3fr_.6fr_1.35fr_.5fr] gap-2 bg-slate-50 px-4 py-2 text-[9px] text-slate-400"><span>Order ID</span><span>Destination</span><span>Items</span><span>Status</span><span>Owner</span></div>
            {[["1042","Makati branch","24","Ready to dispatch","AS"],["1043","Pasig branch","18","Awaiting approval","MC"],["1044","Quezon City","32","Packing","JL"],["1045","Makati branch","12","Ready to dispatch","AS"]].map(([id,branch,items,status,owner])=><div key={id} className="grid grid-cols-[1fr_1.3fr_.6fr_1.35fr_.5fr] items-center gap-2 border-t border-slate-100 px-4 py-2.5 text-[10px]"><b className="font-medium">ORD-{id}</b><span className="text-slate-500">{branch}</span><span className="text-slate-500">{items}</span><span><Badge amber={status !== "Ready to dispatch"}>{status}</Badge></span><Avatar initials={owner} dark /></div>)}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[9px] text-slate-500"><Icon icon="solar:shield-check-linear" size={14} className="text-[#4C7C72]" /><span>Activity log</span><span className="text-slate-300">/</span><span>Maria approved ORD-1042 · Inventory updated automatically</span><span className="ml-auto text-slate-400">2 minutes ago</span></div>
        </div>
      </div>
    </div>
  );
}
