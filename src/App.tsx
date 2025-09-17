import { useState, useCallback } from 'react';
import type { Device, PaginationState } from './types/Device';
import { searchDevices } from './services/api';
import SearchInput from './components/SearchInput';
import DeviceTable from './components/DeviceTable';
import Pagination from './components/Pagination';
import './App.css';

const App = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentSearchTerm, setCurrentSearchTerm] = useState<string>('');
  const [pagination, setPagination] = useState<PaginationState>({
    currentPage: 1,
    pageSize: 25,
    totalResults: 0,
    totalPages: 0,
  });

  const performSearch = useCallback(async (searchTerm: string, page: number = 1, pageSize: number = pagination.pageSize) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const results = await searchDevices({ searchTerm, page, pageSize });
      setDevices(results);
      
      // For now, we'll estimate total results based on the current page and results
      // In a real implementation, the API should return total count
      const estimatedTotal = results.length === pageSize ? (page * pageSize) + 1 : (page - 1) * pageSize + results.length;
      const estimatedTotalPages = Math.ceil(estimatedTotal / pageSize);
      
      setPagination({
        currentPage: page,
        pageSize,
        totalResults: estimatedTotal,
        totalPages: estimatedTotalPages,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching');
      setDevices([]);
      setPagination({
        currentPage: 1,
        pageSize: pagination.pageSize,
        totalResults: 0,
        totalPages: 0,
      });
    } finally {
      setIsLoading(false);
    }
  }, [pagination.pageSize]);

  const handleSearch = useCallback((searchTerm: string) => {
    setCurrentSearchTerm(searchTerm);
    performSearch(searchTerm, 1, pagination.pageSize);
  }, [performSearch, pagination.pageSize]);

  const handlePageChange = useCallback((page: number) => {
    if (currentSearchTerm) {
      performSearch(currentSearchTerm, page, pagination.pageSize);
    }
  }, [currentSearchTerm, performSearch, pagination.pageSize]);

  const handlePageSizeChange = useCallback((pageSize: number) => {
    if (currentSearchTerm) {
      performSearch(currentSearchTerm, 1, pageSize);
    }
  }, [currentSearchTerm, performSearch]);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Lexicon</h1>
          <p className="text-gray-600">Device Search & Management</p>
        </header>
        
        <SearchInput onSearch={handleSearch} isLoading={isLoading} />
        
        <DeviceTable devices={devices} isLoading={isLoading} error={error} pagination={pagination} />
        
        {devices.length > 0 && (
          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </div>
    </div>
  );
};

export default App
