import type { Device, PaginationState } from '../types/Device';
import { useState } from 'react';

interface DeviceTableProps {
  devices: Device[];
  isLoading: boolean;
  error: string | null;
  pagination: PaginationState;
}

interface ExpandableDescriptionProps {
  description: string | null;
  maxLength?: number;
}

const ExpandableDescription = ({ description, maxLength = 100 }: ExpandableDescriptionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Handle null or undefined descriptions
  if (!description) {
    return <span className="text-sm text-gray-400 italic">No description available</span>;
  }
  
  const shouldTruncate = description.length > maxLength;
  const displayText = isExpanded || !shouldTruncate 
    ? description 
    : `${description.substring(0, maxLength)}...`;

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  if (!shouldTruncate) {
    return <span className="text-sm text-gray-500">{description}</span>;
  }

  return (
    <div className="text-sm text-gray-500">
      <span>{displayText}</span>
      <button
        onClick={handleToggle}
        className="ml-1 text-blue-600 hover:text-blue-800 underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 rounded"
        aria-label={isExpanded ? 'Show less' : 'Show more'}
      >
        {isExpanded ? 'Show less' : 'Show more'}
      </button>
    </div>
  );
};

const DeviceTable = ({ devices, isLoading, error, pagination }: DeviceTableProps) => {
  if (error) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Error: {error}</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Loading devices...</span>
        </div>
      </div>
    );
  }

  if (devices.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-600">No devices found. Try a different search term.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            Search Results ({pagination.totalResults} devices found)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manufacturer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rank
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {devices.map((device) => (
                <tr key={device.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {device.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {device.manufacturer}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-md lg:max-w-lg xl:max-w-xl">
                    <ExpandableDescription description={device.description} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {device.rank.toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DeviceTable;
