import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { useCartDetail, useStore } from "../store/store";
import { cn, formatPrice, pad } from "../lib/utils";
import { EASE } from "../lib/motion";
import { SmartImage } from "../components/ui/SmartImage";
import { Button } from "../components/ui/Button";
import { QuantityStepper, SectionLabel } from "../components/ui/Bits";
import { EmptyCart } from "../components/ui/States";

const STEPS = ["Bag", "Information", "Shipping", "Payment", "Confirmation"] as const;
type StepIndex = 0 | 1 | 2 | 3 | 4;

const SHIPPING_METHODS = [
  { id: "standard", name: "Standard", detail: "3–5 working days", price: 0 },
  { id: "express", name: "Express", detail: "Next working day, tracked", price: 25 },
  { id: "courier", name: "Same-day courier", detail: "Selected cities, before 18:00", price: 60 },
];

/* --------------------------------- fields --------------------------------- */

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
  className,
  inputMode,
  maxLength,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  className?: string;
  inputMode?: "text" | "numeric" | "email" | "tel";
  maxLength?: number;
}) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={id} className="label text-[color:var(--nova-muted)]">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        inputMode={inputMode}
        maxLength={maxLength}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-3 h-12 w-full border-b bg-transparent font-display text-lg tracking-tighter2 placeholder:text-smoke-600 focus-visible:outline-none",
          error ? "border-volt" : "border-[color:var(--nova-line-strong)] focus:border-paper",
        )}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="meta mt-2 text-volt">
          {error}
        </p>
      )}
    </div>
  );
}

function StepFrame({ children, id }: { children: ReactNode; id: string }) {
  return (
    <motion.div
      key={id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: EASE.out }}>
      {children}
    </motion.div>
  );
}

/* -------------------------------- checkout -------------------------------- */

