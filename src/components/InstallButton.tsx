"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { getInstallState, promptInstall, subscribeInstall } from "@/lib/install";

export function InstallButton() {
  const state = useSyncExternalStore(subscribeInstall, getInstallState, () => "hidden" as const);
  const steps = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .catch((error) => console.warn("Offline support is unavailable:", error));
  }, []);

  if (state === "hidden") return null;

  return (
    <>
      <button
        type="button"
        onClick={() => (state === "ios" ? steps.current?.showModal() : void promptInstall())}
        className="cursor-pointer whitespace-nowrap rounded-md border border-line px-3 py-2 font-semibold transition-colors hover:border-paper sm:px-4"
      >
        Install app
      </button>
      {state === "ios" && (
        <dialog
          ref={steps}
          aria-labelledby="install-title"
          className="m-auto w-[calc(100vw-2.5rem)] max-w-sm rounded-xl border border-line bg-panel p-6 text-paper backdrop:bg-black/70"
        >
          <h2 id="install-title" className="text-xl font-semibold">
            Install on your iPhone or iPad
          </h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
            <li>Open your browser&apos;s Share menu.</li>
            <li>Choose “Add to Home Screen”.</li>
            <li>Tap “Add”.</li>
          </ol>
          <form method="dialog" className="mt-6">
            <button className="cursor-pointer rounded-md bg-amber px-5 py-2 font-semibold text-ink">Close</button>
          </form>
        </dialog>
      )}
    </>
  );
}
