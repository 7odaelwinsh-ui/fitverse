import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { storageService } from '../services/storageService';
import type { LoginPayload, SignupPayload, Theme, UserSession } from '../types';
import { useTheme } from './ThemeContext';

interface AuthContextValue {
  user: UserSession | null;
  isAuthenticated: boolean;
  selectedExperience: Theme | null;
  selectExperience: (experience: Theme) => void;
  signup: (payload: SignupPayload) => UserSession;
  login: (payload: LoginPayload) => UserSession;
  updateExperience: (experience: Theme) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'Member';
  const cleaned = localPart.replace(/[._-]+/g, ' ').trim();
  if (!cleaned) return 'Member';
  return cleaned
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<UserSession | null>(() => storageService.getAuthSession());
  const [selectedExperience, setSelectedExperience] = useState<Theme | null>(
    () => storageService.getAuthSession()?.experience ?? storageService.getExperience(),
  );

  const selectExperience = useCallback(
    (experience: Theme) => {
      setSelectedExperience(experience);
      storageService.setExperience(experience);
      setTheme(experience);
    },
    [setTheme],
  );

  const signup = useCallback(
    ({ name, email, experience }: SignupPayload): UserSession => {
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedName = name.trim() || deriveNameFromEmail(normalizedEmail);
      const session: UserSession = {
        id: `usr_${Date.now()}`,
        name: trimmedName,
        email: normalizedEmail,
        experience,
        loggedInAt: new Date().toISOString(),
      };
      storageService.saveUserProfile({
        name: trimmedName,
        email: normalizedEmail,
        experience,
      });
      storageService.setAuthSession(session);
      setUser(session);
      setSelectedExperience(experience);
      setTheme(experience);
      return session;
    },
    [setTheme],
  );

  const login = useCallback(
    ({ email, experience }: LoginPayload): UserSession => {
      const normalizedEmail = email.trim().toLowerCase();
      const existingProfile = storageService.getUserProfile(normalizedEmail);
      const resolvedExperience: Theme =
        experience ?? existingProfile?.experience ?? selectedExperience ?? theme;
      const resolvedName = existingProfile?.name ?? deriveNameFromEmail(normalizedEmail);

      const session: UserSession = {
        id: `usr_${Date.now()}`,
        name: resolvedName,
        email: normalizedEmail,
        experience: resolvedExperience,
        loggedInAt: new Date().toISOString(),
      };

      storageService.saveUserProfile({
        name: resolvedName,
        email: normalizedEmail,
        experience: resolvedExperience,
      });
      storageService.setAuthSession(session);
      setUser(session);
      setSelectedExperience(resolvedExperience);
      setTheme(resolvedExperience);
      return session;
    },
    [selectedExperience, setTheme, theme],
  );

  const updateExperience = useCallback(
    (experience: Theme) => {
      setSelectedExperience(experience);
      storageService.setExperience(experience);
      setTheme(experience);
      setUser((current) => {
        if (!current) return null;
        const next: UserSession = { ...current, experience };
        storageService.setAuthSession(next);
        storageService.saveUserProfile({
          name: next.name,
          email: next.email,
          experience,
        });
        return next;
      });
    },
    [setTheme],
  );

  const logout = useCallback(() => {
    storageService.clearAuthSession();
    storageService.clearExperience();
    setUser(null);
    setSelectedExperience(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      selectedExperience,
      selectExperience,
      signup,
      login,
      updateExperience,
      logout,
    }),
    [user, selectedExperience, selectExperience, signup, login, updateExperience, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('AuthProvider is missing');
  }
  return context;
}
