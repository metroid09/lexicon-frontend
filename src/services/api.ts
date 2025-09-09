import type { SearchResponse } from '../types/Device';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

export const searchDevices = async (searchTerm: string): Promise<SearchResponse> => {
  if (!searchTerm.trim()) {
    return [];
  }

  try {
    const response = await fetch(`${API_BASE_URL}/devices/search/?search=${encodeURIComponent(searchTerm)}`);
    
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
