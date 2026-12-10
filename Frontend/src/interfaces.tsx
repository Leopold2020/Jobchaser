export interface job {
  id: number;
  userId?: number;
  company: string;
  logo: string;
  position: string;
  role: string;
  level: string;
  postedAt: string;
  contract: string;
  location: string;
  languages: string[];
  tools?: string[];
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}
