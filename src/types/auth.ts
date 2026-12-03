import type { Theme } from './theme';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  experience: Theme;
  loggedInAt: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  experience: Theme;
}

export interface LoginPayload {
  email: string;
  password: string;
  experience?: Theme;
}

export interface ResetPasswordPayload {
  email: string;
  password: string;
}
