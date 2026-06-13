import { UPLOAD_URL, BACKEND_URL } from '../config/api.js';

const normalizeUrlPath = (pathname) => {
  const parts = pathname.split('/');
  const resolved = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (resolved.length > 0) resolved.pop();
      continue;
    }
    resolved.push(part);
  }
  return '/' + resolved.join('/');
};

const LOCAL_IMAGE_HOSTS = ['localhost', '127.0.0.1'];

const isLocalImageHost = (hostname) => {
  if (!hostname || typeof hostname !== 'string') return false;
  return LOCAL_IMAGE_HOSTS.includes(hostname.toLowerCase());
};

export const getImageUrl = (imagePath) => {
  if (!imagePath) return '';

  const trimmed = imagePath.toString().trim();

  // If it's already a full URL, use it directly
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  // Normalize path
  const normalized = normalizeUrlPath(trimmed.startsWith('/') ? trimmed : `/${trimmed}`);
  
  // For image/upload paths, always use BACKEND_URL (which points to PHP server on dev)
  if (normalized.startsWith('/uploads/') || normalized.startsWith('/backend/uploads/')) {
    // Strip /backend prefix for cleaner paths
    const cleanPath = normalized.replace(/^\/backend/, '');
    // Always use BACKEND_URL to access files from the backend server
    return `${BACKEND_URL}${cleanPath}`;
  }

  // For other paths, use appropriate origin
  const isDevServer = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port === '5173';
  const currentOrigin = window.location.origin;
  
  if (normalized.startsWith('/backend/') || normalized.startsWith('/api/')) {
    return isDevServer ? `${currentOrigin}${normalized}` : `${BACKEND_URL}${normalized}`;
  }

  // Default
  return isDevServer ? `${currentOrigin}${normalized}` : `${BACKEND_URL}${normalized}`;
};