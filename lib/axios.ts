import axios from 'axios';
import { getSession } from 'next-auth/react';

const API_VERSION = '1'; // Defaulting to v1 based on common patterns
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://fusionauth-staging.up.railway.app'; // Fallback or env var

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor to add the auth token
apiClient.interceptors.request.use(async (config) => {
  // In client-side usage
  if (typeof window !== 'undefined') {
    const session = await getSession();
    if (session?.accessToken) {
      config.headers.Authorization = `Bearer ${session.accessToken}`;
    }
  }
  
  // Replace version placeholder if exists in URL
  if (config.url?.includes('v{{version}}')) {
    config.url = config.url.replace('{{version}}', API_VERSION);
  } else if (!config.url?.includes(`/api/v${API_VERSION}`) && !config.url?.startsWith('http')) {
     // Ensure path aligns with collection structure /api/v1/...
     if(config.url?.startsWith('/')) {
        config.url = `/api/v${API_VERSION}${config.url}`;
     }
  }

  return config;
});
