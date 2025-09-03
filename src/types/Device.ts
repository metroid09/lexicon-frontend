export interface Device {
  id: string;
  name: string;
  description: string;
  rank: number;
  // Add more fields as needed based on your API response
}

// The API returns an array of devices directly, not wrapped in an object
export type SearchResponse = Device[];
