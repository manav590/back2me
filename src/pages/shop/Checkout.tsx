import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, Lock, MapPin, ShoppingBag, User } from "lucide-react";
import { Button, Eyebrow, GlassCard, Input, StickerVisual, EmptyState } from "../../components/ui";
import { Reveal } from "../../components/motion";
import { cartProducts, cartTotal, useCart } from "../../store/cart";
import { collections } from "../../data/mock";
import { inr } from "../../lib/utils";

export default function Checkout() {
  const navigate = useNavigate();
  const { lines, clear } = useCart();
  const entries = cartProducts(lines);
  const subtotal = cartTotal(lines);
  const [placing, setPlacing] = useState(false);

  const placeOrder = () => {
    setPlacing(true);
    const orderId = `#${1044 + Math.floor(Math.random() * 400)}`;
    setTimeout(() => {
      clear();
      navigate("/checkout/success", { state: { orderId, total: subtotal } });
    }, 900);
  };

  if (entries.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-6 pt-40 pb-20">
        <GlassCard>
          <EmptyState
            glyph={<ShoppingBag size={30} strokeWidth={1.4} />}
            title="Your cart is empty"
            hint="Every unprotected item is one distracted morning from gone."
          />
          <div className="pb-4 text-center">
            <Link to="/shop"><Button>Browse sticker packs</Button></Link>
          </div>
        </GlassCard>
      </div>
    );
  }

  const sections = [
    {
      icon: User,
      n: "01",
      title: "Contact",
      fields: (
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="Full name" placeholder="Ana Deshmukh" autoComplete="name" />
          <Input label="Email" type="email" placeholder="ana@example.com" autoComplete="email" />
        </div>
      ),
    },
    {
      icon: MapPin,
      n: "02",
      title: "Shipping",
      fields: (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><Input label="Address" placeholder="House, street, area" autoComplete="street-address" /></div>
          <Input label="City" placeholder="Golaghat" autoComplete="address-level2" />
          <Input label="PIN code" placeholder="785621" inputMode="numeric" autoComplete="postal-code" />
        </div>
      ),
    },
    {
      icon: CreditCard,
      n: "03",
      title: "Payment",
      fields: (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><Input label="Card number" placeholder="4242 4242 4242 4242" inputMode="numeric" /></div>
          <Input label="Expiry" placeholder="MM / YY" inputMode="numeric" />
          <Input label="CVC" placeholder="123" inputMode="numeric" />
          <p className="flex items-center gap-2 text-[12px] text-mist sm:col-span-2">
            <Lock size={12} /> Demo checkout — no card is charged, no data leaves your browser.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 pt-32 pb-10">
      <Reveal>
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-paper">
          <ArrowLeft size={15} /> Keep shopping
        </Link>
        <h1 className="display mt-4 text-4xl sm:text-5xl">Checkout</h1>
        <p className="mt-2 text-sm text-mist">Guest-friendly. You'll create an account after — that's when stickers activate.</p>
      </Reveal>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        {/* Form sections */}
        <div className="space-y-4">
          {sections.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <GlassCard className="p-6 sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-signal/12 text-signal">
                    <s.icon size={16} strokeWidth={1.7} />
                  </span>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-mist">{s.n}</p>
                  <p className="font-medium">{s.title}</p>
                </div>
                {s.fields}
              </GlassCard>
            </Reveal>
          ))}
        </div>

        {/* Summary rail */}
        <Reveal delay={0.15}>
          <GlassCard className="sticky top-24 p-6">
            <Eyebrow>Order summary</Eyebrow>
            <ul className="mt-5 space-y-4">
              {entries.map(({ product, qty }) => {
                const tint = collections.find((c) => c.slug === product.collection)?.tint ?? "#7C8CFF";
                return (
                  <li key={product.slug} className="flex items-center gap-3">
                    <StickerVisual seed={product.slug} tint={tint} className="w-12 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{product.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">×{qty}</p>
                    </div>
                    <p className="text-sm">{inr(product.price * qty)}</p>
                  </li>
                );
              })}
            </ul>
            <div className="mt-6 space-y-2 border-t border-paper/8 pt-4 text-sm">
              <div className="flex justify-between text-mist"><span>Subtotal</span><span className="text-paper">{inr(subtotal)}</span></div>
              <div className="flex justify-between text-mist"><span>Shipping</span><span className="text-verify">Free</span></div>
              <div className="flex justify-between text-mist"><span>Activation</span><span className="text-verify">Included</span></div>
              <div className="flex justify-between border-t border-paper/8 pt-3 text-base">
                <span className="font-medium">Total</span>
                <span className="display text-xl">{inr(subtotal)}</span>
              </div>
            </div>
            <Button size="lg" className="mt-6 w-full" onClick={placeOrder} disabled={placing}>
              {placing ? "Placing order…" : `Place order · ${inr(subtotal)}`}
            </Button>
            <p className="mt-3 text-center text-[11px] text-mist">30-day returns on unregistered packs</p>
          </GlassCard>
        </Reveal>
      </div>
    </div>
  );
}
