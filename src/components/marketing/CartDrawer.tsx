import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, cartProducts, cartTotal } from "../../store/cart";
import { collections } from "../../data/mock";
import { Button, EmptyState, StickerVisual } from "../ui";
import { inr } from "../../lib/utils";

export default function CartDrawer() {
  const { lines, open, setOpen, setQty, remove } = useCart();
  const entries = cartProducts(lines);
  const total = cartTotal(lines);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink-0/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="fixed bottom-0 right-0 top-0 z-[70] flex w-full max-w-md flex-col border-l border-paper/8 bg-ink-1"
            role="dialog"
            aria-label="Shopping cart"
          >
            <div className="flex items-center justify-between border-b border-paper/8 px-6 py-4">
              <p className="display text-xl">Your cart</p>
              <button onClick={() => setOpen(false)} aria-label="Close cart" className="rounded-full p-2 text-mist hover:text-paper">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {entries.length === 0 ? (
                <EmptyState
                  glyph={<ShoppingBag size={28} strokeWidth={1.4} />}
                  title="Your cart is empty"
                  hint="Every unprotected item is one distracted morning from gone."
                />
              ) : (
                <ul className="space-y-4">
                  {entries.map(({ product, qty }) => {
                    const tint = collections.find((c) => c.slug === product.collection)?.tint ?? "#7C8CFF";
                    return (
                      <li key={product.slug} className="flex gap-4 rounded-2xl border border-paper/8 bg-ink-2/50 p-3">
                        <StickerVisual seed={product.slug} tint={tint} className="w-20 shrink-0" />
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-medium">{product.name}</p>
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-mist">{product.count} stickers</p>
                            </div>
                            <button onClick={() => remove(product.slug)} aria-label={`Remove ${product.name}`} className="p-1 text-mist hover:text-alert">
                              <Trash2 size={15} />
                            </button>
                          </div>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2 rounded-full border border-paper/10 px-1 py-0.5">
                              <button onClick={() => setQty(product.slug, qty - 1)} aria-label="Decrease quantity" className="rounded-full p-1 text-mist hover:text-paper">
                                <Minus size={13} />
                              </button>
                              <span className="w-4 text-center font-mono text-xs">{qty}</span>
                              <button onClick={() => setQty(product.slug, qty + 1)} aria-label="Increase quantity" className="rounded-full p-1 text-mist hover:text-paper">
                                <Plus size={13} />
                              </button>
                            </div>
                            <p className="text-sm font-medium">{inr(product.price * qty)}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {entries.length > 0 && (
              <div className="border-t border-paper/8 px-6 py-5">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-mist">Subtotal</span>
                  <span className="display text-xl">{inr(total)}</span>
                </div>
                <p className="mb-4 text-xs text-mist">Free shipping · activation included</p>
                <Link to="/checkout" onClick={() => setOpen(false)}>
                  <Button className="w-full" size="lg">Checkout</Button>
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
