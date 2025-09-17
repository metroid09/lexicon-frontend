export interface Device {
  id: string;
  device_id: string;
  name: string;
  description: string | null;
  manufacturer: string;
  unit_of_measurement: string | null;
  pkg_quantity: number | null;
  barcode_index: string;
  rank: number;
}

// The API returns an array of devices directly, not wrapped in an object
export type SearchResponse = Device[];

// Pagination interface for managing pagination state
export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalResults: number;
  totalPages: number;
}
