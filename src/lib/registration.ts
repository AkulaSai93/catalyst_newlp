/**
 * Masterclass registration: the PRD's simplified Catalyst sign-up
 * (mobile → OTP → name), plus campaign attribution and tracking.
 *
 * ⚠️ PLACEHOLDER BACKEND. `requestOtp`, `verifyOtp` and `completeSignup`
 * currently simulate the Catalyst auth API so the UI can be built and
 * reviewed. Replace their bodies with real calls before launch. Until then,
 * any 6-digit code is accepted and no OTP is actually sent.
 */

export type AccountStatus = "new" | "existing_complete" | "existing_incomplete";

export type Attribution = Record<string, string>;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const STORAGE_KEY = "catalyst_masterclass_attribution";

/**
 * First-touch UTM attribution. Captured once per session and never
 * overwritten, so later navigation can't replace the original source (PRD:
 * "original utm attribution should persist"). `utm_content` always
 * identifies the sign-up as coming from a masterclass.
 */
export function getAttribution(masterclassSlug: string): Attribution {
  let stored: Attribution | null = null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    stored = raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    stored = null;
  }
  if (stored) return stored;

  const params = new URLSearchParams(window.location.search);
  const attribution: Attribution = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) attribution[key] = value;
  }
  attribution.utm_content = attribution.utm_content
    ? `masterclass:${attribution.utm_content}`
    : `masterclass:${masterclassSlug}`;
  attribution.masterclass = masterclassSlug;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // Storage unavailable (private mode etc.): attribution still goes with this request.
  }
  return attribution;
}

/** Pushes funnel events (CTA clicks, OTP sent/verified, sign-up) to the analytics data layer. */
export function track(event: string, data: Record<string, unknown> = {}) {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...data });
}

/** Indian mobile numbers: 10 digits starting with 6–9. */
export function isValidMobile(mobile: string) {
  return /^[6-9]\d{9}$/.test(mobile);
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Sends an OTP to the number. TODO: call the Catalyst auth API. */
export async function requestOtp(mobile: string, attribution: Attribution): Promise<void> {
  void mobile;
  void attribution;
  await wait(700);
}

/**
 * Verifies the OTP and tells us whether this number already has a Catalyst
 * account. TODO: call the Catalyst auth API; it should return the account
 * status so existing users skip the name step (PRD: "Handling existing users").
 */
export async function verifyOtp(mobile: string, otp: string): Promise<{ status: AccountStatus }> {
  void mobile;
  await wait(700);
  if (!/^\d{6}$/.test(otp)) throw new Error("Enter the 6-digit code");
  return { status: "new" };
}

/** Creates the Catalyst account with the name. TODO: call the Catalyst sign-up API. */
export async function completeSignup(mobile: string, name: string, attribution: Attribution): Promise<void> {
  void mobile;
  void name;
  void attribution;
  await wait(700);
}

/** Where students land after sign-up. TODO: replace with the Catalyst platform URL. */
export const CATALYST_PLATFORM_URL = "https://sot.upgrad.com/catalyst";
