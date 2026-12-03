"use client";

import { useEffect, useRef } from "react";
import styles from "./FirstVisitLoader.module.css";

const SESSION_KEY = "portfolio-intro-seen";
const INTRO_DURATION = 2000;

let seenInDocument = false;

function hasSeenIntro() {
  try {
    return seenInDocument || sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return seenInDocument;
  }
}

function rememberIntro() {
  seenInDocument = true;
  try {
    sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Navigation within this document still skips the intro if storage is blocked.
  }
}

export function FirstVisitLoader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || finishedRef.current) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finish = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      rememberIntro();
      if (dialog.open) dialog.close();
      window.dispatchEvent(new Event("loader:done"));
    };

    if (motion.matches || hasSeenIntro() || typeof dialog.showModal !== "function") {
      finish();
      return;
    }

    const onClose = () => {
      if (!dialog.open) finish();
    };
    dialog.addEventListener("close", onClose);
    motion.addEventListener("change", finish);
    dialog.showModal();
    const timer = window.setTimeout(finish, INTRO_DURATION);

    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener("change", finish);
      dialog.removeEventListener("close", onClose);
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog ref={dialogRef} className={styles.dialog} aria-label="Portfolio intro">
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.rig}>
          <span className={styles.layer} />
          <span className={styles.layer} />
          <span className={styles.layer} />
          <span className={styles.layer} />
        </div>
      </div>
      <form method="dialog">
        <button type="submit" className="btn btn-secondary">Skip intro</button>
      </form>
    </dialog>
  );
}
