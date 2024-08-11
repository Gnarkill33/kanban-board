export const removeTrailingSlash = (url: string) => url.replace(/\/+$/, '');

const normalizePath = (path: string) => {
  if (!path) {
    return '';
  }

  return path.startsWith('/') ? path : `/${path}`;
};

export const addApiBaseUrlToPath = (path: string) => `${removeTrailingSlash(__API_URL__)}${normalizePath(path)}`;