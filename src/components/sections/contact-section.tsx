"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Lock, TriangleAlert } from "lucide-react";

type CopyStatus = "idle" | "copied" | "failed";

function copyWithSelection(text: string) {
  const previousFocus = document.activeElement;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.tabIndex = -1;
  textarea.style.position = "fixed";
  textarea.style.left = "0";
  textarea.style.top = "0";
  textarea.style.width = "200px";
  textarea.style.height = "40px";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  textarea.style.fontSize = "16px";

  let copied = false;
  const handleCopy = (event: ClipboardEvent) => {
    if (event.clipboardData) {
      event.clipboardData.setData("text/plain", text);
      event.preventDefault();
    }
  };

  try {
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    document.addEventListener("copy", handleCopy);
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.removeEventListener("copy", handleCopy);
    textarea.remove();
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({ preventScroll: true });
    }
  }

  return copied;
}

async function copyToClipboard(text: string) {
  if (copyWithSelection(text)) return true;

  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export function ContactSection() {
  const [revealed, setRevealed] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  const emailParts = ["matekovacs71", "gmail", "com"];
  const email = `${emailParts[0]}@${emailParts[1]}.${emailParts[2]}`;

  useEffect(() => {
    return () => {
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
    };
  }, []);

  async function handleEmailClick() {
    setRevealed(true);
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);

    const copied = await copyToClipboard(email);
    setCopyStatus(copied ? "copied" : "failed");

    if (copied) {
      resetTimer.current = window.setTimeout(() => {
        setCopyStatus("idle");
        resetTimer.current = null;
      }, 2000);
    }
  }

  return (
    <section id="contact" className="px-5 py-24 sm:px-8">
      <div className="mx-auto flex max-w-6xl justify-center">
        <div className="w-full max-w-xl text-center">
          <div className="space-y-2">
            <h2 className="text-balance text-lg font-semibold leading-tight sm:text-xl">
              If you&apos;d like to collaborate or have any questions about my work,
              feel free to email me.
            </h2>
            <p className="text-muted-foreground">
              I typically respond to emails within 24 hours.
            </p>
          </div>

          <div className="mt-10 flex justify-center">
            <div className="group relative w-full max-w-sm">
              <button
                type="button"
                onClick={handleEmailClick}
                aria-label="Copy email address to clipboard"
                aria-describedby="email-copy-status"
                className="flex h-14 w-full touch-manipulation items-center gap-3 rounded-full bg-[#202122] p-1.5 pl-6 text-left text-base text-muted-foreground transition hover:bg-[#262729] active:bg-[#2b2c2e]"
              >
                <span className="min-w-0 flex-1 select-text truncate">
                  {revealed ? email : "Click to copy my email"}
                </span>

                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  {!revealed ? (
                    <Lock className="size-5" />
                  ) : copyStatus === "copied" ? (
                    <Check className="size-5" />
                  ) : copyStatus === "failed" ? (
                    <TriangleAlert className="size-5" />
                  ) : (
                    <Copy className="size-5" />
                  )}
                </span>
              </button>

                <p
                  id="email-copy-status"
                  role="status"
                  aria-live="polite"
                  className="mt-3 text-xs text-muted-foreground"
                >
                  {copyStatus === "copied"
                    ? "Copied!"
                    : copyStatus === "failed"
                      ? "Automatic copy is blocked. Select and copy the address below."
                      : revealed ? "Click to copy email" : ""}
                </p>
              {copyStatus === "failed" && (
                <input
                  type="text"
                  readOnly
                  value={email}
                  aria-label="Email address for manual copying"
                  onFocus={(event) => event.currentTarget.select()}
                  onClick={(event) => event.currentTarget.select()}
                  className="mt-2 w-full select-text rounded-lg border border-white/20 bg-[#202122] px-3 py-2 text-center text-base text-foreground"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
