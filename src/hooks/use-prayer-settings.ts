"use client";
import { prayerConfig } from "@/config/prayer";
import { useLocalStorage } from "./use-local-storage";

export const usePrayerSettings = () => useLocalStorage("prayer-settings", prayerConfig.defaults);
