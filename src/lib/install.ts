// Tracks whether the site can be installed as an app, for the install button.

interface InstallPromptEvent extends Event {
  prompt(): Promise<{ outcome: "accepted" | "dismissed" }>;
}

declare global {
  interface Window {
    __installPrompt?: InstallPromptEvent | null;
  }
}

export type InstallState = "hidden" | "prompt" | "ios";

const CHANGE = "installchange";

/** Runs before React loads, because browsers can offer installation very early. */
export const captureInstallPrompt = `
addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__installPrompt=e;dispatchEvent(new Event("${CHANGE}"))});
addEventListener("appinstalled",function(){window.__installPrompt=null;dispatchEvent(new Event("${CHANGE}"))});`;

export function subscribeInstall(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  return () => window.removeEventListener(CHANGE, onChange);
}

export function getInstallState(): InstallState {
  if (window.matchMedia("(display-mode: standalone)").matches) return "hidden";
  if (window.__installPrompt) return "prompt";
  // iPhones and iPads have no install prompt, so the button shows the steps.
  // iPads identify as Macs, but Macs have no touch screen.
  const { userAgent, maxTouchPoints } = navigator;
  const ios = /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
  return ios ? "ios" : "hidden";
}

export async function promptInstall() {
  const event = window.__installPrompt;
  if (!event) return;
  // A prompt works only once. The browser sends a new one if it can be offered again.
  window.__installPrompt = null;
  await event.prompt();
  window.dispatchEvent(new Event(CHANGE));
}
