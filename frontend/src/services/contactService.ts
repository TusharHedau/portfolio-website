import { apiClient } from './apiClient';
import type { ContactRequest, ContactResponse } from '../types/portfolio';

export const contactService = {
  submitContact: async (data: ContactRequest): Promise<ContactResponse> => {
    const response = await apiClient.post<ContactResponse>('/contact', data);
    return response.data;
  },
};

