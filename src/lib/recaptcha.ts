const SITEVERIFY_URL = "https://www.google.com/recaptcha/api/siteverify";

/** Google's public test keys — always pass, for local development only. */
const DEV_TEST_SECRET = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe";

type SiteverifyResponse = {
  success?: boolean;
  "error-codes"?: string[];
};

export function getRecaptchaSecret() {
  const secret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (secret) return secret;
  if (process.env.NODE_ENV !== "production") return DEV_TEST_SECRET;
  return "";
}

export function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || undefined;
  }
  return request.headers.get("x-real-ip")?.trim() || undefined;
}

export async function verifyRecaptcha(
  token: string,
  remoteIp?: string,
): Promise<{ ok: true } | { ok: false; error: string; status: number }> {
  const secret = getRecaptchaSecret();

  if (!secret) {
    console.error("RECAPTCHA_SECRET_KEY is not set.");
    return {
      ok: false,
      error: "This form isn't configured yet. Please try again later.",
      status: 503,
    };
  }

  if (!token) {
    return {
      ok: false,
      error: "Please complete the reCAPTCHA.",
      status: 400,
    };
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (remoteIp) body.set("remoteip", remoteIp);

  try {
    const response = await fetch(SITEVERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const data = (await response.json()) as SiteverifyResponse;

    if (!data.success) {
      return {
        ok: false,
        error: "reCAPTCHA verification failed. Please try again.",
        status: 400,
      };
    }

    return { ok: true };
  } catch (err) {
    console.error("reCAPTCHA verification failed", err);
    return {
      ok: false,
      error: "Could not verify reCAPTCHA. Please try again.",
      status: 502,
    };
  }
}
