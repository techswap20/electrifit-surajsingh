// API Configuration - Automatically detects local and production routes
const hostname = window.location.hostname;
const port = window.location.port;
const pathname = window.location.pathname;
const origin = window.location.origin;

const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';
const isViteDev = port === '5173' || port === '4173' || port === '5174';

const findAppBasePath = () => {
  if (pathname.startsWith('/electrifit')) {
    return '/electrifit';
  }

  const assetScript = Array.from(document.scripts)
    .map(script => script.src)
    .find(src => src.includes('/assets/'));

  if (assetScript) {
    try {
      const url = new URL(assetScript, origin);
      const idx = url.pathname.indexOf('/assets/');
      if (idx > 0) {
        return url.pathname.slice(0, idx);
      }
    } catch (_e) {
      // fallback below
    }
  }

  return '';
};

const appBasePath = findAppBasePath();
const localApiBase = `${origin}${appBasePath}/backend/api`;
const localApiFallback = `${origin}${appBasePath}/api`;
const localBackendUrl = `${origin}${appBasePath}`;

// For Vite dev server on port 5173/5174, use port 8000 directly for PHP backend
// For live/production, use the current origin
let wampApiUrl, wampBackendUrl;
if (isViteDev && isLocalhost) {
  // On Vite dev server (port 5173/5174), use port 8000 directly for PHP backend
  wampApiUrl = `http://127.0.0.1:8000/backend/api`;
  wampBackendUrl = `http://127.0.0.1:8000`;
} else {
  // On live/production, use current origin (includes port if non-standard)
  wampApiUrl = `${origin}${appBasePath}/backend/api`;
  wampBackendUrl = `${origin}${appBasePath}`;
}

// Production backend values should use the current site origin
const productionBackendRoot = `${origin}${appBasePath}`;
const productionApiBase = `${productionBackendRoot}/backend/api`;
const productionApiFallback = `${productionBackendRoot}/api`;
const productionRootApiBase = `${origin}/backend/api`;
const productionRootApiFallback = `${origin}/api`;

// Use relative URLs for Vite dev so proxy can intercept
const devApiUrl = appBasePath ? `${appBasePath}/backend/api` : '/electrifit/backend/api';
const mockApiUrl = isViteDev && isLocalhost 
  ? devApiUrl  // Use relative URL for Vite proxy
  : `${origin}${appBasePath}/backend/api`;

export const API_BASE_URL = isLocalhost
  ? mockApiUrl  // Use relative endpoints for local development
  : productionApiBase;

export const API_FALLBACK_URL = isLocalhost
  ? mockApiUrl  // Use relative API as fallback
  : productionApiFallback;

export const API_URL = API_BASE_URL; // Alias for convenience

export async function apiFetch(endpoint, options = {}) {
  const normalizedEndpoint = endpoint.replace(/^\/+/, '');
  const candidates = [API_BASE_URL, API_FALLBACK_URL];

  if (!isLocalhost) {
    candidates.push(productionRootApiBase, productionRootApiFallback);
  }

  const uniqueCandidates = Array.from(new Set(candidates.filter(Boolean)));
  let lastError = null;

  for (const baseUrl of uniqueCandidates) {
    const url = `${baseUrl}/${normalizedEndpoint}`;

    try {
      const response = await fetch(url, options);
      const contentType = response.headers.get('Content-Type') || '';
      const isJson = /application\/json|text\/json|application\/javascript/.test(contentType.toLowerCase());

      if ((response.ok || response.status === 401 || response.status === 400 || response.status === 403) && isJson) {
        return response;
      }

      if (response.ok && !isJson) {
        lastError = new Error(`Non-JSON response from ${url}`);
        continue;
      }

      if (![404, 500, 502, 503, 504].includes(response.status)) {
        return response;
      }

      lastError = new Error(`HTTP ${response.status} ${response.statusText} on ${url}`);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error('Unable to reach the API endpoint');
}

export const BACKEND_URL = isLocalhost
  ? wampBackendUrl  // Use WAMP for local development
  : productionBackendRoot;

// For image uploads (point to site root)
export const UPLOAD_URL = BACKEND_URL;
