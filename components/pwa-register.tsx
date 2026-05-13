"use client";

import { useEffect, useState } from "react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PwaRegister() {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!promptEvent || dismissed) {
    return null;
  }

  async function install() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    await promptEvent.userChoice;
    setDismissed(true);
  }

  return (
    <div className="install-prompt">
      <div>
        <strong>Add NightDrama</strong>
        <div className="muted">Open faster and keep watching from your home screen.</div>
      </div>
      <div className="actions-row">
        <button className="cta secondary compact" aria-label="Dismiss install prompt" onClick={() => setDismissed(true)}>
          Later
        </button>
        <button className="cta" onClick={install}>
          Install
        </button>
      </div>
    </div>
  );
}
