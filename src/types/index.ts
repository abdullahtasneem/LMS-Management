export interface Tenant {
  id: string;
  name: string;
  subdomain: string;
  type: 'SCHOOL' | 'COLLEGE' | 'ALIA_MADRASA' | 'QAWMI_MADRASA' | 'UNIVERSITY';
  status: string;
  logo?: string | null;
  primaryColor?: string | null;
}

export interface BackendHealthResponse {
  status: string;
  service: string;
  version: string;
  port: string | number;
  timestamp: string;
  tenant?: {
    id: string;
    name: string;
    subdomain: string;
    type: string;
  } | null;
}

export interface UserSession {
  id: string;
  fullName: string;
  role: string;
  tenantId: string;
}

export interface LoginResponse {
  success: boolean;
  message?: string;
  token?: string;
  user?: UserSession;
  redirectUrl?: string;
}
