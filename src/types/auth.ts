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
  experience: Theme;
}

export interface LoginPayload {
  email: string;
  experience?: Theme;
}
