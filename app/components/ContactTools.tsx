"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import styles from "./ContactSection.module.css";

export function EmailAction({ email }: { email: string }) {
  const [feedback, setFeedback] = useState("");
  const reset = useRef<number | undefined>(undefined);
  const address = useRef<HTMLSpanElement>(null);

  useEffect(() => () => window.clearTimeout(reset.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setFeedback("Email copied");
    } catch {
      // Leave the address selected if clipboard permissions are unavailable.
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setFeedback("Copy the address manually");
    }
    window.clearTimeout(reset.current);
    reset.current = window.setTimeout(() => setFeedback(""), 3000);
  }

  return (
    <div className={styles.email}>
      <a href={`mailto:${email}`}>
        <Mail aria-hidden="true" /><span ref={address}>{email}</span>
      </a>
      <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy email address">
        {feedback === "Email copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <span className={styles.feedback} role="status">{feedback}</span>
    </div>
  );
}

export function LocalTime() {
  const [time, setTime] = useState("UTC+8");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-PH", {
      timeZone: "Asia/Manila", hour: "numeric", minute: "2-digit", hour12: true,
    });
    let timer: number;
    function tick() {
      const now = Date.now();
      setTime(formatter.format(now));
      timer = window.setTimeout(tick, 60000 - now % 60000);
    }
    tick();
    return () => window.clearTimeout(timer);
  }, []);

  return <span>{time}</span>;
}
