"use client";

import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import {
  CATALYST_PLATFORM_URL,
  completeSignup,
  getAttribution,
  isValidMobile,
  requestOtp,
  track,
  verifyOtp,
  type AccountStatus,
} from "@/lib/registration";
import { TimerTab } from "@/components/hero/Countdown";

type Step = "mobile" | "otp" | "name" | "done";

const RESEND_SECONDS = 30;
const OTP_LENGTH = 6;
const STEP_INDEX: Record<Step, number> = { mobile: 0, otp: 1, name: 2, done: 3 };

/**
 * Masterclass registration card, styled like the Catalyst site's
 * "Sign Up / Sign In" form. Runs the PRD's simplified flow:
 *   mobile number → OTP → name (new users only) → done
 * Existing users get the PRD's "already registered" / "almost there" copy.
 */
export function RegistrationForm({
  slug,
  closesAt,
}: {
  slug: string;
  /** ISO time registrations close; shown as a countdown tab on the button. */
  closesAt: string;
}) {
  const [step, setStep] = useState<Step>("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<AccountStatus>("new");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus the active field whenever the step changes (not on first load).
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    inputRef.current?.focus();
  }, [step]);

  // Resend countdown
  useEffect(() => {
    if (resendIn <= 0) return;
    const id = window.setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [resendIn]);

  async function run(action: () => Promise<void>) {
    setError(null);
    setBusy(true);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function goTo(next: Step) {
    setError(null);
    setStep(next);
  }

  function onMobileSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidMobile(mobile)) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }
    track("masterclass_register_click", { masterclass: slug });
    void run(async () => {
      await requestOtp(mobile, getAttribution(slug));
      track("masterclass_otp_sent", { masterclass: slug });
      setOtp("");
      setResendIn(RESEND_SECONDS);
      setStep("otp");
    });
  }

  function verify(code: string) {
    if (busy || code.length !== OTP_LENGTH) return;
    void run(async () => {
      const result = await verifyOtp(mobile, code);
      track("masterclass_otp_verified", { masterclass: slug, status: result.status });
      setStatus(result.status);
      setStep(result.status === "new" ? "name" : "done");
    });
  }

  function onNameSubmit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError("Enter your name");
      return;
    }
    void run(async () => {
      await completeSignup(mobile, name.trim(), getAttribution(slug));
      track("masterclass_signup_complete", { masterclass: slug });
      setStep("done");
    });
  }

  function resend() {
    void run(async () => {
      await requestOtp(mobile, getAttribution(slug));
      setOtp("");
      setResendIn(RESEND_SECONDS);
      inputRef.current?.focus();
    });
  }

  const formattedMobile = `+91 ${mobile.slice(0, 5)} ${mobile.slice(5)}`;

  return (
    <div className="w-full rounded-lg bg-white p-6 text-ink sm:p-7">
      {step !== "done" && <Progress current={STEP_INDEX[step]} />}

      {step === "mobile" && (
        <>
          <Header title="Register for free" subtitle="New here or coming back? Enter your number to continue." />
          <form noValidate onSubmit={onMobileSubmit} className="flex flex-col gap-3 pt-6">
            <Label htmlFor="reg-mobile">Mobile number</Label>
            <Field invalid={!!error}>
              <span aria-hidden className="border-r border-ink/10 pr-3 font-display text-[15px] text-ink/70">
                +91
              </span>
              <input
                ref={inputRef}
                id="reg-mobile"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                placeholder="WhatsApp number"
                value={mobile}
                onChange={(e) => {
                  setError(null);
                  setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "reg-error" : undefined}
                className="h-12 min-w-0 flex-1 bg-transparent font-display text-[15px] text-ink outline-none placeholder:text-ink/35"
              />
            </Field>
            <ErrorText message={error} />
            {/* Black countdown tab sitting on top of the red button */}
            <div className="mt-1 [--cta:var(--color-ink)]">
              <TimerTab until={closesAt} />
              <SubmitButton busy={busy} busyLabel="Sending OTP…">
                Register Now
              </SubmitButton>
            </div>
            <Terms />
          </form>
        </>
      )}

      {step === "otp" && (
        <>
          <BackButton onClick={() => goTo("mobile")} />
          <Header
            title="Enter OTP"
            subtitle={
              <>
                Sent to <span className="font-medium text-ink">{formattedMobile}</span>
              </>
            }
          />
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              verify(otp);
            }}
            className="flex flex-col gap-4 pt-6"
          >
            <OtpBoxes
              value={otp}
              invalid={!!error}
              firstRef={inputRef}
              disabled={busy}
              onChange={(code) => {
                setError(null);
                setOtp(code);
                if (code.length === OTP_LENGTH) verify(code);
              }}
            />
            <ErrorText message={error} />
            <SubmitButton busy={busy} busyLabel="Verifying…" disabled={otp.length !== OTP_LENGTH}>
              Verify
            </SubmitButton>
            <p className="text-center font-display text-[13px] text-ink/55">
              Didn&apos;t get it?{" "}
              {resendIn > 0 ? (
                <span className="tabular-nums text-ink/70">Resend in 0:{String(resendIn).padStart(2, "0")}</span>
              ) : (
                <button
                  type="button"
                  onClick={resend}
                  disabled={busy}
                  className="cursor-pointer font-medium text-brand hover:text-[#c9121a]"
                >
                  Resend OTP
                </button>
              )}
            </p>
          </form>
        </>
      )}

      {step === "name" && (
        <>
          <Header title="One last thing" subtitle="What should we call you?" />
          <form noValidate onSubmit={onNameSubmit} className="flex flex-col gap-3 pt-6">
            <Label htmlFor="reg-name">Full name</Label>
            <Field invalid={!!error}>
              <input
                ref={inputRef}
                id="reg-name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => {
                  setError(null);
                  setName(e.target.value);
                }}
                aria-invalid={!!error}
                aria-describedby={error ? "reg-error" : undefined}
                className="h-12 min-w-0 flex-1 bg-transparent font-display text-[15px] text-ink outline-none placeholder:text-ink/35"
              />
            </Field>
            <ErrorText message={error} />
            <SubmitButton busy={busy} busyLabel="Registering…">
              Complete registration
            </SubmitButton>
          </form>
        </>
      )}

      {step === "done" && <Done status={status} />}

    </div>
  );
}

