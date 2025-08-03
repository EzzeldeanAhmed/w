import axios from 'axios';
import { 
  GenerateSectionsRequest, 
  GenerateSectionsResponse, 
  WebsiteIdea,
  ApiError 
} from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const websiteApi = {
  async generateSections(request: GenerateSectionsRequest): Promise<WebsiteIdea> {
    try {
      const response = await api.post<WebsiteIdea>('/api/website/generate-sections', request);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Failed to generate sections');
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getWebsiteIdea(id: string): Promise<WebsiteIdea> {
    try {
      const response = await api.get<WebsiteIdea>(`/api/website/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Failed to fetch website idea');
      }
      throw new Error('An unexpected error occurred');
    }
  },

  async getAllWebsiteIdeas(): Promise<WebsiteIdea[]> {
    try {
      const response = await api.get<WebsiteIdea[]>('/api/website');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || 'Failed to fetch website ideas');
      }
      throw new Error('An unexpected error occurred');
    }
  },
}; 