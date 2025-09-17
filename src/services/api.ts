import type { SearchResponse } from '../types/Device';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export interface SearchParams {
  searchTerm: string;
  page?: number;
  pageSize?: number;
}

export const searchDevices = async (params: SearchParams): Promise<SearchResponse> => {
  const { searchTerm, page = 1, pageSize = 25 } = params;
  
  if (!searchTerm.trim()) {
    return [];
  }

  try {
    const searchParams = new URLSearchParams({
      search: searchTerm,
      page: page.toString(),
      page_size: pageSize.toString(),
    });
    
    const response = await fetch(`${API_BASE_URL}/devices/search/?${searchParams}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data; // API returns array directly
  } catch (error) {
    console.error('Error searching devices:', error);
    throw error;
  }
};
