"use client";

import Script from "next/script";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

const DEV_TEST_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

type Grecaptcha = {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    parameters: {
      sitekey: string;
      theme?: "light" | "dark";
      size?: "normal" | "compact";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => number;
  reset: (widgetId?: number) => void;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

export type RecaptchaHandle = {
  reset: () => void;
};

function getSiteKey() {
  const key = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  if (key) return key;
  if (process.env.NODE_ENV !== "production") return DEV_TEST_SITE_KEY;
  return "";
}

export const Recaptcha = forwardRef<
  RecaptchaHandle,
  { onToken: (token: string) => void }
>(function Recaptcha({ onToken }, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<number | null>(null);
  const onTokenRef = useRef(onToken);
  const [scriptReady, setScriptReady] = useState(false);
  const siteKey = getSiteKey();

  onTokenRef.current = onToken;

  useImperativeHandle(ref, () => ({
    reset() {
      if (widgetIdRef.current === null || !window.grecaptcha) return;
      window.grecaptcha.reset(widgetIdRef.current);
      onTokenRef.current("");
    },
  }));

  useEffect(() => {
    if (!siteKey || !scriptReady) return;

    const container = containerRef.current;
    let cancelled = false;

    window.grecaptcha?.ready(() => {
      const grecaptcha = window.grecaptcha;
      if (cancelled || !container || !grecaptcha) return;

      container.innerHTML = "";
      widgetIdRef.current = grecaptcha.render(container, {
        sitekey: siteKey,
        theme: "light",
        size: "normal",
        callback: (token) => onTokenRef.current(token),
        "expired-callback": () => onTokenRef.current(""),
        "error-callback": () => onTokenRef.current(""),
      });
    });

    return () => {
      cancelled = true;
      widgetIdRef.current = null;
      if (container) container.innerHTML = "";
    };
  }, [scriptReady, siteKey]);

  if (!siteKey) {
    return (
      <p className="text-sm text-red-600">
        reCAPTCHA isn&rsquo;t configured yet.
      </p>
    );
  }

  return (
    <>
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
      />
      <div ref={containerRef} className="recaptcha-widget" />
    </>
  );
});
