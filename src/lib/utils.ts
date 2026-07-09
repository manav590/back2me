export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function inr(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}
