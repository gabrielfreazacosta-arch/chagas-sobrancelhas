"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

type Phase = "loading" | "opening" | "done";

function IntroContent() {
  return (
    <div className="intro-inner" aria-hidden="true">
      <img src="/logo.png" alt="" className="intro-logo" fetchPriority="high" />
      <div className="intro-bar" />
    </div>
  );
}

export function Intro() {
  const [phase, setPhase] = useState<Phase>("loading");

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-intro") === "skip") {
      setPhase("done");
      return;
    }
    document.body.style.overflow = "hidden";
    const openTimer = window.setTimeout(() => setPhase((current) => (current === "done" ? current : "opening")), 1400);
    const doneTimer = window.setTimeout(() => setPhase("done"), 2900);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = "";
      root.classList.remove("intro-zoom");
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (phase === "opening") root.classList.add("intro-zoom");
    if (phase === "done") {
      root.classList.remove("intro-zoom");
      document.body.style.overflow = "";
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {
        return;
      }
    }
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div className="intro-overlay" data-phase={phase} role="status" aria-label={`Carregando ${site.name}`}>
      <div className="intro-door intro-door-left">
        <IntroContent />
      </div>
      <div className="intro-door intro-door-right">
        <IntroContent />
      </div>
      <button type="button" className="intro-skip" onClick={() => setPhase("done")}>
        Pular
      </button>
    </div>
  );
}