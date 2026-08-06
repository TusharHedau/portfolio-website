import axios, { AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10s timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for centralized error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    let customErrorMessage = 'An unexpected error occurred. Please try again later.';

    if (error.code === 'ECONNABORTED') {
      customErrorMessage = 'Request timed out. Please check your connection and try again.';
    } else if (!error.response) {
      customErrorMessage = 'Unable to reach the server. Please check your network connection.';
    } else {
      const status = error.response.status;
      switch (status) {
        case 400:
          customErrorMessage = (error.response.data as { message?: string })?.message || 'Bad Request. Please check your input.';
          break;
        case 401:
          customErrorMessage = 'Unauthorized. Please check credentials.';
          break;
        case 403:
          customErrorMessage = 'Access Forbidden.';
          break;
        case 404:
          customErrorMessage = 'Requested resource not found.';
          break;
        case 409:
          customErrorMessage = 'Conflict encountered. Duplicate entry or request.';
          break;
        case 500:
          customErrorMessage = 'Internal server error. Please try again later.';
          break;
        default:
          customErrorMessage = (error.response.data as { message?: string })?.message || customErrorMessage;
      }
    }

    return Promise.reject(new Error(customErrorMessage));
  }
);