export function Checkout() {
  const lines = useCartDetail();
  const { subtotal, setQuantity, removeLine, clearCart } = useStore();
  const navigate = useNavigate();

  const [step, setStep] = useState<StepIndex>(0);
  const [shipping, setShipping] = useState(SHIPPING_METHODS[0].id);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderRef] = useState(() => `NV-${Math.floor(100000 + Math.random() * 899999)}`);
  const [submitting, setSubmitting] = useState(false);

  const [info, setInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postcode: "",
    country: "",
    phone: "",
  });
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "", name: "" });

  const shippingCost = SHIPPING_METHODS.find((m) => m.id === shipping)?.price ?? 0;
  const tax = useMemo(() => Math.round(subtotal * 0.05), [subtotal]);
  const total = subtotal + shippingCost + tax;

  const set = (key: keyof typeof info) => (value: string) => {
    setInfo((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validateInfo = () => {
    const next: Record<string, string> = {};
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(info.email)) next.email = "Enter a valid email address";
    if (info.firstName.trim().length < 2) next.firstName = "Required";
    if (info.lastName.trim().length < 2) next.lastName = "Required";
    if (info.address.trim().length < 4) next.address = "Enter a street address";
    if (info.city.trim().length < 2) next.city = "Required";
    if (info.postcode.trim().length < 3) next.postcode = "Required";
    if (info.country.trim().length < 2) next.country = "Required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateCard = () => {
    const next: Record<string, string> = {};
    const digits = card.number.replace(/\s/g, "");
    if (digits.length < 15) next.number = "Card number looks incomplete";
    if (!/^\d{2}\s?\/\s?\d{2}$/.test(card.expiry)) next.expiry = "Use MM/YY";
    if (card.cvc.length < 3) next.cvc = "3 digits";
    if (card.name.trim().length < 3) next.name = "Name on card";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submitPayment = (event: FormEvent) => {
    event.preventDefault();
    if (!validateCard()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setStep(4);
      clearCart();
    }, 1400);
  };

  if (lines.length === 0 && step !== 4) {
    return (
      <div className="edge mx-auto max-w-edge pt-32">
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="edge mx-auto max-w-edge pb-24 pt-32 sm:pt-40">
      <SectionLabel index={pad(step + 1)}>Checkout</SectionLabel>

      {/* progress */}
      <ol className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-b border-[color:var(--nova-line)] pb-5">
        {STEPS.map((name, i) => (
          <li key={name} className="flex items-center gap-2">
            <span
              className={cn(
                "label transition-colors duration-500",
                i === step ? "text-volt" : i < step ? "text-paper" : "text-smoke-600",
              )}>
              {pad(i + 1)} {name}
            </span>
            {i < step && <Check className="h-3 w-3 text-volt" strokeWidth={2} />}
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
        {/* steps */}
        <div className="min-h-[24rem]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <StepFrame id="bag">
                <h1 className="display display-sm">Your bag</h1>
                <ul className="mt-8">
                  {lines.map(({ line, product }) => (
                    <li
                      key={line.key}
                      className="flex gap-5 border-t border-[color:var(--nova-line)] py-6">
                      <SmartImage
                        src={product.images[0]}
                        alt={product.name}
                        width={480}
                        sizes="96px"
                        wrapperClassName="h-28 w-24 shrink-0 bg-ink-soft"
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="label text-[color:var(--nova-muted)]">{product.brand}</p>
                            <Link
                              to={`/product/${product.slug}`}
                              className="mt-1.5 block truncate font-display text-base tracking-tighter2 hover:text-volt">
                              {product.name}
                            </Link>
                            <p className="meta mt-1 text-[color:var(--nova-muted)]">
                              {line.color} · {line.variant}
                            </p>
                          </div>
                          <span className="meta tabular-nums">
                            {formatPrice(line.unitPrice * line.quantity)}
                          </span>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <QuantityStepper
                            value={line.quantity}
                            onChange={(n) => setQuantity(line.key, n)}
                            className="h-9"
                          />
                          <button
                            type="button"
                            onClick={() => removeLine(line.key)}
                            className="label text-[color:var(--nova-muted)] transition-colors hover:text-volt">
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <Button size="lg" className="mt-10" arrow onClick={() => setStep(1)}>
                  Continue to information
                </Button>
              </StepFrame>
            )}

            {step === 1 && (
              <StepFrame id="info">
                <h1 className="display display-sm">Where is it going?</h1>
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validateInfo()) setStep(2);
                  }}
                  className="mt-10 grid gap-8 sm:grid-cols-2">
                  <Field
                    id="email"
                    label="Email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={info.email}
                    onChange={set("email")}
                    error={errors.email}
                    className="sm:col-span-2"
                  />
                  <Field id="firstName" label="First name" autoComplete="given-name" value={info.firstName} onChange={set("firstName")} error={errors.firstName} />
                  <Field id="lastName" label="Last name" autoComplete="family-name" value={info.lastName} onChange={set("lastName")} error={errors.lastName} />
                  <Field id="address" label="Address" autoComplete="street-address" value={info.address} onChange={set("address")} error={errors.address} className="sm:col-span-2" />
                  <Field id="city" label="City" autoComplete="address-level2" value={info.city} onChange={set("city")} error={errors.city} />
                  <Field id="postcode" label="Postcode" autoComplete="postal-code" value={info.postcode} onChange={set("postcode")} error={errors.postcode} />
                  <Field id="country" label="Country" autoComplete="country-name" value={info.country} onChange={set("country")} error={errors.country} />
                  <Field id="phone" label="Phone (optional)" type="tel" inputMode="tel" autoComplete="tel" value={info.phone} onChange={set("phone")} />

                  <div className="flex flex-wrap gap-3 sm:col-span-2">
                    <Button type="submit" size="lg" arrow>
                      Continue to shipping
                    </Button>
                    <Button type="button" size="lg" variant="ghost" onClick={() => setStep(0)}>
                      Back to bag
                    </Button>
                  </div>
                </form>
              </StepFrame>
            )}

            {step === 2 && (
              <StepFrame id="shipping">
                <h1 className="display display-sm">How fast?</h1>
                <fieldset className="mt-10">
                  <legend className="sr-only">Shipping method</legend>
                  <div className="space-y-3">
                    {SHIPPING_METHODS.map((method) => (
                      <label
                        key={method.id}
                        className={cn(
                          "flex cursor-pointer items-center justify-between border p-5 transition-colors duration-300",
                          shipping === method.id
                            ? "border-volt"
                            : "border-[color:var(--nova-line-strong)] hover:border-paper/50",
                        )}>
                        <span className="flex items-center gap-4">
                          <input
                            type="radio"
                            name="shipping"
                            value={method.id}
                            checked={shipping === method.id}
                            onChange={() => setShipping(method.id)}
                            className="peer sr-only"
                          />
                          <span
                            className={cn(
                              "h-3 w-3 rounded-full border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-volt",
                              shipping === method.id
                                ? "border-volt bg-volt"
                                : "border-[color:var(--nova-line-strong)]",
                            )}
                          />
                          <span>
                            <span className="block font-display text-lg tracking-tighter2">
                              {method.name}
                            </span>
                            <span className="meta mt-1 block text-[color:var(--nova-muted)]">
                              {method.detail}
                            </span>
                          </span>
                        </span>
                        <span className="meta tabular-nums">
                          {method.price === 0 ? "Free" : formatPrice(method.price)}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Button size="lg" arrow onClick={() => setStep(3)}>
                    Continue to payment
                  </Button>
                  <Button size="lg" variant="ghost" onClick={() => setStep(1)}>
                    Back
                  </Button>
                </div>
              </StepFrame>
            )}

            {step === 3 && (
              <StepFrame id="payment">
                <h1 className="display display-sm">Payment</h1>
                <p className="meta mt-4 flex items-center gap-2 text-[color:var(--nova-muted)]">
                  <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Demonstration checkout — no card is charged and nothing is transmitted.
                </p>

                <form noValidate onSubmit={submitPayment} className="mt-10 grid gap-8 sm:grid-cols-2">
                  <Field
                    id="cardNumber"
                    label="Card number"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    maxLength={19}
                    value={card.number}
                    onChange={(v) =>
                      setCard((c) => ({
                        ...c,
                        number: v
                          .replace(/\D/g, "")
                          .slice(0, 16)
                          .replace(/(.{4})/g, "$1 ")
                          .trim(),
                      }))
                    }
                    error={errors.number}
                    className="sm:col-span-2"
                  />
                  <Field
                    id="expiry"
                    label="Expiry"
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="cc-exp"
                    maxLength={5}
                    value={card.expiry}
                    onChange={(v) =>
                      setCard((c) => ({
                        ...c,
                        expiry: v
                          .replace(/\D/g, "")
                          .slice(0, 4)
                          .replace(/(\d{2})(\d{1,2})/, "$1/$2"),
                      }))
                    }
                    error={errors.expiry}
                  />
                  <Field
                    id="cvc"
                    label="CVC"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    maxLength={4}
                    value={card.cvc}
                    onChange={(v) => setCard((c) => ({ ...c, cvc: v.replace(/\D/g, "") }))}
                    error={errors.cvc}
                  />
                  <Field
                    id="cardName"
                    label="Name on card"
                    autoComplete="cc-name"
                    value={card.name}
                    onChange={(v) => setCard((c) => ({ ...c, name: v }))}
                    error={errors.name}
                    className="sm:col-span-2"
                  />

                  <div className="flex flex-wrap gap-3 sm:col-span-2">
                    <Button type="submit" size="lg" loading={submitting}>
                      {submitting ? "Authorising" : `Pay ${formatPrice(total)}`}
                    </Button>
                    <Button type="button" size="lg" variant="ghost" onClick={() => setStep(2)}>
                      Back
                    </Button>
                  </div>
                </form>
              </StepFrame>
            )}

            {step === 4 && (
              <StepFrame id="done">
                <motion.span
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="grid h-14 w-14 place-items-center border border-volt text-volt">
                  <Check className="h-6 w-6" strokeWidth={1.5} />
                </motion.span>

                <h1 className="display display-md mt-8 max-w-[14ch]">Order confirmed.</h1>
                <p className="mt-6 max-w-[46ch] text-[color:var(--nova-muted)] text-pretty">
                  A receipt is on its way to {info.email || "your inbox"}. You'll get tracking the
                  moment it leaves the warehouse.
                </p>

                <dl className="mt-10 grid max-w-md grid-cols-2 gap-y-5 border-t border-[color:var(--nova-line)] pt-8">
                  <dt className="label text-[color:var(--nova-muted)]">Order</dt>
                  <dd className="meta text-right">{orderRef}</dd>
                  <dt className="label text-[color:var(--nova-muted)]">Total</dt>
                  <dd className="meta text-right tabular-nums">{formatPrice(total)}</dd>
                  <dt className="label text-[color:var(--nova-muted)]">Method</dt>
                  <dd className="meta text-right">
                    {SHIPPING_METHODS.find((m) => m.id === shipping)?.name}
                  </dd>
                </dl>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Button size="lg" arrow onClick={() => navigate("/shop")}>
                    Keep exploring
                  </Button>
                </div>
              </StepFrame>
            )}
          </AnimatePresence>
        </div>

        {/* summary */}
        {step !== 4 && (
          <aside aria-label="Order summary" className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-[color:var(--nova-line)] p-6 sm:p-8">
              <div className="flex items-baseline justify-between">
                <span className="label text-[color:var(--nova-muted)]">Summary</span>
                <span className="meta text-[color:var(--nova-muted)]">
                  {pad(lines.reduce((n, l) => n + l.line.quantity, 0))} items
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {lines.map(({ line, product }) => (
                  <li key={line.key} className="flex items-center gap-3">
                    <SmartImage
                      src={product.images[0]}
                      alt=""
                      width={480}
                      sizes="48px"
                      wrapperClassName="h-12 w-12 shrink-0 bg-ink-soft"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm">{product.name}</span>
                      <span className="meta block text-[color:var(--nova-muted)]">
                        ×{line.quantity} · {line.variant}
                      </span>
                    </span>
                    <span className="meta tabular-nums">
                      {formatPrice(line.unitPrice * line.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-8 space-y-3 border-t border-[color:var(--nova-line)] pt-6">
                <div className="flex justify-between">
                  <dt className="meta text-[color:var(--nova-muted)]">Subtotal</dt>
                  <dd className="meta tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="meta text-[color:var(--nova-muted)]">Shipping</dt>
                  <dd className="meta tabular-nums">
                    {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="meta text-[color:var(--nova-muted)]">Estimated tax</dt>
                  <dd className="meta tabular-nums">{formatPrice(tax)}</dd>
                </div>
              </dl>

              <div className="mt-6 flex items-end justify-between border-t border-[color:var(--nova-line)] pt-6">
                <span className="label text-[color:var(--nova-muted)]">Total</span>
                <motion.span
                  key={total}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE.out }}
                  className="display text-3xl tabular-nums">
                  {formatPrice(total)}
                </motion.span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
