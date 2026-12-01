"use client";

import { Analytics, type BeforeSendEvent } from "@vercel/analytics/next";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { maySendPageview, isPublicAnalyticsPath, CONSENT_KEY } from "@/lib/publicAnalyticsPolicy";

type Choice = "yes" | "no" | null;

function readChoice(): Choice {
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "yes" || value === "no" ? value : null;
  } catch { return null; }
}

function beforeSend(event: BeforeSendEvent): BeforeSendEvent | null {
  if (typeof window === "undefined") return null;
  return maySendPageview(event, window.location.href, document.referrer, readChoice())
    ? event
    : null;
}

export function PublicSiteAnalytics() {
  const path = usePathname();
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    function sync() { setChoice(readChoice()); setReady(true); }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function choose(value: "yes" | "no") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
      setChoice(value);
      setShowSettings(false);
      setStorageError(false);
    } catch {
      setChoice(null);
      setStorageError(true);
    }
  }

  if (!ready || !isPublicAnalyticsPath(path)) return null;

  // Do not load the analytics script until the visitor has opted in and the
  // current location/referrer is safe. The callback rechecks each event,
  // including after a client-side route change or consent withdrawal.
  const eligible = choice === "yes" && maySendPageview({ type: "pageview", url: window.location.href },
    window.location.href, document.referrer, readChoice());

  return <>
    {eligible && <Analytics beforeSend={beforeSend} />}
    <aside aria-label="Website privacy choices" className="border-t border-slate-200 bg-white px-4 py-3 text-sm text-slate-700">
      <div className="mx-auto max-w-6xl">
        {choice === null || showSettings ? <>
          <p className="mb-2">Optional website analytics: consenting adult visitors can help us understand which public pages are popular. Vercel collects anonymous page views and approximate location and device information. We exclude private pages, forms and sensitive links. If you are under 18, please choose No thanks.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("yes")} className="rounded bg-navy px-3 py-2 font-semibold text-white">Allow optional analytics</button>
            <button type="button" onClick={() => choose("no")} className="rounded border border-slate-300 px-3 py-2 font-semibold">No thanks</button>
            <a href="https://vercel.com/docs/analytics/privacy-policy" rel="noreferrer" target="_blank" className="rounded px-3 py-2 underline">Privacy details</a>
          </div>
          {storageError && <p role="status" className="mt-2">Your browser could not save this preference. Analytics remains off.</p>}
        </> : <button type="button" className="underline" onClick={() => setShowSettings(true)}>Website analytics preferences</button>}
      </div>
    </aside>
  </>;
}
