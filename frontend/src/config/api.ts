/**
 * API Configuration
 * Resolves the backend base URL from Vite environment variables (VITE_API_URL)
 * or defaults to local development server on port 4000.
 */
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_BASE_URL}/api/auth/login`,
    REGISTER_USER: `${API_BASE_URL}/api/auth/registerUser`,
    REGISTER_WORKER: `${API_BASE_URL}/api/auth/registerWorker`,
  },
  SERVICES: {
    ALL: `${API_BASE_URL}/api/service/all`,
    SEARCH: `${API_BASE_URL}/api/service/search`,
    MY: `${API_BASE_URL}/api/service/my`,
    ADD: `${API_BASE_URL}/api/service/add`,
    UPDATE: (id: string) => `${API_BASE_URL}/api/service/update/${id}`,
    DELETE: (id: string) => `${API_BASE_URL}/api/service/delete/${id}`,
  },
  BOOKINGS: {
    BOOK: (serviceId: string) => `${API_BASE_URL}/api/booking/book/${serviceId}`,
    MY_BOOKINGS: `${API_BASE_URL}/api/booking/my-bookings`,
    WORKER_BOOKINGS: `${API_BASE_URL}/api/booking/worker-bookings`,
    CANCEL: (id: string) => `${API_BASE_URL}/api/booking/cancel/${id}`,
    DELETE: (id: string) => `${API_BASE_URL}/api/booking/delete/${id}`,
    ACCEPT: (id: string) => `${API_BASE_URL}/api/booking/accept/${id}`,
    COMPLETE: (id: string) => `${API_BASE_URL}/api/booking/complete/${id}`,
  },
  PROFILE: {
    MY_USER: `${API_BASE_URL}/api/profile/my-user`,
    MY_WORKER: `${API_BASE_URL}/api/profile/my`,
    UPDATE: `${API_BASE_URL}/api/profile/update`,
  },
  HEALTH: `${API_BASE_URL}/api/health`,
};
