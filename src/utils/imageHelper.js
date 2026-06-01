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
  
  // For relative image paths, we need to use current origin on dev to avoid ORB errors
  const isDevServer = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.port === '5173';
  const currentOrigin = window.location.origin; // Will be http://127.0.0.1:5173 on dev
  
  if (normalized.startsWith('/uploads/') || normalized.startsWith('/backend/uploads/')) {
    // Strip /backend prefix for cleaner paths
    const imagePath = normalized.replace(/^\/backend/, '');
    
    if (isDevServer) {
      // On dev server, use current origin to access through Vite proxy
      return `${currentOrigin}${imagePath}`;
    } else {
      // On production, use BACKEND_URL
      return `${BACKEND_URL}${imagePath}`;
    }
  }

  // For other paths, use appropriate origin
  if (normalized.startsWith('/backend/') || normalized.startsWith('/api/')) {
    return isDevServer ? `${currentOrigin}${normalized}` : `${BACKEND_URL}${normalized}`;
  }

  // Default
  return isDevServer ? `${currentOrigin}${normalized}` : `${BACKEND_URL}${normalized}`;
};