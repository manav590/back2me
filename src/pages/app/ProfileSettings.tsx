import { useState } from "react";
import { Bell, Lock, Mail, MapPin, Shield, Smartphone } from "lucide-react";
import { Badge, Button, GlassCard, Input, Toggle } from "../../components/ui";
import PageHeader from "../../components/app/PageHeader";
import { Reveal } from "../../components/motion";
import { items, orders } from "../../data/mock";

export function Profile() {
  const [showName, setShowName] = useState(true);
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Profile" title="Your account" sub="This is the identity behind your stickers. Finders only ever see what you allow." />

      <div className="grid gap-4">
        <Reveal>
          <GlassCard className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-signal/15 font-mono text-2xl font-medium text-signal">AD</span>
            <div className="flex-1">
              <p className="display text-2xl">Ana Deshmukh</p>
              <p className="text-sm text-mist">ana@example.com · Golaghat, Assam</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Badge tone="signal">Plus plan</Badge>
                <Badge tone="mist">{items.length} items</Badge>
                <Badge tone="mist">{orders.length} orders</Badge>
              </div>
            </div>
            <Button variant="secondary">Edit</Button>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.05}>
          <GlassCard>
            <p className="mb-4 font-medium">Details</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="First name" defaultValue="Ana" />
              <Input label="Last name" defaultValue="Deshmukh" />
              <Input label="Email" defaultValue="ana@example.com" />
              <Input label="Phone" defaultValue="+91 •••• ••7845" />
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Show first name to finders</p>
                <p className="text-[13px] text-mist">When on, a finder sees "Ana's laptop" instead of "someone's laptop".</p>
              </div>
              <Toggle checked={showName} onChange={setShowName} label="Show first name" />
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}

function Row({ icon: Icon, title, desc, children }: { icon: typeof Bell; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-2 text-mist"><Icon size={16} strokeWidth={1.7} /></span>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-[13px] text-mist">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Settings() {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);
  const [precise, setPrecise] = useState(true);
  const [twoFa, setTwoFa] = useState(false);

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="Settings" title="Preferences" sub="Control how you're alerted, what finders can share, and how your account is secured." />

      <div className="space-y-4">
        <Reveal>
          <GlassCard>
            <p className="font-medium">Notifications</p>
            <p className="text-[13px] text-mist">How we reach you the moment a sticker is scanned.</p>
            <div className="mt-2 divide-y divide-paper/8">
              <Row icon={Smartphone} title="Push notifications" desc="Instant alerts on your phone"><Toggle checked={push} onChange={setPush} label="Push" /></Row>
              <Row icon={Mail} title="Email alerts" desc="A copy of every scan to your inbox"><Toggle checked={email} onChange={setEmail} label="Email" /></Row>
              <Row icon={Bell} title="SMS alerts" desc="Text messages for lost-mode items"><Toggle checked={sms} onChange={setSms} label="SMS" /></Row>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.05}>
          <GlassCard>
            <p className="font-medium">Privacy</p>
            <p className="text-[13px] text-mist">You decide what a finder is able to do.</p>
            <div className="mt-2 divide-y divide-paper/8">
              <Row icon={MapPin} title="Allow precise location" desc="Let finders share an exact pin, not just an area"><Toggle checked={precise} onChange={setPrecise} label="Precise location" /></Row>
              <Row icon={Shield} title="Relay-only contact" desc="Always on — numbers and emails are never exchanged"><Badge tone="verify">Enforced</Badge></Row>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard>
            <p className="font-medium">Security</p>
            <p className="text-[13px] text-mist">Keep your account yours.</p>
            <div className="mt-2 divide-y divide-paper/8">
              <Row icon={Lock} title="Two-factor authentication" desc="A code at sign-in, in addition to email"><Toggle checked={twoFa} onChange={setTwoFa} label="2FA" /></Row>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-paper/8 pt-4">
              <Button variant="secondary" size="sm">Change email</Button>
              <Button variant="danger" size="sm">Delete account</Button>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
