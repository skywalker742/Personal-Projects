"use client";

import { useEffect, useMemo, useState } from "react";
import { GreggEngine } from "@/engine";
import { loadCmu } from "@/engine/cmu";

/** A shared engine instance; `ready` turns true once the pronouncing dictionary has loaded. */
let shared: GreggEngine | null = null;
let sharedReady = false;

export function useEngine() {
  const engine = useMemo(() => (shared ??= new GreggEngine()), []);
  const [ready, setReady] = useState(sharedReady);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (sharedReady) return;
    let alive = true;
    loadCmu()
      .then((fn) => {
        engine.setPronouncer(fn);
        sharedReady = true;
        if (alive) setReady(true);
      })
      .catch((e: unknown) => {
        if (alive) setError(e instanceof Error ? e.message : String(e));
      });
    return () => {
      alive = false;
    };
  }, [engine]);
  return { engine, ready, error };
}
