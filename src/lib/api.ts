import { BackendHealthResponse, LoginResponse, Tenant } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function checkBackendHealth(tenantSubdomain?: string): Promise<BackendHealthResponse | null> {
  try {
    const url = new URL('/api/v1/health', API_BASE_URL);
    if (tenantSubdomain) {
      url.searchParams.set('tenant', tenantSubdomain);
    }
    const res = await fetch(url.toString(), {
      cache: 'no-store',
      headers: {
        'Accept': 'application/json',
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error('Failed to connect to Express backend:', err);
    return null;
  }
}

export async function fetchTenants(): Promise<Tenant[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/tenants`, {
      cache: 'no-store',
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.tenants || [];
  } catch (err) {
    console.error('Failed to fetch tenants:', err);
    return [];
  }
}

export async function loginUser(credentials: { identifier: string; password: string; tenant?: string }): Promise<LoginResponse> {
  try {
    const query = credentials.tenant ? `?tenant=${encodeURIComponent(credentials.tenant)}` : '';
    const res = await fetch(`${API_BASE_URL}/login${query}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({
        identifier: credentials.identifier,
        password: credentials.password,
      }),
    });

    const data = await res.json();
    return data;
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'সার্ভার সংযোগে ত্রুটি হয়েছে। ব্যাকএন্ড চালু আছে কি না পরীক্ষা করুন।',
    };
  }
}

export function getBackendUrl(path: string = '', tenant?: string): string {
  const url = new URL(path, API_BASE_URL);
  if (tenant) {
    url.searchParams.set('tenant', tenant);
  }
  return url.toString();
}
