// Central place for the backend base URL.
// All components should import API_URL from here instead of
// using relative paths like "/api/..." (which broke after removing
// the CRA "proxy" field from package.json).

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

// Optional helper: prepends API_URL automatically so you can just do
//   apiFetch("/api/products")
// instead of
//   fetch(`${API_URL}/api/products`)
export const apiFetch = (path, options) => {
  return fetch(`${API_URL}${path}`, options);
};
