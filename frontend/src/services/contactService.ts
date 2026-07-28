import axios from 'axios';
import type { ContactRequest, ContactResponse } from '../types/portfolio';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
});

export const contactService = {
  submitContact: async (data: ContactRequest): Promise<ContactResponse> => {
    const response = await api.post<ContactResponse>('/contact', data);
    return response.data;
  },
};
