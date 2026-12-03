import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { createSalt, hashPassword } from '../services/authService';
import { storageService } from '../services/storageService';
import type {
  LoginPayload,
  ResetPasswordPayload,
  SignupPayload,
  Theme,
  UserSession,
} from '../types';
import { useTheme } from './ThemeContext';

interface AuthContextValue {
  user: UserSession | null;
  isAuthenticated: boolean;
  selectedExperience: Theme | null;
  selectExperience: (experience: Theme) => void;
  signup: (payload: SignupPayload) => Promise<UserSession>;
  login: (payload: LoginPayload) => Promise<UserSession>;
  resetPassword: (payload: ResetPasswordPayload) => Promise<void>;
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

function toSession(account: {
  id: string;
  name: string;
  email: string;
  experience: Theme;
}): UserSession {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    experience: account.experience,
    loggedInAt: new Date().toISOString(),
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { setTheme } = useTheme();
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
    async ({ name, email, password, experience }: SignupPayload): Promise<UserSession> => {
      const normalizedEmail = email.trim().toLowerCase();
      if (storageService.getAccount(normalizedEmail)) {
        throw new Error('An account with this email already exists on this device. Log in instead.');
      }

      const trimmedName = name.trim() || deriveNameFromEmail(normalizedEmail);
      const passwordSalt = createSalt();
      const passwordHash = await hashPassword(password, passwordSalt);
      const account = {
        id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: trimmedName,
        email: normalizedEmail,
        experience,
        passwordSalt,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      storageService.saveAccount(account);
      const session = toSession(account);
      storageService.setAuthSession(session);
      setUser(session);
      setSelectedExperience(experience);
      setTheme(experience);
      return session;
    },
    [setTheme],
  );

  const login = useCallback(
    async ({ email, password, experience }: LoginPayload): Promise<UserSession> => {
      const normalizedEmail = email.trim().toLowerCase();
      const account = storageService.getAccount(normalizedEmail);
      if (!account) {
        throw new Error('No account was found for this email on this device.');
      }

      const passwordHash = await hashPassword(password, account.passwordSalt);
      if (passwordHash !== account.passwordHash) {
        throw new Error('That password does not match this account. Try again.');
      }

      const resolvedExperience: Theme = experience ?? account.experience;
      const session = toSession({ ...account, experience: resolvedExperience });
      storageService.setAuthSession(session);
      setUser(session);
      setSelectedExperience(resolvedExperience);
      setTheme(resolvedExperience);
      return session;
    },
    [setTheme],
  );

  const resetPassword = useCallback(async ({ email, password }: ResetPasswordPayload) => {
    const normalizedEmail = email.trim().toLowerCase();
    const account = storageService.getAccount(normalizedEmail);
    if (!account) {
      throw new Error('No account was found for this email on this device.');
    }

    const passwordSalt = createSalt();
    const passwordHash = await hashPassword(password, passwordSalt);
    storageService.updateAccountPassword(normalizedEmail, passwordSalt, passwordHash);
  }, []);

  const updateExperience = useCallback(
    (experience: Theme) => {
      setSelectedExperience(experience);
      storageService.setExperience(experience);
      setTheme(experience);
      setUser((current) => {
        if (!current) return null;
        const next: UserSession = { ...current, experience };
        storageService.setAuthSession(next);
        storageService.updateAccountExperience(next.email, experience);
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
      resetPassword,
      updateExperience,
      logout,
    }),
    [user, selectedExperience, selectExperience, signup, login, resetPassword, updateExperience, logout],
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
