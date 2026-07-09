import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { Badge, Button, GlassCard } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { adminUsers, type AdminUser } from "../../data/mock";

const planTone: Record<string, "mist" | "signal" | "beacon"> = { Free: "mist", Plus: "signal", Family: "beacon" };

export default function AdminUsers() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<AdminUser | null>(null);

  const visible = adminUsers.filter(
    (u) => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        eyebrow="Users"
        title={`${adminUsers.length.toLocaleString()} accounts`}
        sub="Search, inspect and manage every registered owner."
        action={
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or email…"
              className="h-10 w-full rounded-full border border-paper/8 bg-ink-1 pl-9 pr-4 text-[13px] text-paper placeholder:text-mist/60 focus:border-signal/50 focus:outline-none"
            />
          </div>
        }
      />

      <Reveal>
        <GlassCard className="overflow-x-auto p-0">
          <table className="w-full text-left text-[13px]">
            <thead>
              <tr className="border-b border-paper/8 font-mono text-[10px] uppercase tracking-[0.12em] text-mist">
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium">Plan</th>
                <th className="px-6 py-3 font-medium">Items</th>
                <th className="px-6 py-3 font-medium">Joined</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((u) => (
                <tr key={u.id} onClick={() => setSelected(u)} className="cursor-pointer border-b border-paper/8 last:border-0 hover:bg-ink-2/40">
                  <td className="px-6 py-3.5">
                    <p className="font-medium text-paper">{u.name}</p>
                    <p className="text-[12px] text-mist">{u.email}</p>
                  </td>
                  <td className="px-6 py-3.5"><Badge tone={planTone[u.plan]}>{u.plan}</Badge></td>
                  <td className="px-6 py-3.5 font-mono text-mist">{u.itemCount}</td>
                  <td className="px-6 py-3.5 text-mist">{u.joined}</td>
                  <td className="px-6 py-3.5"><Badge tone={u.status === "active" ? "verify" : "alert"}>{u.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </Reveal>

      {/* Detail drawer */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-ink-0/70 backdrop-blur-sm" onClick={() => setSelected(null)} />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-sm border-l border-paper/8 bg-ink-1 p-6"
              role="dialog" aria-label="User details"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mist">User · {selected.id}</p>
                <button onClick={() => setSelected(null)} aria-label="Close" className="rounded-full p-2 text-mist hover:text-paper"><X size={18} /></button>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-signal/15 font-mono text-lg text-signal">
                  {selected.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <div>
                  <p className="display text-xl">{selected.name}</p>
                  <p className="text-[13px] text-mist">{selected.email}</p>
                </div>
              </div>
              <div className="mt-6 space-y-2 font-mono text-[11px] uppercase tracking-[0.12em]">
                <div className="flex justify-between border-b border-paper/8 pb-2 text-mist"><span>Plan</span><span className="text-paper">{selected.plan}</span></div>
                <div className="flex justify-between border-b border-paper/8 pb-2 text-mist"><span>Items protected</span><span className="text-paper">{selected.itemCount}</span></div>
                <div className="flex justify-between border-b border-paper/8 pb-2 text-mist"><span>Joined</span><span className="text-paper">{selected.joined}</span></div>
                <div className="flex justify-between text-mist"><span>Status</span><span className={selected.status === "active" ? "text-verify" : "text-alert"}>{selected.status}</span></div>
              </div>
              <div className="mt-8 flex flex-col gap-2">
                <Button variant="secondary" size="sm">Email user</Button>
                <Button variant="secondary" size="sm">View items</Button>
                <Button variant="danger" size="sm">{selected.status === "active" ? "Suspend account" : "Reinstate account"}</Button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