/* Pieces ------------------------------------------------------------ */

/** Three thin bars: number → OTP → name. */
function Progress({ current }: { current: number }) {
  return (
    <div className="mb-5 flex gap-1.5" aria-label={`Step ${current + 1} of 3`} role="img">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= current ? "bg-brand" : "bg-ink/[0.08]"}`}
        />
      ))}
    </div>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="-ml-1 mb-3 inline-flex cursor-pointer items-center gap-1 rounded-md px-1 py-0.5 font-display text-[13px] text-ink/55 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-brand"
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden className="size-4">
        <path d="M16 10H4m0 0 5-5m-5 5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Change number
    </button>
  );
}

/**
 * Six single-digit boxes. Typing moves forward, Backspace moves back,
 * and pasting (or SMS autofill) fills every box at once.
 */
function OtpBoxes({
  value,
  invalid,
  disabled,
  firstRef,
  onChange,
}: {
  value: string;
  invalid: boolean;
  disabled: boolean;
  firstRef: RefObject<HTMLInputElement | null>;
  onChange: (code: string) => void;
}) {
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const focusBox = (i: number) => boxes.current[Math.max(0, Math.min(OTP_LENGTH - 1, i))]?.focus();

  // Latest code, updated on every keystroke so fast typing never reads a stale value.
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  }, [value]);
  function emit(next: string) {
    latest.current = next;
    onChange(next);
  }

  function setFrom(index: number, digits: string) {
    const current = latest.current;
    // Digits always fill from the left, so typing into a later empty box appends.
    const start = Math.min(index, current.length);
    const next = (current.slice(0, start) + digits + current.slice(start + digits.length)).slice(0, OTP_LENGTH);
    emit(next);
    focusBox(start + digits.length);
  }

  function onKeyDown(i: number, e: KeyboardEvent<HTMLInputElement>) {
    const current = latest.current;
    if (e.key === "Backspace") {
      e.preventDefault();
      if (current[i]) {
        emit(current.slice(0, i) + current.slice(i + 1));
      } else if (i > 0) {
        emit(current.slice(0, i - 1) + current.slice(i));
        focusBox(i - 1);
      }
    } else if (e.key === "ArrowLeft") {
      focusBox(i - 1);
    } else if (e.key === "ArrowRight") {
      focusBox(i + 1);
    }
  }

  function onPaste(e: ClipboardEvent<HTMLInputElement>) {
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!digits) return;
    e.preventDefault();
    emit(digits);
    focusBox(digits.length);
  }

  return (
    <div className="grid grid-cols-6 gap-2" role="group" aria-label="One-time password">
      {Array.from({ length: OTP_LENGTH }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            boxes.current[i] = el;
            if (i === 0) firstRef.current = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={i === 0 ? OTP_LENGTH : 1}
          aria-label={`Digit ${i + 1}`}
          aria-invalid={invalid}
          aria-describedby={invalid ? "reg-error" : undefined}
          disabled={disabled}
          value={value[i] ?? ""}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            if (digits) setFrom(i, digits.length > 1 && i > 0 ? digits.slice(-1) : digits);
          }}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={onPaste}
          onFocus={(e) => e.target.select()}
          className={`h-12 w-full min-w-0 rounded-lg border bg-paper text-center font-display text-xl font-semibold text-ink outline-none transition-colors duration-200 focus:border-brand focus:bg-white disabled:opacity-60 sm:h-[52px] ${
            invalid ? "border-brand" : value[i] ? "border-ink/25" : "border-ink/[0.12]"
          }`}
        />
      ))}
    </div>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">{title}</h2>
      <p className="pt-1.5 font-display text-[13px] leading-[1.45] text-ink/60">{subtitle}</p>
    </div>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="font-display text-[12px] font-medium leading-[18px] text-ink/60">
      {children}
    </label>
  );
}

function Field({ invalid, children }: { invalid: boolean; children: ReactNode }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border bg-paper px-3.5 transition-colors duration-200 has-[input:focus-visible]:border-brand has-[input:focus-visible]:bg-white ${
        invalid ? "border-brand" : "border-ink/[0.12]"
      }`}
    >
      {children}
    </div>
  );
}

