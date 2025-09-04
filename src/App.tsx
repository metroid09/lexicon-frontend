import { useState } from 'react';
import type { Device } from './types/Device';
import { searchDevices } from './services/api';
import SearchInput from './components/SearchInput';
import DeviceTable from './components/DeviceTable';
import './App.css';

const App = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (searchTerm: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const devices = await searchDevices(searchTerm);
      setDevices(devices);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while searching');
      setDevices([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Lexicon</h1>
          <p className="text-gray-600">Device Search & Management</p>
        </header>
        
        <SearchInput onSearch={handleSearch} isLoading={isLoading} />
        
        <DeviceTable devices={devices} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
};

export default App
