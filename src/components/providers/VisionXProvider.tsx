"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { dictionaries, Dictionary, Locale } from "@/lib/i18n";
import { soundEngine } from "@/lib/sound";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "CUSTOMER" | "ADMIN";
  companyName?: string | null;
}

export interface IntegrationFlags {
  aiConfigured: boolean;
  smtpConfigured: boolean;
  googleMeetConfigured: boolean;
  zoomConfigured: boolean;
  whatsappConfigured: boolean;
  whatsappNumber: string;
}

interface VisionXContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  webglSupported: boolean;
  assistantOpen: boolean;
  assistantMode: "chat" | "voice";
  openAssistant: (mode?: "chat" | "voice") => void;
  closeAssistant: () => void;
  user: AuthUser | null;
  refreshUser: () => Promise<void>;
  integrations: IntegrationFlags;
}

const defaultIntegrations: IntegrationFlags = {
  aiConfigured: false,
  smtpConfigured: false,
  googleMeetConfigured: false,
  zoomConfigured: false,
  whatsappConfigured: false,
  whatsappNumber: "",
};

const VisionXContext = createContext<VisionXContextValue | null>(null);

export function VisionXProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantMode, setAssistantMode] = useState<"chat" | "voice">("chat");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [integrations, setIntegrations] =
    useState<IntegrationFlags>(defaultIntegrations);

  const refreshUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { user: AuthUser | null };
        setUser(data.user);
      }
    } catch {
      // Ignore transient fetch errors
    }
  }, []);

  useEffect(() => {
    const savedLoc = window.localStorage.getItem("vx_locale");
    if (savedLoc === "ar" || savedLoc === "en") {
      // Browser storage is only available after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLocaleState(savedLoc);
      document.documentElement.lang = savedLoc;
      document.documentElement.dir = savedLoc === "ar" ? "rtl" : "ltr";
    }

    setSoundEnabled(soundEngine.isEnabled());

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const savedReduced = window.localStorage.getItem("vx_reduced_motion");
    if (savedReduced === "true" || (savedReduced === null && mediaQuery.matches)) {
      setReducedMotion(true);
    }

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    refreshUser();
    fetch("/api/health")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.integrations) {
          setIntegrations(d.integrations);
        }
      })
      .catch(() => undefined);
  }, [refreshUser]);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
    window.localStorage.setItem("vx_locale", loc);
    document.documentElement.lang = loc;
    document.documentElement.dir = loc === "ar" ? "rtl" : "ltr";
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  }, [soundEnabled]);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      window.localStorage.setItem("vx_reduced_motion", next ? "true" : "false");
      return next;
    });
  }, []);

  const openAssistant = useCallback((mode: "chat" | "voice" = "chat") => {
    setAssistantMode(mode);
    setAssistantOpen(true);
    soundEngine.playPulse();
  }, []);

  const closeAssistant = useCallback(() => {
    setAssistantOpen(false);
  }, []);

  const value = useMemo<VisionXContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      t: dictionaries[locale],
      setLocale,
      toggleLocale,
      soundEnabled,
      toggleSound,
      reducedMotion,
      toggleReducedMotion,
      webglSupported,
      assistantOpen,
      assistantMode,
      openAssistant,
      closeAssistant,
      user,
      refreshUser,
      integrations,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      soundEnabled,
      toggleSound,
      reducedMotion,
      toggleReducedMotion,
      webglSupported,
      assistantOpen,
      assistantMode,
      openAssistant,
      closeAssistant,
      user,
      refreshUser,
      integrations,
    ]
  );

  return (
    <VisionXContext.Provider value={value}>{children}</VisionXContext.Provider>
  );
}

export function useVisionX() {
  const ctx = useContext(VisionXContext);
  if (!ctx) {
    throw new Error("useVisionX must be used inside VisionXProvider");
  }
  return ctx;
}
