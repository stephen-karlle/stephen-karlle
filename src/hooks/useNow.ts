"use client";

import { useSyncExternalStore } from "react";

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 1000);

  return () => clearInterval(timer);
};

const getSeconds = () => Math.floor(Date.now() / 1000);
const getServerSeconds = () => null;

export function useNow() {
  const seconds = useSyncExternalStore(subscribe, getSeconds, getServerSeconds);

  return seconds === null ? null : new Date(seconds * 1000);
}
