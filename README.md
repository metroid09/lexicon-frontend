# Lexicon Frontend

A React + TypeScript + Vite application for device search and management.

## Features

- **Device Search**: Search for devices using a REST API endpoint
- **Results Table**: Display search results in a clean, responsive table format
- **Loading States**: Proper loading and error handling for better UX
- **Modern UI**: Built with Tailwind CSS for a clean, modern interface

## API Integration

The application connects to a REST API endpoint at:
```
http://localhost:8000/api/devices/search/?search=<search_term>
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── SearchInput.tsx    # Search form component
│   └── DeviceTable.tsx    # Results table component
├── services/
│   └── api.ts            # API service functions
├── types/
│   └── Device.ts         # TypeScript interfaces
├── App.tsx               # Main application component
└── main.tsx              # Application entry point
```

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **ESLint** - Code linting

## Development

- **Build**: `npm run build`
- **Preview**: `npm run preview`
- **Lint**: `npm run lint`