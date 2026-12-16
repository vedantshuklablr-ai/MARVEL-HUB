"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { getSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase";

type Theme = "dark" | "light";

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("marvel-hub:theme-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("marvel-hub:theme-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("marvel-hub:theme", theme);
  window.dispatchEvent(new Event("marvel-hub:theme-change"));
}

type AppContextValue = {
  user: User | null;
  authReady: boolean;
  authConfigured: boolean;
  theme: Theme;
  preferenceError: string | null;
  setTheme: (theme: Theme) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateDisplayName: (displayName: string) => Promise<void>;
};

const AppContext = createContext<AppContextValue | null>(null);

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used inside AppProviders");
  return value;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(() => !isSupabaseConfigured());
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [preferenceError, setPreferenceError] = useState<string | null>(null);
  const authConfigured = isSupabaseConfigured();

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    let active = true;
    void supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return;
      if (error) setPreferenceError(error.message);
      setUser(data.user);
      setAuthReady(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setAuthReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!authReady || !user) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    let active = true;
    void supabase
      .from("profiles")
      .select("theme")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          setPreferenceError(`Could not load your saved theme: ${error.message}`);
          return;
        }
        if (data?.theme === "dark" || data?.theme === "light") applyTheme(data.theme);
      });
    return () => { active = false; };
  }, [authReady, user]);

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      applyTheme(nextTheme);
      setPreferenceError(null);
      const supabase = getSupabaseBrowserClient();
      if (!supabase || !user) return;
      void supabase
        .from("profiles")
        .upsert(
          { id: user.id, theme: nextTheme },
          { onConflict: "id" },
        )
        .then(({ error }) => {
          if (error) setPreferenceError(`Theme saved on this device, but not to your account: ${error.message}`);
        });
    },
    [user],
  );

  const signIn = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error("Account sign-in is unavailable until Supabase is configured.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
  }, []);

  const signUp = useCallback(async (email: string, password: string, displayName: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error("Account creation is unavailable until Supabase is configured.");
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } },
    });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error("Account sign-out is unavailable until Supabase is configured.");
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const resetPassword = useCallback(async (email: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error("Password reset is unavailable until Supabase is configured.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/settings`,
    });
    if (error) throw error;
  }, []);

  const updateDisplayName = useCallback(async (displayName: string) => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) throw new Error("Account settings are unavailable until Supabase is configured.");
    const { data, error } = await supabase.auth.updateUser({
      data: { display_name: displayName },
    });
    if (error) throw error;
    setUser(data.user);
  }, []);

  const value = useMemo(
    () => ({
      user,
      authReady,
      authConfigured,
      theme,
      preferenceError,
      setTheme,
      signIn,
      signUp,
      signOut,
      resetPassword,
      updateDisplayName,
    }),
    [
      user,
      authReady,
      authConfigured,
      theme,
      preferenceError,
      setTheme,
      signIn,
      signUp,
      signOut,
      resetPassword,
      updateDisplayName,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function getErrorMessage(error: unknown) {
  return errorMessage(error);
}
