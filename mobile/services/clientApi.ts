import { API_BASE_URL } from '../screens/redux/apiConfig';

const BASE_URL = `${API_BASE_URL}/api/client`;

const request = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API Request failed');
  }

  return data;
};

export const clientApi = {
  register: (body: any) => request('/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: any) => request('/login', { method: 'POST', body: JSON.stringify(body) }),
  getProfile: (token: string) => request('/profile', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` }
  }),
  updateProfile: (token: string, body: any) => request('/profile', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  }),
  changePassword: (token: string, body: any) => request('/change-password', {
    method: 'PUT',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(body)
  })
};
