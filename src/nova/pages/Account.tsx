import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { IMG } from "../data/images";
import { EASE } from "../lib/motion";
import { cn } from "../lib/utils";
import { SmartImage } from "../components/ui/SmartImage";
import { Button } from "../components/ui/Button";
import { SectionLabel } from "../components/ui/Bits";
import { TextReveal } from "../components/ui/Reveal";

/** Deliberately small: one panel, one job, no dashboard furniture. */
export function Account() {
  const [mode, setMode] = useState<"signin" | "register">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "sent">("idle");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setError("");
    setStatus("loading");
    window.setTimeout(() => setStatus("sent"), 1100);
  };

  return (
    <div className="edge mx-auto grid max-w-edge gap-14 pb-24 pt-32 sm:pt-40 lg:grid-cols-2 lg:gap-24">
      <div>
        <SectionLabel index="Access">Account</SectionLabel>
        <h1 className="display display-md mt-8 max-w-[12ch]">
          <TextReveal immediate lines={["Your index,", "remembered."]} />
        </h1>
        <p className="mt-6 max-w-[44ch] text-[color:var(--nova-muted)] text-pretty">
          An account keeps orders, warranties and saved products together across devices. Your
          wishlist works perfectly well without one.
        </p>

        <div className="mt-10 flex gap-2">
          {(["signin", "register"] as const).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setMode(option);
                setStatus("idle");
                setError("");
              }}
              aria-pressed={mode === option}
              className={cn(
                "label border px-4 py-3 transition-colors duration-300",
                mode === option
                  ? "border-volt bg-volt text-ink"
                  : "border-[color:var(--nova-line-strong)] text-[color:var(--nova-muted)] hover:text-paper",
              )}>
              {option === "signin" ? "Sign in" : "Create account"}
            </button>
          ))}
        </div>

        {status === "sent" ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE.out }}
            className="mt-10 border border-[color:var(--nova-line-strong)] p-6">
            <span className="label text-volt">Check your inbox</span>
            <p className="mt-4 max-w-[38ch] text-[color:var(--nova-muted)] text-pretty">
              We've sent a sign-in link to <span className="text-paper">{email}</span>. This is a
              demonstration storefront, so no message actually leaves the browser.
            </p>
          </motion.div>
        ) : (
          <form noValidate onSubmit={submit} className="mt-10 max-w-md">
            <label htmlFor="account-email" className="label text-[color:var(--nova-muted)]">
              Email
            </label>
            <input
              id="account-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              placeholder="you@example.com"
              aria-invalid={Boolean(error)}
              className="mt-3 h-12 w-full border-b border-[color:var(--nova-line-strong)] bg-transparent font-display text-lg tracking-tighter2 placeholder:text-smoke-600 focus:border-paper focus-visible:outline-none"
            />

            <label htmlFor="account-password" className="label mt-8 block text-[color:var(--nova-muted)]">
              Password
            </label>
            <input
              id="account-password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="At least 8 characters"
              className="mt-3 h-12 w-full border-b border-[color:var(--nova-line-strong)] bg-transparent font-display text-lg tracking-tighter2 placeholder:text-smoke-600 focus:border-paper focus-visible:outline-none"
            />

            {error && (
              <p role="alert" className="meta mt-4 text-volt">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="mt-8" full loading={status === "loading"}>
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>

            <p className="meta mt-6 text-[color:var(--nova-muted)]">
              By continuing you agree to the house terms. We never sell data — there isn't a
              business in it.
            </p>
          </form>
        )}
      </div>

      <div className="relative hidden lg:block">
        <div className="sticky top-32 aspect-[4/5] w-full overflow-hidden bg-ink-soft">
          <SmartImage
            src={IMG.flatlayApple}
            alt=""
            sizes="46vw"
            wrapperClassName="h-full w-full"
            className="opacity-80"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink-deep/80 to-transparent" />
          <p className="serif-accent absolute bottom-8 left-8 right-8 text-2xl text-paper">
            “Everything we sell, we own.”
          </p>
        </div>
      </div>
    </div>
  );
}