function ErrorText({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <p id="reg-error" role="alert" className="-mt-1 font-display text-[12px] text-brand">
      {message}
    </p>
  );
}

function SubmitButton({
  busy,
  busyLabel,
  disabled,
  children,
}: {
  busy: boolean;
  busyLabel: string;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={busy || disabled}
      className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-brand font-display text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#c9121a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50"
    >
      {busy && <Spinner />}
      {busy ? busyLabel : children}
    </button>
  );
}

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-4 animate-spin">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Terms() {
  const link =
    "font-medium text-brand underline decoration-brand/40 underline-offset-2 transition-colors hover:text-[#c9121a] hover:decoration-[#c9121a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";
  return (
    <p className="text-center font-display text-[12px] leading-[1.5] text-ink/50">
      By continuing, you agree to our{" "}
      <a href="https://sot.upgrad.com/terms-and-conditions" target="_blank" rel="noopener noreferrer" className={link}>
        Terms &amp; Conditions
      </a>{" "}
      and{" "}
      <a href="https://sot.upgrad.com/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>
        Privacy Policy
      </a>
      .
    </p>
  );
}

/** Final state. Copy for existing users is from the PRD. */
function Done({ status }: { status: AccountStatus }) {
  const content: Record<AccountStatus, { title: string; body: string; cta: string; complete: boolean }> = {
    new: {
      title: "You're registered!",
      body: "Your uGSOT Catalyst account is ready. Complete your profile on Catalyst to attend the masterclass.",
      cta: "Complete my profile",
      complete: true,
    },
    existing_complete: {
      title: "You're already registered!",
      body: "You're already signed up for uGSOT Catalyst, so you're automatically registered for this masterclass. No further registration is required.",
      cta: "Go to Dashboard",
      complete: true,
    },
    existing_incomplete: {
      title: "You're almost there!",
      body: "This masterclass is being organised as part of uGSOT Catalyst. Since you've already signed up, complete your profile to become eligible to attend the masterclass.",
      cta: "Complete My Profile",
      complete: false,
    },
  };
  const c = content[status];
  return (
    <div role="status" className="flex flex-col items-center py-2 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-brand-soft text-brand">
        {c.complete ? (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-7">
            <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-7">
            <path d="M12 7v6m0 3.5v.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        )}
      </span>
      <h2 className="mt-4 font-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-ink">{c.title}</h2>
      <p className="mt-2 max-w-[34ch] font-display text-[13px] leading-[1.5] text-ink/60">{c.body}</p>
      <a
        href={CATALYST_PLATFORM_URL}
        className="mt-6 flex h-12 w-full items-center justify-center rounded-[4px] bg-brand font-display text-[15px] font-medium text-white transition-colors duration-200 hover:bg-[#c9121a]"
      >
        {c.cta}
      </a>
    </div>
  );
}
